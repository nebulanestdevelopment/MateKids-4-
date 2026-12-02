<template>
  <div class="p-4 md:p-6 max-w-4xl mx-auto space-y-5">
    <h1 class="text-2xl font-extrabold text-space">Mi progreso</h1>

    <!-- Resumen general -->
    <div class="grid grid-cols-3 gap-3">
      <div class="bg-surface rounded-2xl border border-border-soft p-4 text-center shadow-sm">
        <div class="text-3xl font-extrabold text-brand">{{ progressStore.totalAnswered }}</div>
        <div class="text-xs text-text-secondary font-semibold mt-1">Ejercicios</div>
      </div>
      <div class="bg-surface rounded-2xl border border-border-soft p-4 text-center shadow-sm">
        <div class="text-3xl font-extrabold text-success">{{ progressStore.totalCorrect }}</div>
        <div class="text-xs text-text-secondary font-semibold mt-1">Correctos</div>
      </div>
      <div class="bg-surface rounded-2xl border border-border-soft p-4 text-center shadow-sm">
        <div class="text-3xl font-extrabold" :class="overallColor">{{ overallAccuracy }}%</div>
        <div class="text-xs text-text-secondary font-semibold mt-1">Precisión</div>
      </div>
    </div>

    <!-- Dominio por tema -->
    <div class="bg-surface rounded-2xl border border-border-soft p-5 shadow-sm space-y-5">
      <h2 class="text-sm font-extrabold text-text-secondary uppercase tracking-wide">Dominio por tema</h2>

      <div v-if="progressStore.totalAnswered === 0" class="text-center py-6 space-y-3">
        <MateBot size="md" message="¡Haz el diagnóstico para comenzar!" />
        <p class="text-sm text-text-secondary font-semibold">Todavía no tienes ejercicios respondidos.</p>
        <RouterLink
          to="/diagnostic"
          class="inline-block py-3 px-6 rounded-xl bg-brand text-white font-extrabold text-sm
                 transition-all active:scale-95 hover:bg-brand/90 min-h-[48px]"
        >
          Ir al diagnóstico
        </RouterLink>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="topic in topicRows"
          :key="topic.topicId"
          class="space-y-1"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full shrink-0" :class="topic.dotColor" />
              <span class="text-sm font-bold text-text-primary">{{ topic.label }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold" :class="topic.masteryColor">
                {{ topic.masteryLabel }}
              </span>
              <span class="text-sm font-extrabold text-text-primary">{{ topic.accuracy }}%</span>
            </div>
          </div>
          <!-- Barra de progreso -->
          <div class="h-3 bg-background rounded-full overflow-hidden border border-border-soft">
            <div
              class="h-full rounded-full transition-all duration-700"
              :class="topic.barColor"
              :style="{ width: topic.accuracy + '%' }"
            />
          </div>
          <div class="flex justify-between text-xs text-text-secondary font-semibold">
            <span>{{ topic.correctAnswered }} / {{ topic.totalAnswered }} correctas</span>
            <span>Nivel {{ topic.recommendedDifficulty }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Semana actual -->
    <div class="bg-surface rounded-2xl border border-border-soft p-5 shadow-sm">
      <h2 class="text-sm font-extrabold text-text-secondary uppercase tracking-wide mb-4">Últimos 7 días</h2>
      <div class="flex items-end justify-between gap-1 h-20">
        <div
          v-for="day in weekDays"
          :key="day.label"
          class="flex-1 flex flex-col items-center gap-1"
        >
          <div
            class="w-full rounded-t-md bg-turquoise/20 transition-all duration-500 relative"
            :style="{ height: (day.count > 0 ? Math.max(day.count / maxDayCount * 100, 15) : 4) + '%' }"
          >
            <div
              class="absolute inset-0 rounded-t-md bg-turquoise"
              :style="{ opacity: day.count > 0 ? 1 : 0 }"
            />
          </div>
          <span class="text-[10px] font-bold text-text-secondary">{{ day.label }}</span>
        </div>
      </div>
    </div>

    <!-- Acciones rápidas -->
    <div class="grid grid-cols-2 gap-3">
      <RouterLink
        to="/diagnostic"
        class="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-border-soft
               font-bold text-sm text-text-secondary hover:border-brand/40 hover:text-brand
               transition-all active:scale-[.98] min-h-[48px]"
      >
        📋 Diagnóstico
      </RouterLink>
      <RouterLink
        to="/learn"
        class="flex items-center justify-center gap-2 py-3 rounded-xl bg-brand text-white
               font-extrabold text-sm transition-all active:scale-[.98] hover:bg-brand/90 min-h-[48px]"
      >
        📚 Practicar
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useProgressStore } from '@/stores/progress'
import { useStudentStore } from '@/stores/student'
import { db } from '@/infrastructure/database/dexie'
import { MASTERY_LABELS, MASTERY_COLORS } from '@/domain/engines/adaptiveEngine'
import MateBot from '@/components/robot/MateBot.vue'

const progressStore = useProgressStore()
const studentStore = useStudentStore()

const weekDays = ref<{ label: string; count: number }[]>([])

onMounted(async () => {
  if (studentStore.student) {
    await progressStore.refresh(studentStore.student.id)
  }
  await loadWeekDays()
})

async function loadWeekDays() {
  const days = []
  const labels = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
  for (let i = 6; i >= 0; i--) {
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    start.setDate(start.getDate() - i)
    const end = new Date(start)
    end.setDate(end.getDate() + 1)
    const count = await db.studentAnswers
      .where('answeredAt').between(start.getTime(), end.getTime())
      .count()
    days.push({ label: labels[start.getDay()]!, count })
  }
  weekDays.value = days
}

const maxDayCount = computed(() => Math.max(...weekDays.value.map((d) => d.count), 1))

const TOPIC_META: Record<string, { label: string; dotColor: string; barColor: string }> = {
  tables:         { label: 'Tablas de multiplicar', dotColor: 'bg-brand',    barColor: 'bg-brand' },
  multiplication: { label: 'Multiplicaciones',      dotColor: 'bg-turquoise', barColor: 'bg-turquoise' },
  division:       { label: 'Divisiones',            dotColor: 'bg-violet',   barColor: 'bg-violet' },
  money:          { label: 'Dinero',                dotColor: 'bg-solar',    barColor: 'bg-solar' },
  measures:       { label: 'Medidas',               dotColor: 'bg-coral',    barColor: 'bg-coral' },
}

const topicRows = computed(() =>
  Object.entries(TOPIC_META).map(([topicId, meta]) => {
    const s = progressStore.topicSummaries[topicId]
    const masteryLevel = s?.masteryLevel ?? 'needs_review'
    return {
      topicId,
      ...meta,
      accuracy: s?.accuracy ?? 0,
      correctAnswered: s?.correctAnswered ?? 0,
      totalAnswered: s?.totalAnswered ?? 0,
      recommendedDifficulty: s?.recommendedDifficulty ?? 1,
      masteryLabel: MASTERY_LABELS[masteryLevel],
      masteryColor: MASTERY_COLORS[masteryLevel],
    }
  })
)

const overallAccuracy = computed(() => {
  const total = progressStore.totalAnswered
  if (!total) return 0
  return Math.round((progressStore.totalCorrect / total) * 100)
})

const overallColor = computed(() => {
  if (overallAccuracy.value >= 80) return 'text-success'
  if (overallAccuracy.value >= 60) return 'text-turquoise'
  return 'text-coral'
})
</script>
