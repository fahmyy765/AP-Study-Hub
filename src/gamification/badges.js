// Badge definitions. Each `check` runs against the progress summary
// (see ProgressContext): { quiz, deck, exam, predictor, planner, total,
// bestScore, subjects, activeDays, longestStreak }.
export const BADGES = [
  { id: 'first-steps', icon: '👣', title: 'First Steps', desc: 'Complete your first study activity.', check: (s) => s.total >= 1 },
  { id: 'quiz-rookie', icon: '✅', title: 'Quiz Rookie', desc: 'Finish your first quiz.', check: (s) => s.quiz >= 1 },
  { id: 'quiz-master', icon: '🏆', title: 'Quiz Master', desc: 'Finish 10 quizzes.', check: (s) => s.quiz >= 10 },
  { id: 'card-shark', icon: '🃏', title: 'Card Shark', desc: 'Study 5 flashcard decks.', check: (s) => s.deck >= 5 },
  { id: 'exam-debut', icon: '📝', title: 'Exam Debut', desc: 'Take your first practice exam.', check: (s) => s.exam >= 1 },
  { id: 'exam-veteran', icon: '🎖️', title: 'Exam Veteran', desc: 'Take 5 practice exams.', check: (s) => s.exam >= 5 },
  { id: 'solid-four', icon: '💪', title: 'Solid Four', desc: 'Earn a predicted score of 4 or higher.', check: (s) => s.bestScore >= 4 },
  { id: 'top-score', icon: '🌟', title: 'Top Score', desc: 'Earn a predicted score of 5.', check: (s) => s.bestScore >= 5 },
  { id: 'on-fire', icon: '🔥', title: 'On Fire', desc: 'Reach a 3-day study streak.', check: (s) => s.longestStreak >= 3 },
  { id: 'unstoppable', icon: '⚡', title: 'Unstoppable', desc: 'Reach a 7-day study streak.', check: (s) => s.longestStreak >= 7 },
  { id: 'planner-pro', icon: '📅', title: 'Planner Pro', desc: 'Check off 10 study-plan tasks.', check: (s) => s.planner >= 10 },
  { id: 'polymath', icon: '🧬', title: 'Polymath', desc: 'Study both Biology and Chemistry.', check: (s) => s.subjects >= 2 },
  { id: 'dedicated', icon: '📚', title: 'Dedicated', desc: 'Study on 5 different days.', check: (s) => s.activeDays >= 5 },
]
