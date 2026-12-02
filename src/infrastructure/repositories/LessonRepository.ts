import { db } from '../database/dexie'
import type { Lesson } from '../database/schema'

export const LessonRepository = {
  async getByTopic(topicId: string): Promise<Lesson[]> {
    return db.lessons.where('topicId').equals(topicId).sortBy('order')
  },

  async getById(id: string): Promise<Lesson | undefined> {
    return db.lessons.get(id)
  },

  async bulkSeed(lessons: Lesson[]): Promise<void> {
    const count = await db.lessons.count()
    if (count === 0) await db.lessons.bulkAdd(lessons)
  },
}
