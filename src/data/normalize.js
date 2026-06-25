// Normalizes a unit into the rich shape regardless of whether it was authored
// in the new format (articles[]/quizzes[]/videos[]/visuals[]) or the original
// simple format (article/quiz). This lets Biology use rich content while
// Chemistry keeps working until it's built out.

export function normalizeUnit(unit) {
  const articles =
    unit.articles ??
    (unit.article
      ? [{ id: 'overview', title: unit.title, readingTime: unit.article.readingTime, sections: unit.article.sections }]
      : [])

  const quizzes =
    unit.quizzes ??
    (unit.quiz ? [{ id: 'quiz', title: `${unit.title} Quiz`, questions: unit.quiz }] : [])

  return {
    ...unit,
    number: unit.number ?? null,
    bigIdea: unit.bigIdea ?? null,
    articles,
    slides: unit.slides ?? [],
    quizzes,
    videos: unit.videos ?? [],
    visuals: unit.visuals ?? [],
  }
}

export function normalizeUnits(units) {
  return (units ?? []).map(normalizeUnit)
}
