// Per-subject theming. Class names are written out in full (no string
// concatenation) so Tailwind's scanner can detect and generate them.

export const themes = {
  biology: {
    key: 'biology',
    name: 'AP Biology',
    short: 'Biology',
    emoji: '🧬',
    tagline: 'Cells, energy, genetics, evolution & the living world.',
    gradient: 'from-emerald-400 via-teal-400 to-green-500',
    gradientText: 'from-emerald-500 to-teal-600',
    bgSoft: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    textStrong: 'text-emerald-800',
    ring: 'ring-emerald-300',
    chip: 'bg-emerald-100 text-emerald-800',
    button: 'bg-emerald-500 hover:bg-emerald-600 focus-visible:outline-emerald-600',
    dot: 'bg-emerald-500',
    accent: 'accent-emerald-500',
  },
  chemistry: {
    key: 'chemistry',
    name: 'AP Chemistry',
    short: 'Chemistry',
    emoji: '⚗️',
    tagline: 'Atoms, reactions, energy & the periodic table.',
    gradient: 'from-amber-400 via-orange-400 to-orange-500',
    gradientText: 'from-orange-500 to-amber-600',
    bgSoft: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-700',
    textStrong: 'text-orange-800',
    ring: 'ring-orange-300',
    chip: 'bg-orange-100 text-orange-800',
    button: 'bg-orange-500 hover:bg-orange-600 focus-visible:outline-orange-600',
    dot: 'bg-orange-500',
    accent: 'accent-orange-500',
  },
}

export function getTheme(subject) {
  return themes[subject] ?? null
}

export const subjectKeys = Object.keys(themes)
