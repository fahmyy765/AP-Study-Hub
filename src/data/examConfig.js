// Client-side config for full-length AP practice exams.
// Counts + timing mirror the real College Board exams. The server holds the
// matching question blueprint in server/exam.js — keep the two in sync.

export const examConfig = {
  biology: {
    enabled: true,
    mcqCount: 60,
    mcqMinutes: 90,
    frqCount: 6,
    frqMinutes: 90,
    frqBreakdown: '2 long + 4 short',
    frqMax: 36, // 2 long (10) + 4 short (4) — matches the exam generator
    // Rough public score-band approximations (composite %) → 1–5. Display only;
    // the server is the source of truth for the actual prediction.
    scoreBands: [
      { min: 70, score: 5 },
      { min: 57, score: 4 },
      { min: 42, score: 3 },
      { min: 27, score: 2 },
      { min: 0, score: 1 },
    ],
  },
  chemistry: {
    enabled: true,
    mcqCount: 60,
    mcqMinutes: 90,
    frqCount: 7,
    frqMinutes: 105,
    frqBreakdown: '3 long + 4 short',
    frqMax: 52, // 3 long (10) + 4 short (4) — matches the exam generator
    scoreBands: [
      { min: 70, score: 5 },
      { min: 57, score: 4 },
      { min: 42, score: 3 },
      { min: 27, score: 2 },
      { min: 0, score: 1 },
    ],
  },
}

export function getExamConfig(subject) {
  return examConfig[subject] ?? null
}
