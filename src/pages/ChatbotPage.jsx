import { useOutletContext } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import Chat from '../components/Chat.jsx'

export default function ChatbotPage() {
  const { theme } = useOutletContext()
  const base = `/${theme.key}`

  return (
    <PageShell
      theme={theme}
      title="🤖 AI Tutor"
      subtitle={`Chat with a tutor focused on ${theme.name}.`}
      backTo={base}
      backLabel={`${theme.short} hub`}
    >
      <Chat key={theme.key} theme={theme} subject={theme.key} />

      <p className="mt-4 text-center text-xs text-slate-400">
        The tutor is an AI and can make mistakes — always double-check important facts with your
        textbook or teacher.
      </p>
    </PageShell>
  )
}
