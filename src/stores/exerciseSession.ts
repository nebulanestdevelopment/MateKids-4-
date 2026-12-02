import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { db } from '@/infrastructure/database/dexie'
import { StudentAnswerRepository } from '@/infrastructure/repositories/StudentAnswerRepository'
import { validateAnswer, calcAccuracy } from '@/domain/rules/mathValidator'
import { useProgressStore } from './progress'
import type { Exercise, StudySession } from '@/infrastructure/database/schema'

export interface AnsweredQuestion {
  exercise: Exercise
  givenAnswer: string
  isCorrect: boolean
  timeSeconds: number
}

export const useExerciseSessionStore = defineStore('exerciseSession', () => {
  const session = ref<StudySession | null>(null)
  const queue = ref<Exercise[]>([])
  const currentIndex = ref(0)
  const answered = ref<AnsweredQuestion[]>([])
  const questionStartedAt = ref(0)
  const lastAnswer = ref<AnsweredQuestion | null>(null)

  const currentExercise = computed(() => queue.value[currentIndex.value] ?? null)
  const isFinished = computed(() => currentIndex.value >= queue.value.length && queue.value.length > 0)
  const progress = computed(() =>
    queue.value.length ? Math.round((currentIndex.value / queue.value.length) * 100) : 0,
  )
  const accuracy = computed(() => calcAccuracy(answered.value.map((a) => a.isCorrect)))

  async function startSession(
    studentId: string,
    exercises: Exercise[],
    type: StudySession['sessionType'],
  ) {
    const id = crypto.randomUUID()
    const newSession: StudySession = {
      id,
      studentId,
      startedAt: Date.now(),
      sessionType: type,
    }
    await db.studySessions.add(newSession)
    session.value = newSession
    queue.value = exercises
    currentIndex.value = 0
    answered.value = []
    lastAnswer.value = null
    startQuestion()
  }

  function startQuestion() {
    questionStartedAt.value = Date.now()
  }

  async function submitAnswer(givenAnswer: string): Promise<AnsweredQuestion> {
    const ex = currentExercise.value
    if (!ex || !session.value) throw new Error('No active exercise')

    const timeSeconds = Math.round((Date.now() - questionStartedAt.value) / 1000)
    const isCorrect = validateAnswer(givenAnswer, ex.correctAnswer)

    const record = {
      id: crypto.randomUUID(),
      exerciseId: ex.id,
      topicId: ex.topicId,
      sessionId: session.value.id,
      givenAnswer,
      isCorrect,
      timeSeconds,
      answeredAt: Date.now(),
    }

    await StudentAnswerRepository.save(record)

    // Actualiza progreso del tema en segundo plano
    const progressStore = useProgressStore()
    progressStore.updateAfterAnswer(session.value.studentId, ex.topicId).catch(() => {})

    const result: AnsweredQuestion = { exercise: ex, givenAnswer, isCorrect, timeSeconds }
    answered.value.push(result)
    lastAnswer.value = result
    return result
  }

  function advance() {
    currentIndex.value++
    lastAnswer.value = null
    if (!isFinished.value) startQuestion()
  }

  async function finishSession() {
    if (!session.value) return
    await db.studySessions.update(session.value.id, { completedAt: Date.now() })
  }

  function reset() {
    session.value = null
    queue.value = []
    currentIndex.value = 0
    answered.value = []
    lastAnswer.value = null
  }

  return {
    session, queue, currentIndex, answered, lastAnswer,
    currentExercise, isFinished, progress, accuracy,
    startSession, submitAnswer, advance, finishSession, reset,
  }
})
