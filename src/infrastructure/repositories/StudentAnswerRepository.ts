import { db } from '../database/dexie'
import type { StudentAnswer } from '../database/schema'

export const StudentAnswerRepository = {
  async save(answer: StudentAnswer): Promise<void> {
    await db.studentAnswers.add(answer)
  },

  async getBySession(sessionId: string): Promise<StudentAnswer[]> {
    return db.studentAnswers.where('sessionId').equals(sessionId).toArray()
  },

  async getByTopic(topicId: string): Promise<StudentAnswer[]> {
    return db.studentAnswers.where('topicId').equals(topicId).toArray()
  },

  async getAll(): Promise<StudentAnswer[]> {
    return db.studentAnswers.toArray()
  },

  async countByTopic(topicId: string): Promise<{ total: number; correct: number }> {
    const answers = await db.studentAnswers.where('topicId').equals(topicId).toArray()
    return {
      total: answers.length,
      correct: answers.filter((a) => a.isCorrect).length,
    }
  },
}
