<template>
  <div class="p-4 md:p-6 max-w-4xl mx-auto">
    <!-- Saludo -->
    <section class="flex items-center gap-4 mb-6">
      <MateBot size="md" />
      <div>
        <h1 class="text-2xl font-extrabold text-space leading-tight">
          ¡Hola, {{ studentStore.name }}!
        </h1>
        <p class="text-text-secondary font-semibold text-sm mt-0.5">{{ greeting }}</p>
      </div>
    </section>

    <!-- Progreso semanal (placeholder) -->
    <section class="bg-surface rounded-2xl border border-border-soft p-4 mb-6 shadow-sm">
      <h2 class="text-sm font-bold text-text-secondary uppercase tracking-wide mb-3">Esta semana</h2>
      <div class="flex items-center gap-4">
        <div class="text-center">
          <div class="text-3xl font-extrabold text-brand">0</div>
          <div class="text-xs text-text-secondary font-semibold mt-0.5">Ejercicios</div>
        </div>
        <div class="flex-1 h-3 bg-background rounded-full overflow-hidden">
          <div class="h-full bg-turquoise rounded-full transition-all" style="width:0%" />
        </div>
        <div class="text-sm font-bold text-text-secondary">0%</div>
      </div>
    </section>

    <!-- 5 módulos -->
    <section>
      <h2 class="text-sm font-bold text-text-secondary uppercase tracking-wide mb-3">Módulos</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <TopicCard v-for="topic in topics" :key="topic.id" :topic="topic" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useStudentStore } from '@/stores/student'
import { useTopicsStore } from '@/stores/topics'
import MateBot from '@/components/robot/MateBot.vue'
import TopicCard from '@/components/cards/TopicCard.vue'

const studentStore = useStudentStore()
const topicsStore = useTopicsStore()

onMounted(() => topicsStore.loadTopics())

const topics = computed(() => topicsStore.topics)

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 12) return '¡Buenos días! ¿Listo para aprender? 🌅'
  if (h < 18) return '¡Buenas tardes! Es hora de practicar 🌞'
  return '¡Buenas noches! Un poquito más y terminas 🌙'
})
</script>
