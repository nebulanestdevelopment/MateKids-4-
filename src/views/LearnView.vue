<template>
  <div class="p-4 md:p-6 max-w-4xl mx-auto">
    <!-- Sin tema seleccionado → lista de módulos -->
    <template v-if="!activeTopic">
      <h1 class="text-2xl font-extrabold text-space mb-1">Aprender</h1>
      <p class="text-sm text-text-secondary font-semibold mb-5">Elige un módulo para comenzar</p>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <TopicCard v-for="topic in topicsStore.topics" :key="topic.id" :topic="topic" @click.prevent="selectTopic(topic.id)" />
      </div>
    </template>

    <!-- Con tema → lista de lecciones -->
    <template v-else>
      <button
        class="flex items-center gap-2 text-sm font-bold text-brand mb-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
        @click="activeTopic = null"
      >
        <ChevronLeft class="w-4 h-4" /> Volver a módulos
      </button>

      <div class="flex items-center gap-3 mb-5">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
             :class="topicColor(activeTopic)">
          <LucideIcon :name="currentTopic?.icon ?? 'book'" class="w-5 h-5" />
        </div>
        <div>
          <h1 class="text-xl font-extrabold text-space leading-tight">{{ currentTopic?.title }}</h1>
          <p class="text-xs text-text-secondary font-semibold">{{ lessons.length }} lecciones</p>
        </div>
      </div>

      <div v-if="lessons.length === 0" class="text-text-secondary text-sm py-8 text-center">
        Cargando lecciones…
      </div>

      <div v-else class="flex flex-col gap-3">
        <LessonCard
          v-for="(lesson, idx) in lessons"
          :key="lesson.id"
          :lesson="lesson"
          :index="idx + 1"
          @click="goToLesson(lesson.id)"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ChevronLeft } from 'lucide-vue-next'
import { useTopicsStore } from '@/stores/topics'
import { useLessonsStore } from '@/stores/lessons'
import TopicCard from '@/components/cards/TopicCard.vue'
import LessonCard from '@/components/cards/LessonCard.vue'
import LucideIcon from '@/components/ui/LucideIcon.vue'

const route = useRoute()
const router = useRouter()
const topicsStore = useTopicsStore()
const lessonsStore = useLessonsStore()

const activeTopic = ref<string | null>((route.query.topic as string) ?? null)

const currentTopic = computed(() =>
  topicsStore.topics.find((t) => t.id === activeTopic.value)
)

const lessons = computed(() =>
  activeTopic.value ? (lessonsStore.lessonsByTopic[activeTopic.value] ?? []) : []
)

const topicColors: Record<string, string> = {
  tables: 'bg-brand',
  multiplication: 'bg-turquoise',
  division: 'bg-violet',
  money: 'bg-solar',
  measures: 'bg-coral',
}

function topicColor(id: string | null) {
  return id ? (topicColors[id] ?? 'bg-brand') : 'bg-brand'
}

async function selectTopic(id: string) {
  activeTopic.value = id
  router.replace({ query: { topic: id } })
}

function goToLesson(lessonId: string) {
  router.push({ name: 'lesson', params: { id: lessonId } })
}

onMounted(() => topicsStore.loadTopics())

watch(activeTopic, async (id) => {
  if (id && !lessonsStore.lessonsByTopic[id]) {
    await lessonsStore.loadForTopic(id)
  }
}, { immediate: true })
</script>
