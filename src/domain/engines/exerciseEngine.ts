import type { Exercise } from '@/infrastructure/database/schema'

/**
 * Desordena las opciones de un ejercicio antes de mostrarlo.
 * Devuelve un nuevo objeto con opciones mezcladas (no muta el original).
 */
export function shuffleOptions(exercise: Exercise): Exercise {
  const opts = [...exercise.options]
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[opts[i], opts[j]] = [opts[j]!, opts[i]!]
  }
  return { ...exercise, options: opts }
}

/**
 * Selecciona N ejercicios de un pool garantizando:
 * - Sin duplicados consecutivos de la misma pregunta.
 * - Mezcla aleatoria.
 */
export function pickExercises(pool: Exercise[], count: number): Exercise[] {
  if (pool.length === 0) return []
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  const result: Exercise[] = []
  while (result.length < count) {
    for (const ex of shuffled) {
      if (result.length >= count) break
      result.push(shuffleOptions(ex))
    }
  }
  return result
}

/**
 * Genera el conjunto de 40 preguntas del diagnóstico inicial
 * distribuyendo por tema según el plan pedagógico.
 */
export function buildDiagnosticSet(exercisesByTopic: Record<string, Exercise[]>): Exercise[] {
  const distribution: Record<string, number> = {
    tables: 10,
    multiplication: 10,
    division: 10,
    money: 5,
    measures: 5,
  }

  const result: Exercise[] = []
  for (const [topicId, count] of Object.entries(distribution)) {
    const pool = exercisesByTopic[topicId] ?? []
    result.push(...pickExercises(pool, count))
  }

  // Mezcla final para que no estén agrupados por tema
  return result.sort(() => Math.random() - 0.5)
}
