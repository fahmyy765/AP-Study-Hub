// A single 3D flip card. Controlled: the parent owns `flipped` so it resets
// when the card changes. Click or press Space/Enter to flip.
export default function Flashcard({ term, definition, flipped, onFlip, theme }) {
  return (
    <div className="[perspective:1200px]">
      <button
        type="button"
        onClick={onFlip}
        className="relative h-72 w-full cursor-pointer select-none rounded-3xl text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2"
        aria-label={flipped ? 'Definition. Click to see the term.' : 'Term. Click to see the definition.'}
      >
        <div
          className={[
            'relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]',
            flipped ? '[transform:rotateY(180deg)]' : '',
          ].join(' ')}
        >
          {/* Front — term */}
          <Face className="border-slate-200 bg-white">
            <span className={`absolute left-5 top-4 text-xs font-bold uppercase tracking-wide ${theme.text}`}>Term</span>
            <p className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">{term}</p>
            <span className="absolute bottom-4 text-xs font-semibold text-slate-400">Click to flip →</span>
          </Face>

          {/* Back — definition */}
          <Face className={`${theme.border} ${theme.bgSoft} [transform:rotateY(180deg)]`}>
            <span className={`absolute left-5 top-4 text-xs font-bold uppercase tracking-wide ${theme.text}`}>
              Definition
            </span>
            <p className="text-lg font-medium leading-relaxed text-slate-800">{definition}</p>
          </Face>
        </div>
      </button>
    </div>
  )
}

function Face({ className = '', children }) {
  return (
    <div
      className={`absolute inset-0 grid place-items-center rounded-3xl border p-8 text-center shadow-sm [backface-visibility:hidden] ${className}`}
    >
      {children}
    </div>
  )
}
