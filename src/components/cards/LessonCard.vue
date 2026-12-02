<template>
  <button
    class="w-full flex items-center gap-4 p-4 bg-surface rounded-2xl border border-border-soft
           shadow-sm hover:shadow-md hover:border-brand/30 transition-all active:scale-[.98] text-left
           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand min-h-[72px]"
    @click="$emit('click')"
  >
    <!-- Número de lección -->
    <div class="w-9 h-9 rounded-xl bg-background border border-border-soft flex items-center justify-center
                font-extrabold text-sm text-text-secondary shrink-0">
      {{ index }}
    </div>

    <div class="flex-1 min-w-0">
      <div class="font-extrabold text-text-primary text-sm leading-tight truncate">{{ lesson.title }}</div>
      <div class="flex items-center gap-1 mt-1">
        <span
          v-for="n in 3"
          :key="n"
          class="w-2 h-2 rounded-full"
          :class="n <= lesson.difficulty ? 'bg-brand' : 'bg-border-soft'"
          :aria-hidden="true"
        />
        <span class="text-xs text-text-secondary ml-1 font-semibold">{{ difficultyLabel }}</span>
      </div>
    </div>

    <ChevronRight class="w-5 h-5 text-text-secondary/40 shrink-0" />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ChevronRight } from 'lucide-vue-next'
import type { Lesson } from '@/infrastructure/database/schema'

const props = defineProps<{ lesson: Lesson; index: number }>()
defineEmits<{ click: [] }>()

const difficultyLabel = computed(() => ['', 'Básico', 'Intermedio', 'Avanzado'][props.lesson.difficulty] ?? '')
</script>
