import { useState } from 'react'

// Interactive central dogma: DNA → (transcription) → mRNA → (translation) → protein.
const parts = [
  { id: 'dna', name: 'DNA', description: 'The genetic blueprint, stored in the nucleus. Its sequence of bases (A, T, C, G) carries the instructions for building proteins.' },
  { id: 'transcription', name: 'Transcription', description: 'In the nucleus, RNA polymerase reads a gene and builds a complementary mRNA copy. RNA uses uracil (U) in place of thymine (T).' },
  { id: 'mrna', name: 'mRNA', description: 'Messenger RNA carries the copied instructions out of the nucleus to a ribosome. It is read in three-base groups called codons.' },
  { id: 'translation', name: 'Translation', description: 'At the ribosome, tRNA molecules match their anticodons to mRNA codons and deliver amino acids, which link into a protein.' },
  { id: 'protein', name: 'Protein', description: 'The finished chain of amino acids folds into a 3-D shape that determines its job — the trait the gene codes for.' },
  { id: 'code', name: 'The genetic code', description: 'Each codon (three bases) specifies one amino acid. A start codon (AUG) begins translation and stop codons end it. The code is shared by nearly all life.' },
]

export default function CentralDogmaDiagram() {
  const [active, setActive] = useState('transcription')
  const activePart = parts.find((p) => p.id === active)
  const on = (id) => active === id
  const nodeFill = (id, c) => (on(id) ? c.on : c.off)

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="grid place-items-center rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <svg viewBox="0 0 440 170" className="w-full" role="img" aria-label="Central dogma diagram">
          {/* DNA */}
          <g className="cursor-pointer" onClick={() => setActive('dna')}>
            <rect x="14" y="60" width="92" height="56" rx="14" fill={nodeFill('dna', { on: '#7c3aed', off: '#c4b5fd' })} />
            <text x="60" y="93" textAnchor="middle" fontSize="15" fontWeight="700" fill={on('dna') ? '#fff' : '#3b0764'} className="pointer-events-none">DNA</text>
          </g>
          {/* transcription arrow */}
          <g className="cursor-pointer" onClick={() => setActive('transcription')}>
            <line x1="108" y1="88" x2="166" y2="88" stroke={on('transcription') ? '#1e293b' : '#94a3b8'} strokeWidth={on('transcription') ? 4 : 3} markerEnd="url(#cd-arrow)" />
            <text x="137" y="76" textAnchor="middle" fontSize="10" fill="#64748b" className="pointer-events-none">transcription</text>
          </g>
          {/* mRNA */}
          <g className="cursor-pointer" onClick={() => setActive('mrna')}>
            <rect x="170" y="60" width="92" height="56" rx="14" fill={nodeFill('mrna', { on: '#0891b2', off: '#a5f3fc' })} />
            <text x="216" y="93" textAnchor="middle" fontSize="15" fontWeight="700" fill={on('mrna') ? '#fff' : '#083344'} className="pointer-events-none">mRNA</text>
          </g>
          {/* translation arrow */}
          <g className="cursor-pointer" onClick={() => setActive('translation')}>
            <line x1="264" y1="88" x2="322" y2="88" stroke={on('translation') ? '#1e293b' : '#94a3b8'} strokeWidth={on('translation') ? 4 : 3} markerEnd="url(#cd-arrow)" />
            <text x="293" y="76" textAnchor="middle" fontSize="10" fill="#64748b" className="pointer-events-none">translation</text>
          </g>
          {/* Protein */}
          <g className="cursor-pointer" onClick={() => setActive('protein')}>
            <rect x="326" y="60" width="100" height="56" rx="14" fill={nodeFill('protein', { on: '#15803d', off: '#86efac' })} />
            <text x="376" y="93" textAnchor="middle" fontSize="15" fontWeight="700" fill={on('protein') ? '#fff' : '#052e16'} className="pointer-events-none">Protein</text>
          </g>
          <defs>
            <marker id="cd-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#94a3b8" />
            </marker>
          </defs>
        </svg>
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {parts.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                active === p.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-display text-xl font-bold text-slate-900">{activePart.name}</h3>
          <p className="mt-2 text-slate-600">{activePart.description}</p>
        </div>
      </div>
    </div>
  )
}
