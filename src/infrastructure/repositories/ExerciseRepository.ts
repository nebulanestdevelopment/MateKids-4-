import { db } from '../database/dexie'
import type { Exercise } from '../database/schema'

export const ExerciseRepository = {
  async getByTopic(topicId: string): Promise<Exercise[]> {
    return db.exercises.where('topicId').equals(topicId).toArray()
  },

  async getByLesson(lessonId: string): Promise<Exercise[]> {
    return db.exercises.where('lessonId').equals(lessonId).toArray()
  },

  async getByDifficulty(topicId: string, difficulty: number): Promise<Exercise[]> {
    return db.exercises
      .where('[topicId+difficulty]')
      .equals([topicId, difficulty])
      .toArray()
  },

  async getById(id: string): Promise<Exercise | undefined> {
    return db.exercises.get(id)
  },

  async bulkSeed(exercises: Exercise[]): Promise<void> {
    const count = await db.exercises.count()
    if (count === 0) await db.exercises.bulkAdd(exercises)
  },
}
