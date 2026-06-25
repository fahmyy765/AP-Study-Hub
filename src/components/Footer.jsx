export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-slate-500">
        <p className="font-display font-semibold text-slate-700">AP Study Hub</p>
        <p className="mt-1">
          A friendly study companion for AP Biology &amp; AP Chemistry. Built for learning — always
          double-check facts with your textbook and teacher.
        </p>
        <p className="mt-2 text-xs text-slate-400">
          Sample content for demonstration. © {new Date().getFullYear()} AP Study Hub.
        </p>
      </div>
    </footer>
  )
}
