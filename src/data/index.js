import { biology } from './biology.js'
import { chemistry } from './chemistry.js'

export const subjectData = { biology, chemistry }

export function getSubjectData(key) {
  return subjectData[key] ?? null
}
