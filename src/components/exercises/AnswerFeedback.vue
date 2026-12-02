<template>
  <Transition name="pop">
    <div
      v-if="answer"
      class="rounded-2xl p-4 border-2"
      :class="answer.isCorrect
        ? 'bg-success/10 border-success/30'
        : 'bg-error/10 border-error/30'"
      role="alert"
      :aria-live="'assertive'"
    >
      <div class="flex items-start gap-3">
        <!-- Ícono -->
        <div
          class="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-sm"
          :class="answer.isCorrect ? 'bg-success' : 'bg-error'"
          aria-hidden="true"
        >
          {{ answer.isCorrect ? '✓' : '✗' }}
        </div>

        <div class="flex-1 min-w-0">
          <!-- Título -->
          <p class="font-extrabold text-sm" :class="answer.isCorrect ? 'text-success' : 'text-error'">
            {{ answer.isCorrect ? '¡Muy bien!' : 'Casi, sigue intentando' }}
          </p>

          <!-- Respuesta correcta (si falló) -->
          <p v-if="!answer.isCorrect" class="text-sm text-text-primary font-semibold mt-1">
            La respuesta correcta es:
            <span class="font-extrabold text-success">{{ answer.exercise.correctAnswer }}</span>
          </p>

          <!-- Explicación -->
          <p v-if="answer.exercise.explanation" class="text-sm text-text-secondary font-semibold mt-1 leading-relaxed">
            {{ answer.exercise.explanation }}
          </p>
        </div>
      </div>

      <!-- Botón siguiente -->
      <button
        class="mt-4 w-full py-3 rounded-xl font-extrabold text-sm text-white transition-all active:scale-95 min-h-[48px]"
        :class="answer.isCorrect ? 'bg-success hover:bg-success/90' : 'bg-brand hover:bg-brand/90'"
        @click="$emit('next')"
      >
        {{ isLast ? 'Ver resultados →' : 'Siguiente →' }}
      </button>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import type { AnsweredQuestion } from '@/stores/exerciseSession'

defineProps<{
  answer: AnsweredQuestion | null
  isLast: boolean
}>()

defineEmits<{ next: [] }>()
</script>

<style scoped>
.pop-enter-active { animation: pop-in 0.2s ease; }
@keyframes pop-in {
  from { opacity: 0; transform: scale(0.95) translateY(8px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
</style>
