import { db } from '../database/dexie'
import type { Student } from '../database/schema'

export const StudentRepository = {
  async getFirst(): Promise<Student | null> {
    const all = await db.students.toArray()
    return all[0] ?? null
  },

  async create(student: Student): Promise<void> {
    await db.students.add(student)
  },

  async update(id: string, changes: Partial<Student>): Promise<void> {
    await db.students.update(id, changes)
  },

  async getAll(): Promise<Student[]> {
    return db.students.toArray()
  },
}
