// ──────────────────────────────────────────────────────────────────────────
// Full-length AP practice exams: AI generation + AI grading.
//
// Flow:
//   POST /api/exam/generate  → Claude writes a fresh AP-style exam (MCQ + FRQ).
//                              The answer key + rubrics are kept SERVER-SIDE in
//                              an in-memory store keyed by examId; the browser
//                              only receives the questions.
//   POST /api/exam/grade     → MCQ graded deterministically against the stored
//                              key; FRQ graded by Claude against each rubric.
//                              Returns a predicted 1–5 score (an estimate).
//
// Everything is ephemeral — the store lives in memory and is lost on restart.
// ──────────────────────────────────────────────────────────────────────────
import crypto from 'node:crypto'

// Generation is token-heavy and takes ~30–60s. We reuse the server's MODEL, but
// a cheaper/faster model (e.g. 'claude-sonnet-4-6') is a fine choice here.
// max_tokens must be high enough that a 15-question batch (with explanations) or
// the full FRQ set isn't truncated mid tool-call — truncation yields empty JSON.
const GEN_MAX_TOKENS = 8192
const GRADE_MAX_TOKENS = 1024
const VERIFY_MAX_TOKENS = 2048

// Rough, public score-band approximations mapping a composite % to a 1–5.
// Clearly an ESTIMATE — surfaced as such in the UI.
const SCORE_BANDS = [
  { min: 0.7, score: 5 },
  { min: 0.57, score: 4 },
  { min: 0.42, score: 3 },
  { min: 0.27, score: 2 },
  { min: 0, score: 1 },
]

function predictScore(composite) {
  return SCORE_BANDS.find((b) => composite >= b.min)?.score ?? 1
}

// ──────────────────────────────────────────────────────────────────────────
// Per-subject blueprints — drive counts, topic spread, and the FRQ section so
// generated exams mirror the real exam's structure.
// ──────────────────────────────────────────────────────────────────────────
const BLUEPRINTS = {
  biology: {
    enabled: true,
    label: 'AP Biology',
    mcqTarget: 60, // exam size after verification
    // Over-generate (4 batches × 20 = 80) so we can drop questions that fail
    // the answer-key check and still keep a full 60, spread across the 8 units.
    mcqBatches: [
      { count: 20, units: ['Unit 1: Chemistry of Life', 'Unit 2: Cell Structure & Function'] },
      { count: 20, units: ['Unit 3: Cellular Energetics', 'Unit 4: Cell Communication & Cell Cycle'] },
      { count: 20, units: ['Unit 5: Heredity', 'Unit 6: Gene Expression & Regulation'] },
      { count: 20, units: ['Unit 7: Natural Selection & Evolution', 'Unit 8: Ecology'] },
    ],
    // 6 FRQs: 2 long (10 pts) + 4 short (4 pts).
    frq: [
      { type: 'long', count: 2, points: 10 },
      { type: 'short', count: 4, points: 4 },
    ],
  },
  chemistry: {
    enabled: true,
    label: 'AP Chemistry',
    mcqTarget: 60, // exam size after verification
    // Over-generate (4 batches × 20 = 80) so verification can drop bad keys.
    mcqBatches: [
      { count: 20, units: ['Atomic Structure & Properties', 'Molecular & Ionic Bonding'] },
      { count: 20, units: ['Intermolecular Forces & Properties', 'Chemical Reactions & Stoichiometry'] },
      { count: 20, units: ['Kinetics', 'Thermodynamics'] },
      { count: 20, units: ['Equilibrium', 'Acids & Bases', 'Electrochemistry'] },
    ],
    // 7 FRQs: 3 long (10 pts) + 4 short (4 pts).
    frq: [
      { type: 'long', count: 3, points: 10 },
      { type: 'short', count: 4, points: 4 },
    ],
  },
}

// ──────────────────────────────────────────────────────────────────────────
// In-memory exam store (examId → { exam, createdAt }). TTL ~3 hours.
// ──────────────────────────────────────────────────────────────────────────
const EXAM_TTL_MS = 1000 * 60 * 60 * 3
const exams = new Map()

function pruneExams() {
  const now = Date.now()
  for (const [id, entry] of exams) {
    if (now - entry.createdAt > EXAM_TTL_MS) exams.delete(id)
  }
}

// ──────────────────────────────────────────────────────────────────────────
// Anthropic helper: force a single tool call and return its validated input.
// ──────────────────────────────────────────────────────────────────────────
async function callTool(client, model, { system, user, tool, maxTokens }) {
  const msg = await client.messages.create({
    model,
    max_tokens: maxTokens,
    system,
    tools: [tool],
    tool_choice: { type: 'tool', name: tool.name },
    messages: [{ role: 'user', content: user }],
  })
  const block = msg.content.find((b) => b.type === 'tool_use')
  if (!block) throw new Error('Model did not return structured output')
  return block.input
}

// ── Schemas ─────────────────────────────────────────────────────────────────
const MCQ_TOOL = {
  name: 'submit_mcq',
  description: 'Submit a batch of AP-style multiple-choice questions.',
  input_schema: {
    type: 'object',
    properties: {
      questions: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            question: { type: 'string' },
            options: { type: 'array', items: { type: 'string' }, minItems: 4, maxItems: 4 },
            answer: { type: 'integer', minimum: 0, maximum: 3, description: 'Index (0-3) of the correct option' },
            topic: { type: 'string' },
            explanation: { type: 'string', description: 'Why the correct answer is right (1-2 sentences)' },
          },
          required: ['question', 'options', 'answer', 'explanation'],
        },
      },
    },
    required: ['questions'],
  },
}

const VERIFY_TOOL = {
  name: 'submit_answers',
  description: 'Submit the independently chosen answer for each numbered question.',
  input_schema: {
    type: 'object',
    properties: {
      answers: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            n: { type: 'integer', description: 'Question number (1-based) as shown.' },
            choice: { type: 'integer', minimum: 0, maximum: 3, description: '0=A, 1=B, 2=C, 3=D' },
            confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
          },
          required: ['n', 'choice'],
        },
      },
    },
    required: ['answers'],
  },
}

const FRQ_TOOL = {
  name: 'submit_frq',
  description: 'Submit AP-style free-response questions with grading rubrics.',
  input_schema: {
    type: 'object',
    properties: {
      questions: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            type: { type: 'string', enum: ['long', 'short'] },
            prompt: { type: 'string', description: 'The full FRQ prompt, including any scenario/data described in words.' },
            maxPoints: { type: 'integer' },
            rubric: {
              type: 'array',
              items: { type: 'string' },
              description: 'One bullet per earnable point: what a response must include.',
            },
            modelPoints: { type: 'string', description: 'Concise notes on the ideal answer.' },
          },
          required: ['type', 'prompt', 'maxPoints', 'rubric'],
        },
      },
    },
    required: ['questions'],
  },
}

const GRADE_TOOL = {
  name: 'submit_grade',
  description: 'Submit the grade for one free-response answer.',
  input_schema: {
    type: 'object',
    properties: {
      pointsEarned: { type: 'number', description: 'Points awarded, 0..maxPoints (halves allowed).' },
      feedback: { type: 'string', description: 'Brief, encouraging feedback (2-4 sentences).' },
      missed: {
        type: 'array',
        items: { type: 'string' },
        description: 'Specific rubric points the student did not earn.',
      },
    },
    required: ['pointsEarned', 'feedback'],
  },
}

// ── Generation ────────────────────────────────────────────────────────────
function genSystem(label) {
  return `You are an expert author of ${label} exam questions for the College Board AP exam.
Write questions that match the real exam in style, rigor, and difficulty distribution (a mix of easy, medium, and hard).
Every multiple-choice question must have exactly four options with exactly one unambiguously correct answer and plausible distractors.
Use plain text for science notation (H2O, CO2, 6.022 x 10^23). Do not use markdown or LaTeX.`
}

async function generateMcqBatch(client, model, label, batch) {
  const out = await callTool(client, model, {
    maxTokens: GEN_MAX_TOKENS,
    system: genSystem(label),
    tool: MCQ_TOOL,
    user: `Write ${batch.count} ${label} multiple-choice questions drawn from these topics: ${batch.units.join('; ')}.
Spread them across the listed topics and vary the difficulty like a real AP exam. Keep each explanation to one concise sentence.`,
  })
  return Array.isArray(out.questions) ? out.questions : []
}

async function generateFrqs(client, model, label, frqSpec) {
  const lines = frqSpec
    .map((s) => `${s.count} ${s.type}-answer question(s) worth ${s.points} points each`)
    .join(', ')
  const total = frqSpec.reduce((n, s) => n + s.count, 0)
  const out = await callTool(client, model, {
    maxTokens: GEN_MAX_TOKENS,
    system: genSystem(label),
    tool: FRQ_TOOL,
    user: `Write ${total} ${label} free-response questions: ${lines}.
Long questions should involve experimental design, data analysis, or multi-part reasoning like the real AP exam; short questions are focused single-concept prompts.
For each, set maxPoints to the stated value and provide a rubric with exactly that many earnable-point bullets.`,
  })
  return Array.isArray(out.questions) ? out.questions : []
}

// ── Answer-key verification ─────────────────────────────────────────────
// A second, independent pass re-solves each question WITHOUT seeing the
// generator's answer key. We then keep a question only if the checker agrees
// with the key. Disagreement = likely a bad key or an ambiguous question, so
// we drop it. A verifier failure leaves `choice` null → we keep the question
// (we only drop on positive evidence of a wrong key, so an outage degrades
// gracefully to the old behavior).
async function verifyChunk(client, model, label, questions) {
  const list = questions
    .map(
      (q, i) =>
        `${i + 1}. ${q.question}\n${q.options.map((o, oi) => `   ${'ABCD'[oi]}) ${o}`).join('\n')}`,
    )
    .join('\n\n')
  try {
    const out = await callTool(client, model, {
      maxTokens: VERIFY_MAX_TOKENS,
      system: `You are an expert ${label} exam solver. Independently determine the single best answer for each question. Be rigorous and do not assume any provided ordering implies the answer.`,
      tool: VERIFY_TOOL,
      user: `Choose the correct answer for each question (A=0, B=1, C=2, D=3).\n\n${list}`,
    })
    const choices = new Array(questions.length).fill(null)
    for (const a of out.answers || []) {
      const idx = (a.n | 0) - 1
      if (idx >= 0 && idx < questions.length) choices[idx] = a.choice
    }
    return choices
  } catch {
    return new Array(questions.length).fill(null) // treat as unverified, keep
  }
}

async function verifyMcq(client, model, label, all) {
  const CHUNK = 15
  const chunks = []
  for (let i = 0; i < all.length; i += CHUNK) chunks.push(all.slice(i, i + CHUNK))

  const results = await Promise.all(chunks.map((c) => verifyChunk(client, model, label, c)))

  const kept = []
  let dropped = 0
  chunks.forEach((c, j) => {
    c.forEach((q, k) => {
      const choice = results[j][k]
      if (choice != null && choice !== q.answer) dropped += 1 // checker disagrees → drop
      else kept.push(q)
    })
  })
  return { kept, dropped }
}

function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

async function generateExam(client, model, subject) {
  const bp = BLUEPRINTS[subject]
  pruneExams()

  // Fire all MCQ batches + the FRQ set in parallel (over-generating MCQs).
  const [batchResults, frqs] = await Promise.all([
    Promise.all(bp.mcqBatches.map((b) => generateMcqBatch(client, model, bp.label, b))),
    generateFrqs(client, model, bp.label, bp.frq),
  ])

  const rawMcq = batchResults.flat()
  if (rawMcq.length === 0 || frqs.length === 0) {
    throw new Error('Generation produced an empty section')
  }

  // Verify answer keys, then mix topics and trim to the target exam size.
  const { kept, dropped } = await verifyMcq(client, model, bp.label, rawMcq)
  console.log(`[exam.generate] ${subject}: generated ${rawMcq.length} MCQ, dropped ${dropped} on verification, kept ${kept.length}`)

  const mcq = shuffle(kept)
    .slice(0, bp.mcqTarget)
    .map((q, i) => ({ id: `m${i}`, ...q }))
  const frq = frqs.map((q, i) => ({ id: `f${i}`, ...q }))

  const examId = crypto.randomUUID()
  exams.set(examId, { createdAt: Date.now(), exam: { subject, mcq, frq } })

  // Client-safe payload — no answers, no rubrics.
  return {
    examId,
    subject,
    mcq: mcq.map((q) => ({ id: q.id, question: q.question, options: q.options, topic: q.topic })),
    frq: frq.map((q) => ({ id: q.id, type: q.type, prompt: q.prompt, maxPoints: q.maxPoints })),
  }
}

// ── Grading ──────────────────────────────────────────────────────────────
async function gradeFrq(client, model, label, q, answer) {
  const text = (answer || '').trim()
  if (!text) {
    return { id: q.id, pointsEarned: 0, maxPoints: q.maxPoints, feedback: 'No answer was provided.', missed: q.rubric }
  }
  try {
    const out = await callTool(client, model, {
      maxTokens: GRADE_MAX_TOKENS,
      system: `You are a fair, consistent ${label} AP exam grader. Award points strictly per the rubric, but give credit for correct reasoning expressed in the student's own words.`,
      tool: GRADE_TOOL,
      user: `Grade this free-response answer out of ${q.maxPoints} points.

QUESTION:
${q.prompt}

RUBRIC (one earnable point per bullet):
${q.rubric.map((r, i) => `${i + 1}. ${r}`).join('\n')}
${q.modelPoints ? `\nIDEAL-ANSWER NOTES:\n${q.modelPoints}` : ''}

STUDENT ANSWER:
${text}`,
    })
    const pts = Math.max(0, Math.min(q.maxPoints, Number(out.pointsEarned) || 0))
    return { id: q.id, pointsEarned: pts, maxPoints: q.maxPoints, feedback: out.feedback || '', missed: out.missed || [] }
  } catch {
    return { id: q.id, pointsEarned: 0, maxPoints: q.maxPoints, feedback: 'This answer could not be graded automatically.', missed: [] }
  }
}

async function gradeExam(client, model, examId, mcqAnswers = {}, frqAnswers = {}) {
  const entry = exams.get(examId)
  if (!entry) return null
  const { subject, mcq, frq } = entry.exam
  const label = BLUEPRINTS[subject]?.label || 'AP'

  // MCQ — deterministic.
  let mcqCorrect = 0
  const mcqReview = mcq.map((q) => {
    const chosen = mcqAnswers[q.id]
    const correct = chosen === q.answer
    if (correct) mcqCorrect += 1
    return {
      id: q.id,
      question: q.question,
      options: q.options,
      chosen: chosen ?? null,
      answer: q.answer,
      correct,
      explanation: q.explanation,
    }
  })

  // FRQ — graded by Claude, in parallel.
  const frqReview = await Promise.all(frq.map((q) => gradeFrq(client, model, label, q, frqAnswers[q.id])))

  const mcqPct = mcq.length ? mcqCorrect / mcq.length : 0
  const frqMax = frqReview.reduce((n, r) => n + r.maxPoints, 0)
  const frqEarned = frqReview.reduce((n, r) => n + r.pointsEarned, 0)
  const frqPct = frqMax ? frqEarned / frqMax : 0
  const composite = 0.5 * mcqPct + 0.5 * frqPct

  return {
    predictedScore: predictScore(composite),
    composite,
    mcq: { correct: mcqCorrect, total: mcq.length, pct: mcqPct, review: mcqReview },
    frq: { earned: frqEarned, max: frqMax, pct: frqPct, review: frqReview },
  }
}

// ──────────────────────────────────────────────────────────────────────────
// Routes
// ──────────────────────────────────────────────────────────────────────────
export function setupExam(app, client, model) {
  const needKey = (res) =>
    res.status(503).json({
      error: 'The exam generator needs an API key. Add ANTHROPIC_API_KEY to a .env file in the project root, then restart.',
    })

  app.post('/api/exam/generate', async (req, res) => {
    if (!client) return needKey(res)
    const { subject } = req.body || {}
    const bp = BLUEPRINTS[subject]
    if (!bp || !bp.enabled) {
      return res.status(400).json({ error: 'Practice exams aren’t available for that subject yet.' })
    }
    try {
      const exam = await generateExam(client, model, subject)
      res.json(exam)
    } catch (err) {
      console.error('[exam.generate] error:', err?.message || err)
      res.status(500).json({ error: 'Couldn’t generate the exam. Please try again.' })
    }
  })

  app.post('/api/exam/grade', async (req, res) => {
    if (!client) return needKey(res)
    const { examId, mcqAnswers, frqAnswers } = req.body || {}
    if (!examId) return res.status(400).json({ error: 'Missing examId.' })
    try {
      const result = await gradeExam(client, model, examId, mcqAnswers, frqAnswers)
      if (!result) {
        return res.status(404).json({ error: 'This exam has expired. Please start a new one.' })
      }
      res.json(result)
    } catch (err) {
      console.error('[exam.grade] error:', err?.message || err)
      res.status(500).json({ error: 'Couldn’t grade the exam. Please try again.' })
    }
  })
}
