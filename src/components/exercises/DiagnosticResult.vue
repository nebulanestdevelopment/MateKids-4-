<template>
  <div class="flex flex-col gap-6 py-4">
    <div class="text-center">
      <MateBot size="xl" :message="overallMessage" />
      <h1 class="text-2xl font-extrabold text-space mt-4">¡Diagnóstico completado!</h1>
      <p class="text-sm text-text-secondary font-semibold mt-1">
        Resultado general: <span class="font-extrabold" :class="scoreColor">{{ overallAccuracy }}%</span>
      </p>
    </div>

    <!-- Resultados por tema -->
    <div class="bg-surface rounded-2xl border border-border-soft p-5 shadow-sm space-y-4">
      <h2 class="text-sm font-extrabold text-text-secondary uppercase tracking-wide">Resultados por tema</h2>
      <div
        v-for="result in topicResults"
        :key="result.topicId"
        class="flex items-center gap-3"
      >
        <div class="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0 text-xs font-bold"
             :class="result.color">
          {{ result.accuracy }}%
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex justify-between items-center mb-1">
            <span class="text-sm font-bold text-text-primary">{{ result.label }}</span>
            <span class="text-xs font-bold" :class="result.masteryColor">{{ result.masteryLabel }}</span>
          </div>
          <div class="h-2 bg-background rounded-full overflow-hidden border border-border-soft">
            <div
              class="h-full rounded-full transition-all duration-700"
              :class="result.barColor"
              :style="{ width: result.accuracy + '%' }"
            />
          </div>
        </div>
      </div>
    </div>

    <button
      class="w-full py-4 rounded-xl bg-brand text-white font-extrabold text-base
             transition-all active:scale-95 hover:bg-brand/90 min-h-[48px]"
      @click="$emit('done')"
    >
      Ir al dashboard →
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MateBot from '@/components/robot/MateBot.vue'
import { calcAccuracy } from '@/domain/rules/mathValidator'
import { getMasteryLevel, MASTERY_LABELS } from '@/domain/engines/adaptiveEngine'
import type { AnsweredQuestion } from '@/stores/exerciseSession'

const props = defineProps<{ answered: AnsweredQuestion[] }>()
defineEmits<{ done: [] }>()

const TOPIC_META: Record<string, { label: string; color: string; barColor: string }> = {
  tables:         { label: 'Tablas de multiplicar', color: 'bg-brand',    barColor: 'bg-brand' },
  multiplication: { label: 'Multiplicaciones',      color: 'bg-turquoise', barColor: 'bg-turquoise' },
  division:       { label: 'Divisiones',            color: 'bg-violet',   barColor: 'bg-violet' },
  money:          { label: 'Dinero',                color: 'bg-solar',    barColor: 'bg-solar' },
  measures:       { label: 'Medidas',               color: 'bg-coral',    barColor: 'bg-coral' },
}

const topicResults = computed(() =>
  Object.entries(TOPIC_META).map(([topicId, meta]) => {
    const topicAnswers = props.answered.filter((a) => a.exercise.topicId === topicId)
    const accuracy = calcAccuracy(topicAnswers.map((a) => a.isCorrect))
    const level = getMasteryLevel(accuracy)
    return {
      topicId,
      accuracy,
      masteryLabel: MASTERY_LABELS[level],
      masteryColor: accuracy >= 80 ? 'text-success' : accuracy >= 60 ? 'text-solar' : 'text-error',
      ...meta,
    }
  })
)

const overallAccuracy = computed(() =>
  calcAccuracy(props.answered.map((a) => a.isCorrect))
)

const scoreColor = computed(() => {
  if (overallAccuracy.value >= 80) return 'text-success'
  if (overallAccuracy.value >= 60) return 'text-turquoise'
  return 'text-coral'
})

const overallMessage = computed(() => {
  if (overallAccuracy.value >= 80) return '¡Excelente base! ¡Sigue avanzando!'
  if (overallAccuracy.value >= 60) return '¡Buena base! Hay temas para reforzar.'
  return '¡Tranquilo, para eso estamos aquí!'
})
</script>
