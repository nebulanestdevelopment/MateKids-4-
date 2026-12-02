import { defineStore } from 'pinia'
import { ref } from 'vue'
import { LessonRepository } from '@/infrastructure/repositories/LessonRepository'
import type { Lesson } from '@/infrastructure/database/schema'

export const useLessonsStore = defineStore('lessons', () => {
  const lessonsByTopic = ref<Record<string, Lesson[]>>({})

  async function loadForTopic(topicId: string) {
    lessonsByTopic.value[topicId] = await LessonRepository.getByTopic(topicId)
  }

  return { lessonsByTopic, loadForTopic }
})
