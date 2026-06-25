// ──────────────────────────────────────────────────────────────────────────
// AI-generated flashcard decks, one unit at a time.
//   POST /api/flashcards/generate  { subject, unit, count? } → { cards: [...] }
// Each card is a { term, definition } pair. Stateless and cheap — a single
// tool-use call per deck.
// ──────────────────────────────────────────────────────────────────────────
const GEN_MAX_TOKENS = 4096
const LABELS = { biology: 'AP Biology', chemistry: 'AP Chemistry' }

const CARDS_TOOL = {
  name: 'submit_flashcards',
  description: 'Submit a deck of study flashcards.',
  input_schema: {
    type: 'object',
    properties: {
      cards: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            term: { type: 'string', description: 'A key term, concept, or short question (front of the card).' },
            definition: { type: 'string', description: 'A clear, concise explanation, 1-2 sentences (back of the card).' },
          },
          required: ['term', 'definition'],
        },
      },
    },
    required: ['cards'],
  },
}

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

export function setupFlashcards(app, client, model) {
  app.post('/api/flashcards/generate', async (req, res) => {
    if (!client) {
      return res.status(503).json({
        error: 'Flashcards need an API key. Add ANTHROPIC_API_KEY to a .env file in the project root, then restart.',
      })
    }
    const { subject, unit, count } = req.body || {}
    const label = LABELS[subject]
    if (!label || !unit) return res.status(400).json({ error: 'Missing subject or unit.' })

    const n = Math.min(Math.max(Number(count) || 16, 8), 24)
    try {
      const out = await callTool(client, model, {
        maxTokens: GEN_MAX_TOKENS,
        system: `You are an expert ${label} teacher making study flashcards for high-school students. Write in plain text (e.g. H2O, CO2, 6.022 x 10^23); never use markdown or LaTeX.`,
        tool: CARDS_TOOL,
        user: `Create ${n} flashcards covering the most important terms and concepts from ${label}, ${unit}.
Put a concise term or concept on the front and a clear one- to two-sentence explanation on the back. Spread the cards across the unit's key ideas, and vary between vocabulary, processes, and "why it matters" cards.`,
      })
      const cards = Array.isArray(out.cards)
        ? out.cards.filter((c) => c && c.term && c.definition).map((c) => ({ term: c.term, definition: c.definition }))
        : []
      if (!cards.length) throw new Error('empty deck')
      res.json({ subject, unit, cards })
    } catch (err) {
      console.error('[flashcards.generate] error:', err?.message || err)
      res.status(500).json({ error: 'Couldn’t generate flashcards. Please try again.' })
    }
  })
}
