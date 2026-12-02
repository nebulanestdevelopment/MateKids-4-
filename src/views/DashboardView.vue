<template>
  <div class="p-4 md:p-6 max-w-4xl mx-auto">
    <!-- Saludo -->
    <section class="flex items-center gap-4 mb-6">
      <MateBot size="md" :message="robotMessage" />
      <div>
        <h1 class="text-2xl font-extrabold text-space leading-tight">
          ¡Hola, {{ studentStore.name }}!
        </h1>
        <p class="text-text-secondary font-semibold text-sm mt-0.5">{{ greeting }}</p>
      </div>
    </section>

    <!-- Banner de diagnóstico si no se ha hecho -->
    <section
      v-if="!hasDiagnostic"
      class="bg-brand rounded-2xl p-4 mb-6 flex items-center gap-4 shadow-sm"
    >
      <div class="flex-1">
        <p class="text-white font-extrabold text-sm leading-snug">
          Haz el diagnóstico inicial para empezar con el nivel correcto
        </p>
      </div>
      <RouterLink
        to="/diagnostic"
        class="shrink-0 py-2 px-4 rounded-xl bg-white text-brand font-extrabold text-sm
               transition-all active:scale-95 hover:bg-white/90 min-h-[40px] flex items-center"
      >
        Comenzar
      </RouterLink>
    </section>

    <!-- Progreso semanal -->
    <section class="bg-surface rounded-2xl border border-border-soft p-4 mb-6 shadow-sm">
      <h2 class="text-sm font-bold text-text-secondary uppercase tracking-wide mb-3">Esta semana</h2>
      <div class="flex items-center gap-4">
        <div class="text-center">
          <div class="text-3xl font-extrabold text-brand">{{ weeklyCount }}</div>
          <div class="text-xs text-text-secondary font-semibold mt-0.5">Ejercicios</div>
        </div>
        <div class="flex-1 h-3 bg-background rounded-full overflow-hidden border border-border-soft">
          <div
            class="h-full bg-turquoise rounded-full transition-all"
            :style="{ width: weeklyAccuracy + '%' }"
          />
        </div>
        <div class="text-sm font-bold text-text-secondary">{{ weeklyAccuracy }}%</div>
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
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useStudentStore } from '@/stores/student'
import { useTopicsStore } from '@/stores/topics'
import { db } from '@/infrastructure/database/dexie'
import MateBot from '@/components/robot/MateBot.vue'
import TopicCard from '@/components/cards/TopicCard.vue'

const studentStore = useStudentStore()
const topicsStore = useTopicsStore()

const hasDiagnostic = ref(false)
const weeklyCount = ref(0)
const weeklyAccuracy = ref(0)

onMounted(async () => {
  await topicsStore.loadTopics()

  if (!studentStore.student) return

  // Verificar si tiene diagnóstico
  const diagSessions = await db.studySessions
    .where('studentId').equals(studentStore.student.id)
    .filter((s) => s.sessionType === 'DIAGNOSTIC')
    .count()
  hasDiagnostic.value = diagSessions > 0

  // Progreso semanal
  const weekStart = Date.now() - 7 * 24 * 60 * 60 * 1000
  const weekAnswers = await db.studentAnswers
    .where('answeredAt').above(weekStart)
    .toArray()
  weeklyCount.value = weekAnswers.length
  if (weekAnswers.length > 0) {
    const correct = weekAnswers.filter((a) => a.isCorrect).length
    weeklyAccuracy.value = Math.round((correct / weekAnswers.length) * 100)
  }
})

const topics = computed(() => topicsStore.topics)

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 12) return '¡Buenos días! ¿Listo para aprender? 🌅'
  if (h < 18) return '¡Buenas tardes! Es hora de practicar 🌞'
  return '¡Buenas noches! Un poquito más y terminas 🌙'
})

const robotMessage = computed(() => {
  if (!hasDiagnostic.value) return '¡Hagamos el diagnóstico!'
  if (weeklyCount.value === 0) return '¡Empieza a practicar hoy!'
  return weeklyAccuracy.value >= 80
    ? '¡Estás haciendo un trabajo increíble!'
    : '¡Sigue practicando, vas muy bien!'
})
</script>
