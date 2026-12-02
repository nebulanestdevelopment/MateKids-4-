import { db } from '../database/dexie'
import type { TopicProgress } from '../database/schema'

export const TopicProgressRepository = {
  async getByStudent(studentId: string): Promise<TopicProgress[]> {
    return db.topicProgress.where('studentId').equals(studentId).toArray()
  },

  async getByStudentAndTopic(studentId: string, topicId: string): Promise<TopicProgress | undefined> {
    return db.topicProgress
      .where('[studentId+topicId]')
      .equals([studentId, topicId])
      .first()
  },

  async upsert(progress: TopicProgress): Promise<void> {
    await db.topicProgress.put(progress)
  },
}
