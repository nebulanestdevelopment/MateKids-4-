<template>
  <div class="p-4 md:p-6 max-w-2xl mx-auto">
    <!-- Botón volver -->
    <button
      class="flex items-center gap-2 text-sm font-bold text-brand mb-5 hover:underline
             focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
      @click="router.back()"
    >
      <ChevronLeft class="w-4 h-4" /> Volver
    </button>

    <div v-if="!lesson" class="text-center py-16 text-text-secondary">Cargando…</div>

    <template v-else>
      <!-- Encabezado -->
      <div class="mb-6">
        <div class="flex items-center gap-2 mb-2">
          <span class="text-xs font-bold uppercase tracking-wide text-text-secondary">
            {{ topicTitle }}
          </span>
          <span class="text-xs text-text-secondary/50">·</span>
          <span class="flex items-center gap-1">
            <span
              v-for="n in 3"
              :key="n"
              class="w-2 h-2 rounded-full"
              :class="n <= lesson.difficulty ? 'bg-brand' : 'bg-border-soft'"
            />
          </span>
        </div>
        <h1 class="text-2xl font-extrabold text-space">{{ lesson.title }}</h1>
      </div>

      <!-- MateBot + mensaje -->
      <div class="flex items-end gap-4 mb-6">
        <MateBot size="md" message="¡Presta atención a la explicación!" />
      </div>

      <!-- Explicación -->
      <section class="bg-surface rounded-2xl border border-border-soft p-5 mb-5 shadow-sm">
        <h2 class="text-sm font-extrabold text-brand uppercase tracking-wide mb-3">Explicación</h2>
        <div class="text-sm text-text-primary font-semibold leading-relaxed whitespace-pre-line">
          {{ lesson.explanation }}
        </div>
      </section>

      <!-- Acciones -->
      <div class="flex flex-col gap-3">
        <RouterLink
          v-if="exercises.length"
          :to="{ name: 'exercise', query: { lessonId: lesson.id } }"
          class="w-full py-4 rounded-xl bg-brand text-white font-extrabold text-base text-center
                 transition-all active:scale-95 hover:bg-brand/90 min-h-[48px] block"
        >
          Practicar ejercicios ({{ exercises.length }}) →
        </RouterLink>

        <button
          class="w-full py-3 rounded-xl border-2 border-border-soft font-bold text-sm text-text-secondary
                 hover:border-brand/40 hover:text-brand transition-all active:scale-95 min-h-[48px]"
          @click="router.back()"
        >
          Volver a lecciones
        </button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { ChevronLeft } from 'lucide-vue-next'
import { LessonRepository } from '@/infrastructure/repositories/LessonRepository'
import { ExerciseRepository } from '@/infrastructure/repositories/ExerciseRepository'
import { TopicRepository } from '@/infrastructure/repositories/TopicRepository'
import MateBot from '@/components/robot/MateBot.vue'
import type { Lesson, Exercise } from '@/infrastructure/database/schema'

const route = useRoute()
const router = useRouter()

const lesson = ref<Lesson | null>(null)
const exercises = ref<Exercise[]>([])
const topicTitle = ref('')

onMounted(async () => {
  const id = route.params.id as string
  lesson.value = (await LessonRepository.getById(id)) ?? null
  if (lesson.value) {
    exercises.value = await ExerciseRepository.getByLesson(lesson.value.id)
    const topic = await TopicRepository.getById(lesson.value.topicId)
    topicTitle.value = topic?.title ?? ''
  }
})
</script>
