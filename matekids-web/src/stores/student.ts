import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { db } from '@/infrastructure/database/dexie'
import { seedTopics } from '@/infrastructure/database/seed'
import type { Student } from '@/infrastructure/database/schema'

export const useStudentStore = defineStore('student', () => {
  const student = ref<Student | null>(null)
  const initialized = ref(false)

  const hasProfile = computed(() => student.value !== null)
  const name = computed(() => student.value?.name ?? '')

  async function init() {
    if (initialized.value) return
    initialized.value = true
    const students = await db.students.toArray()
    if (students.length > 0) {
      student.value = students[0] ?? null
    }
    await seedTopics()
  }

  async function createProfile(name: string, avatar: string) {
    const newStudent: Student = {
      id: crypto.randomUUID(),
      name: name.trim(),
      grade: 4,
      avatar,
      createdAt: Date.now(),
    }
    await db.students.add(newStudent)
    student.value = newStudent
  }

  async function updateName(newName: string) {
    if (!student.value) return
    await db.students.update(student.value.id, { name: newName.trim() })
    student.value = { ...student.value, name: newName.trim() }
  }

  return { student, hasProfile, name, init, createProfile, updateName }
})
