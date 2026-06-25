import { useEffect, useRef, useState } from 'react'

const starters = {
  biology: [
    'Explain how mitosis works',
    'What’s the difference between DNA and RNA?',
    'Help me understand cellular respiration',
  ],
  chemistry: [
    'How do I balance a chemical equation?',
    'Explain moles and molar mass',
    'What is an exothermic reaction?',
  ],
}

const MAX_ATTACHMENTS = 4
const MAX_DIM = 1568 // Claude's optimal max image edge; we downscale to this

// Load an image file, downscale it, and return { id, mediaType, data(base64) }.
function compressImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onerror = () => resolve(null)
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => resolve(null)
      img.onload = () => {
        let { width, height } = img
        if (width > MAX_DIM || height > MAX_DIM) {
          const scale = Math.min(MAX_DIM / width, MAX_DIM / height)
          width = Math.round(width * scale)
          height = Math.round(height * scale)
        }
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#ffffff' // flatten transparency to white (good for diagrams)
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0, width, height)
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9)
        resolve({ id: crypto.randomUUID(), mediaType: 'image/jpeg', data: dataUrl.split(',')[1] })
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

const srcOf = (a) => `data:${a.mediaType};base64,${a.data}`

// Convert our message shape to the Anthropic content format the server expects.
function toApiMessage(m) {
  if (m.role === 'assistant') return { role: 'assistant', content: m.content }
  if (m.attachments && m.attachments.length) {
    const blocks = []
    if (m.content) blocks.push({ type: 'text', text: m.content })
    for (const a of m.attachments) {
      blocks.push({ type: 'image', source: { type: 'base64', media_type: a.mediaType, data: a.data } })
    }
    return { role: 'user', content: blocks }
  }
  return { role: 'user', content: m.content }
}

export default function Chat({ theme, subject }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [attachments, setAttachments] = useState([]) // pending images: { id, mediaType, data }
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  // 'loading' | 'ready' | 'unconfigured' | 'down'
  const [status, setStatus] = useState('loading')

  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const fileRef = useRef(null)

  // Check whether the server has an API key configured.
  useEffect(() => {
    let cancelled = false
    fetch('/api/health')
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setStatus(data.configured ? 'ready' : 'unconfigured')
      })
      .catch(() => {
        if (!cancelled) setStatus('down')
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Auto-scroll to the newest message.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function addFiles(fileList) {
    const imgs = Array.from(fileList).filter((f) => f.type.startsWith('image/'))
    if (!imgs.length) return
    const room = Math.max(0, MAX_ATTACHMENTS - attachments.length)
    const processed = (await Promise.all(imgs.slice(0, room).map(compressImage))).filter(Boolean)
    if (processed.length) setAttachments((a) => [...a, ...processed])
  }

  function onPaste(e) {
    const items = e.clipboardData?.items
    if (!items) return
    const files = []
    for (const it of items) {
      if (it.type.startsWith('image/')) {
        const f = it.getAsFile()
        if (f) files.push(f)
      }
    }
    if (files.length) {
      e.preventDefault() // paste image instead of pasting nothing/text
      addFiles(files)
    }
  }

  function removeAttachment(id) {
    setAttachments((a) => a.filter((x) => x.id !== id))
  }

  async function send(text) {
    const content = (text ?? input).trim()
    const atts = attachments
    if ((!content && atts.length === 0) || loading || status !== 'ready') return

    const history = [...messages, { role: 'user', content, attachments: atts }]
    setMessages([...history, { role: 'assistant', content: '' }])
    setInput('')
    setAttachments([])
    setError(null)
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, messages: history.map(toApiMessage) }),
      })

      if (!res.ok || !res.body) {
        let msg = 'Something went wrong. Please try again.'
        try {
          const j = await res.json()
          if (j.error) msg = j.error
        } catch {
          // response wasn't JSON
        }
        setMessages((m) => m.slice(0, -1)) // remove empty assistant placeholder
        setError(msg)
        return
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let acc = ''
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        acc += decoder.decode(value, { stream: true })
        setMessages((m) => {
          const copy = m.slice()
          copy[copy.length - 1] = { role: 'assistant', content: acc }
          return copy
        })
      }
    } catch {
      setMessages((m) => m.slice(0, -1))
      setError('Could not reach the tutor. Make sure the server is running (npm run dev).')
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  function onKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  const lastIsEmptyAssistant =
    messages.length > 0 &&
    messages[messages.length - 1].role === 'assistant' &&
    messages[messages.length - 1].content === ''

  const canSend = status === 'ready' && !loading && (input.trim() || attachments.length > 0)

  return (
    <div className="flex h-[70vh] min-h-[28rem] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className={`flex items-center gap-2 bg-gradient-to-r ${theme.gradient} px-5 py-3 text-white`}>
        <span className="text-xl">🤖</span>
        <p className="font-display font-bold">{theme.name} Tutor</p>
        {messages.length > 0 && (
          <button
            onClick={() => {
              setMessages([])
              setError(null)
            }}
            className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white hover:bg-white/30"
          >
            Clear chat
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.length === 0 && (
          <div className="grid h-full place-items-center text-center">
            <div>
              <div className="text-4xl">{theme.emoji}</div>
              <p className="mt-3 max-w-sm text-slate-500">
                Hi! I’m your {theme.name} tutor. Ask me anything — you can even attach a photo or
                screenshot of a problem. Try one of these:
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {(starters[subject] || []).map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    disabled={status !== 'ready'}
                    className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 hover:bg-slate-50 ${theme.border} ${theme.text}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === 'user'
                  ? `rounded-tr-sm text-white ${theme.dot}`
                  : 'rounded-tl-sm bg-slate-100 text-slate-800'
              }`}
            >
              {m.attachments?.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-2">
                  {m.attachments.map((a) => (
                    <img
                      key={a.id}
                      src={srcOf(a)}
                      alt="attachment"
                      className="max-h-40 rounded-lg border border-white/30 object-contain"
                    />
                  ))}
                </div>
              )}
              {m.content ? (
                <span className="whitespace-pre-wrap">{m.content}</span>
              ) : lastIsEmptyAssistant && i === messages.length - 1 ? (
                <TypingDots />
              ) : null}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Setup / error notices */}
      {status === 'unconfigured' && (
        <div className="border-t border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-900">
          🔑 The tutor needs an API key. Copy <code>.env.example</code> to <code>.env</code>, paste
          your Anthropic key, and restart <code>npm run dev</code>.
        </div>
      )}
      {status === 'down' && (
        <div className="border-t border-rose-200 bg-rose-50 px-5 py-3 text-sm text-rose-900">
          ⚠ Can’t reach the tutor server. Make sure it’s running with <code>npm run dev</code>.
        </div>
      )}
      {error && (
        <div className="border-t border-rose-200 bg-rose-50 px-5 py-3 text-sm text-rose-900">{error}</div>
      )}

      {/* Composer */}
      <div className="border-t border-slate-100 p-4">
        {/* Pending image previews */}
        {attachments.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {attachments.map((a) => (
              <div key={a.id} className="relative">
                <img src={srcOf(a)} alt="" className="h-16 w-16 rounded-lg border border-slate-200 object-cover" />
                <button
                  onClick={() => removeAttachment(a.id)}
                  className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-slate-800 text-xs font-bold text-white hover:bg-slate-600"
                  aria-label="Remove image"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-end gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              addFiles(e.target.files)
              e.target.value = '' // allow re-picking the same file
            }}
          />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={status !== 'ready' || loading || attachments.length >= MAX_ATTACHMENTS}
            title="Attach an image or screenshot"
            className="grid h-11 w-11 flex-none place-items-center rounded-2xl border border-slate-200 text-lg text-slate-500 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            📎
          </button>
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            onPaste={onPaste}
            disabled={status !== 'ready' || loading}
            placeholder={
              status === 'ready'
                ? 'Ask a question, or paste/attach an image…  (Enter to send)'
                : 'Tutor unavailable'
            }
            className="max-h-40 flex-1 resize-none rounded-2xl border border-slate-200 px-4 py-2.5 text-sm focus:border-slate-400 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-50"
          />
          <button
            onClick={() => send()}
            disabled={!canSend}
            className={`rounded-full px-5 py-2.5 text-sm font-bold text-white shadow transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${theme.button}`}
          >
            {loading ? '…' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  )
}

function TypingDots() {
  return (
    <span className="inline-flex gap-1">
      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
    </span>
  )
}
