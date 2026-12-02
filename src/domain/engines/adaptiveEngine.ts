export type Difficulty = 1 | 2 | 3

/**
 * Recomienda el nivel de dificultad siguiente basándose en el rendimiento reciente.
 * Se aplica sólo cuando hay al menos 3 respuestas para evitar cambios prematuros.
 */
export function recommendDifficulty(
  accuracy: number,
  current: Difficulty,
  totalAnswered: number,
): Difficulty {
  if (totalAnswered < 3) return current

  if (accuracy < 60) return 1
  if (accuracy < 80) return current
  if (accuracy < 90) return Math.min(current + 1, 3) as Difficulty
  return Math.min(current + 1, 3) as Difficulty
}

/**
 * Clasifica el dominio de un tema según el porcentaje de aciertos.
 */
export type MasteryLevel = 'needs_review' | 'in_progress' | 'good' | 'mastered'

export function getMasteryLevel(accuracy: number): MasteryLevel {
  if (accuracy < 60) return 'needs_review'
  if (accuracy < 80) return 'in_progress'
  if (accuracy < 90) return 'good'
  return 'mastered'
}

export const MASTERY_LABELS: Record<MasteryLevel, string> = {
  needs_review: 'Necesita refuerzo',
  in_progress: 'En progreso',
  good: 'Buen dominio',
  mastered: 'Dominado',
}

export const MASTERY_COLORS: Record<MasteryLevel, string> = {
  needs_review: 'text-error',
  in_progress: 'text-solar',
  good: 'text-turquoise',
  mastered: 'text-success',
}
