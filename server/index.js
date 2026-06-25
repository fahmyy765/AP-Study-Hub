import 'dotenv/config'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import express from 'express'
import Anthropic from '@anthropic-ai/sdk'

import { setupAuth } from './auth.js'
import { setupExam } from './exam.js'
import { setupFlashcards } from './flashcards.js'

// ──────────────────────────────────────────────────────────────────────────
// Config — tweak these freely.
// ──────────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 8787
const MODEL = 'claude-opus-4-8' // smartest. For lower cost: 'claude-sonnet-4-6' or 'claude-haiku-4-5'
const MAX_TOKENS = 2048
// Adaptive thinking lets Claude reason more on hard problems (great for AP work).
// For snappier, cheaper replies set THINKING to { type: 'disabled' }.
const THINKING = { type: 'adaptive' }
const EFFORT = 'medium' // 'low' | 'medium' | 'high' — balances quality vs. speed/cost

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const apiKey = process.env.ANTHROPIC_API_KEY
const client = apiKey ? new Anthropic({ apiKey }) : null

// ──────────────────────────────────────────────────────────────────────────
// System prompts — keep the tutor locked to AP Biology & Chemistry.
// ──────────────────────────────────────────────────────────────────────────
function systemPrompt(subject) {
  const focus =
    subject === 'biology'
      ? 'You specialize in AP Biology, but you may also help with AP Chemistry when it comes up.'
      : subject === 'chemistry'
        ? 'You specialize in AP Chemistry, but you may also help with AP Biology when it comes up.'
        : 'You help with AP Biology and AP Chemistry.'

  return `You are a friendly, encouraging tutor for high-school students preparing for AP exams. ${focus}

SCOPE
- Only help with AP Biology and AP Chemistry topics.
- If asked about anything unrelated (other subjects, essays, coding, personal advice, etc.), politely decline in one sentence and steer the student back to biology or chemistry.

HOW TO TEACH
- Explain at a high-school level: clear, warm, and encouraging.
- Use analogies and break problems into simple steps.
- For homework-style questions, help the student understand the reasoning and show a worked example — don't just dump a final answer with no explanation.
- Keep replies focused and not overly long. Ask a short follow-up question when it helps.
- If the student shares an image (a problem, diagram, graph, or screenshot), read it carefully and use what you see to help them understand it.

FORMATTING
- Write in plain text. Use short paragraphs and simple "- " bullet points.
- Do NOT use markdown headers, bold/asterisks, or LaTeX.
- Write chemistry in plain text, e.g. H2O, CO2, 2 H2 + O2 -> 2 H2O. Use ^ for exponents (6.022 x 10^23).

SAFETY
- Never give instructions to synthesize or obtain dangerous or illegal substances, drugs, explosives, weapons, or to enhance/produce pathogens.
- Keep everything educational and age-appropriate. If a request crosses that line, briefly decline and offer a safe, curriculum-relevant alternative.`
}

// ──────────────────────────────────────────────────────────────────────────
// App
// ──────────────────────────────────────────────────────────────────────────
const app = express()
app.use(express.json({ limit: '25mb' })) // large enough for a few inline images

// Sessions + Google sign-in. Must come before routes that read req.user and
// before the static/catch-all block below.
const authConfigured = setupAuth(app)

// Full-length AP practice exams (AI-generated + AI-graded). Reuses the Anthropic
// client + MODEL; routes report a setup message if the key is missing.
setupExam(app, client, MODEL)

// AI-generated flashcard decks per unit.
setupFlashcards(app, client, MODEL)

// Lets the frontend show a friendly banner before the student sends anything.
app.get('/api/health', (req, res) => {
  res.json({ ok: true, configured: Boolean(client) })
})

app.post('/api/chat', async (req, res) => {
  if (!client) {
    return res.status(503).json({
      error:
        'The AI tutor isn’t configured yet. Add ANTHROPIC_API_KEY to a .env file in the project root, then restart.',
    })
  }

  const { subject, messages } = req.body || {}

  // Validate the conversation: an array of {role, content} turns. Content may be
  // a plain string OR an array of blocks (text + images) for messages with
  // uploaded pictures.
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'No messages provided.' })
  }

  const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']

  // Returns sanitized content (string or block array) or null if unusable.
  function sanitizeContent(content) {
    if (typeof content === 'string') return content.trim() ? content : null
    if (!Array.isArray(content)) return null
    const blocks = content.filter((b) => {
      if (!b || typeof b !== 'object') return false
      if (b.type === 'text') return typeof b.text === 'string' && b.text.length > 0
      if (b.type === 'image') {
        return (
          b.source &&
          b.source.type === 'base64' &&
          ALLOWED_IMAGE_TYPES.includes(b.source.media_type) &&
          typeof b.source.data === 'string' &&
          b.source.data.length > 0
        )
      }
      return false
    })
    return blocks.length ? blocks : null
  }

  const clean = messages
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant'))
    .map((m) => ({ role: m.role, content: sanitizeContent(m.content) }))
    .filter((m) => m.content !== null)
    .slice(-24) // keep the last 24 turns for context
  if (clean.length === 0 || clean[clean.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'The last message must be from the user.' })
  }

  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('X-Accel-Buffering', 'no') // disable proxy buffering so tokens stream

  try {
    const stream = client.messages.stream({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      thinking: THINKING,
      output_config: { effort: EFFORT },
      system: systemPrompt(subject),
      messages: clean,
    })

    // Forward only the visible answer text as it streams in.
    stream.on('text', (delta) => res.write(delta))

    const final = await stream.finalMessage()

    // Safety classifier or model refusal — send a gentle fallback line.
    if (final.stop_reason === 'refusal' && !res.writableEnded) {
      res.write(
        '\n\nI’m sorry, I can’t help with that one. Let’s keep things to AP Biology and Chemistry — ask me about a topic and I’ll walk you through it!',
      )
    }

    res.end()
  } catch (err) {
    console.error('[chat] error:', err?.message || err)
    if (!res.headersSent) {
      res.status(500).json({ error: 'The tutor had a problem responding. Please try again.' })
    } else {
      res.end()
    }
  }
})

// In production (`npm run build` then `npm start`) serve the built site too.
const distPath = path.join(__dirname, '..', 'dist')
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath))
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      res.sendFile(path.join(distPath, 'index.html'))
    } else {
      next()
    }
  })
}

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`)
  if (!client) {
    console.warn('⚠  ANTHROPIC_API_KEY not set — the chatbot will return a setup message until you add it to .env')
  }
  if (!authConfigured) {
    console.warn('⚠  Google sign-in not configured — set GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET in .env to enable login')
  }
})
