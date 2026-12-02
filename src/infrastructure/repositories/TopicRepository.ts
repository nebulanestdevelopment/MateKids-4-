import { db } from '../database/dexie'
import type { Topic } from '../database/schema'

export const TopicRepository = {
  async getAll(): Promise<Topic[]> {
    return db.topics.orderBy('order').toArray()
  },

  async getById(id: string): Promise<Topic | undefined> {
    return db.topics.get(id)
  },

  async bulkSeed(topics: Topic[]): Promise<void> {
    const count = await db.topics.count()
    if (count === 0) await db.topics.bulkAdd(topics)
  },
}
