import { defineStore } from 'pinia'
import { ref } from 'vue'
import { db } from '@/infrastructure/database/dexie'
import type { Topic } from '@/infrastructure/database/schema'

export const useTopicsStore = defineStore('topics', () => {
  const topics = ref<Topic[]>([])

  async function loadTopics() {
    topics.value = await db.topics.orderBy('order').toArray()
  }

  return { topics, loadTopics }
})
