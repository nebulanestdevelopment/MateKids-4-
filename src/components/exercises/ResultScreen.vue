<template>
  <div class="flex flex-col items-center gap-6 py-6 text-center">
    <!-- MateBot celebrando o animando -->
    <MateBot size="xl" :message="message" />

    <!-- Puntaje -->
    <div class="bg-surface rounded-2xl border border-border-soft p-6 w-full shadow-sm">
      <div class="text-5xl font-extrabold" :class="scoreColor">{{ accuracy }}%</div>
      <div class="text-sm font-bold text-text-secondary mt-1">de aciertos</div>

      <div class="flex justify-center gap-6 mt-5 text-sm font-semibold">
        <div class="flex flex-col items-center gap-1">
          <span class="text-2xl font-extrabold text-success">{{ correct }}</span>
          <span class="text-text-secondary">Correctas</span>
        </div>
        <div class="w-px bg-border-soft" />
        <div class="flex flex-col items-center gap-1">
          <span class="text-2xl font-extrabold text-error">{{ wrong }}</span>
          <span class="text-text-secondary">Incorrectas</span>
        </div>
        <div class="w-px bg-border-soft" />
        <div class="flex flex-col items-center gap-1">
          <span class="text-2xl font-extrabold text-brand">{{ answered.length }}</span>
          <span class="text-text-secondary">Total</span>
        </div>
      </div>
    </div>

    <!-- Revisión de respuestas -->
    <div v-if="answered.length" class="w-full space-y-2">
      <h2 class="text-sm font-extrabold text-text-secondary uppercase tracking-wide text-left">Revisión</h2>
      <div
        v-for="(item, i) in answered"
        :key="i"
        class="flex items-start gap-3 p-3 rounded-xl border"
        :class="item.isCorrect ? 'border-success/30 bg-success/5' : 'border-error/30 bg-error/5'"
      >
        <span
          class="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5"
          :class="item.isCorrect ? 'bg-success' : 'bg-error'"
          aria-hidden="true"
        >{{ item.isCorrect ? '✓' : '✗' }}</span>
        <div class="flex-1 min-w-0 text-left">
          <p class="text-sm font-semibold text-text-primary leading-snug">{{ item.exercise.question }}</p>
          <p v-if="!item.isCorrect" class="text-xs font-bold text-success mt-0.5">
            Correcto: {{ item.exercise.correctAnswer }}
          </p>
        </div>
      </div>
    </div>

    <!-- Acciones -->
    <button
      class="w-full py-4 rounded-xl bg-brand text-white font-extrabold text-base
             transition-all active:scale-95 hover:bg-brand/90 min-h-[48px]"
      @click="$emit('restart')"
    >
      ← Volver
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MateBot from '@/components/robot/MateBot.vue'
import { calcAccuracy } from '@/domain/rules/mathValidator'
import type { AnsweredQuestion } from '@/stores/exerciseSession'

const props = defineProps<{ answered: AnsweredQuestion[] }>()
defineEmits<{ restart: [] }>()

const correct = computed(() => props.answered.filter((a) => a.isCorrect).length)
const wrong = computed(() => props.answered.filter((a) => !a.isCorrect).length)
const accuracy = computed(() => calcAccuracy(props.answered.map((a) => a.isCorrect)))

const scoreColor = computed(() => {
  if (accuracy.value >= 90) return 'text-success'
  if (accuracy.value >= 60) return 'text-turquoise'
  return 'text-coral'
})

const message = computed(() => {
  if (accuracy.value >= 90) return '¡Increíble! ¡Lo hiciste genial!'
  if (accuracy.value >= 60) return '¡Buen trabajo! Sigue practicando.'
  return '¡No te rindas! Repasa y vuelve a intentarlo.'
})
</script>
