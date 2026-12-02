import { defineStore } from 'pinia'
import { ref } from 'vue'
import { db } from '@/infrastructure/database/dexie'
import { TopicProgressRepository } from '@/infrastructure/repositories/TopicProgressRepository'
import { StudentAnswerRepository } from '@/infrastructure/repositories/StudentAnswerRepository'
import { recommendDifficulty, getMasteryLevel } from '@/domain/engines/adaptiveEngine'
import { calcAccuracy } from '@/domain/rules/mathValidator'
import type { TopicProgress } from '@/infrastructure/database/schema'
import type { Difficulty } from '@/domain/engines/adaptiveEngine'

export interface TopicSummary {
  topicId: string
  masteryScore: number
  totalAnswered: number
  correctAnswered: number
  accuracy: number
  recommendedDifficulty: Difficulty
  masteryLevel: ReturnType<typeof getMasteryLevel>
}

export const useProgressStore = defineStore('progress', () => {
  const topicSummaries = ref<Record<string, TopicSummary>>({})
  const totalAnswered = ref(0)
  const totalCorrect = ref(0)

  async function refresh(studentId: string) {
    const topicIds = ['tables', 'multiplication', 'division', 'money', 'measures']
    const summaries: Record<string, TopicSummary> = {}
    let allTotal = 0
    let allCorrect = 0

    for (const topicId of topicIds) {
      const { total, correct } = await StudentAnswerRepository.countByTopic(topicId)
      const accuracy = calcAccuracy(Array(total).fill(false).map((_, i) => i < correct))
      const existing = await TopicProgressRepository.getByStudentAndTopic(studentId, topicId)
      const current: Difficulty = (existing?.masteryScore ?? 0) >= 80 ? 3
        : (existing?.masteryScore ?? 0) >= 60 ? 2 : 1

      summaries[topicId] = {
        topicId,
        masteryScore: existing?.masteryScore ?? 0,
        totalAnswered: total,
        correctAnswered: correct,
        accuracy,
        recommendedDifficulty: recommendDifficulty(accuracy, current, total),
        masteryLevel: getMasteryLevel(accuracy),
      }

      allTotal += total
      allCorrect += correct
    }

    topicSummaries.value = summaries
    totalAnswered.value = allTotal
    totalCorrect.value = allCorrect
  }

  /** Recalcula y persiste el progreso de un tema tras responder un ejercicio. */
  async function updateAfterAnswer(studentId: string, topicId: string) {
    const { total, correct } = await StudentAnswerRepository.countByTopic(topicId)
    const accuracy = calcAccuracy(Array(total).fill(false).map((_, i) => i < correct))

    const existing = await TopicProgressRepository.getByStudentAndTopic(studentId, topicId)
    const progress: TopicProgress = {
      id: existing?.id ?? crypto.randomUUID(),
      studentId,
      topicId,
      masteryScore: accuracy,
      totalAnswered: total,
      correctAnswered: correct,
      updatedAt: Date.now(),
    }
    await TopicProgressRepository.upsert(progress)

    // Actualizar en memoria
    const current: Difficulty = accuracy >= 80 ? 3 : accuracy >= 60 ? 2 : 1
    topicSummaries.value[topicId] = {
      topicId,
      masteryScore: accuracy,
      totalAnswered: total,
      correctAnswered: correct,
      accuracy,
      recommendedDifficulty: recommendDifficulty(accuracy, current, total),
      masteryLevel: getMasteryLevel(accuracy),
    }
  }

  /** Obtiene los N ejercicios fallados recientemente en un tema para repaso. */
  async function getRecentErrors(topicId: string, limit = 5): Promise<string[]> {
    const answers = await db.studentAnswers
      .where('topicId').equals(topicId)
      .filter((a) => !a.isCorrect)
      .reverse()
      .limit(limit)
      .toArray()
    return [...new Set(answers.map((a) => a.exerciseId))]
  }

  return {
    topicSummaries, totalAnswered, totalCorrect,
    refresh, updateAfterAnswer, getRecentErrors,
  }
})
