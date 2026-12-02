<template>
  <div class="min-h-dvh bg-background flex flex-col">
    <!-- Cabecera de sesión -->
    <header class="bg-surface border-b border-border-soft px-4 py-3 flex items-center gap-3">
      <button
        class="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-background transition-colors min-w-[36px] min-h-[36px]"
        :aria-label="'Salir de los ejercicios'"
        @click="confirmExit"
      >
        <X class="w-5 h-5" />
      </button>

      <!-- Barra de progreso -->
      <div class="flex-1">
        <div class="flex justify-between text-xs font-bold text-text-secondary mb-1">
          <span>{{ sessionStore.currentIndex + (sessionStore.lastAnswer ? 1 : 0) }} / {{ sessionStore.queue.length }}</span>
          <span>{{ sessionStore.accuracy }}% aciertos</span>
        </div>
        <div class="h-2 bg-background rounded-full overflow-hidden border border-border-soft">
          <div
            class="h-full bg-turquoise rounded-full transition-all duration-500"
            :style="{ width: sessionStore.progress + '%' }"
          />
        </div>
      </div>
    </header>

    <!-- Contenido principal -->
    <main class="flex-1 overflow-y-auto p-4 md:p-6 max-w-2xl mx-auto w-full">
      <!-- Resultado final -->
      <template v-if="sessionStore.isFinished && showResults">
        <ResultScreen :answered="sessionStore.answered" @restart="goBack" />
      </template>

      <!-- Pregunta activa -->
      <template v-else-if="sessionStore.currentExercise">
        <div class="flex flex-col gap-5">
          <!-- MateBot durante ejercicios (pequeño) -->
          <div class="flex items-center gap-3">
            <MateBot size="sm" :message="robotMessage" />
            <span
              v-if="topicLabel"
              class="text-xs font-bold text-text-secondary bg-background border border-border-soft
                     rounded-full px-3 py-1"
            >
              {{ topicLabel }}
            </span>
          </div>

          <!-- Enunciado -->
          <div class="bg-surface rounded-2xl border border-border-soft p-5 shadow-sm">
            <p class="text-lg font-extrabold text-text-primary leading-snug">
              {{ sessionStore.currentExercise.question }}
            </p>
          </div>

          <!-- Tipo de respuesta -->
          <div v-if="!sessionStore.lastAnswer">
            <MultipleChoice
              v-if="sessionStore.currentExercise.exerciseType !== 'numeric'"
              ref="mcRef"
              :options="sessionStore.currentExercise.options"
              :correct-answer="sessionStore.currentExercise.correctAnswer"
              :disabled="!!sessionStore.lastAnswer"
              @selected="onAnswer"
            />
            <NumericInput
              v-else
              ref="numRef"
              :disabled="!!sessionStore.lastAnswer"
              @submitted="onAnswer"
            />
          </div>

          <!-- Feedback -->
          <AnswerFeedback
            :answer="sessionStore.lastAnswer"
            :is-last="sessionStore.currentIndex + 1 >= sessionStore.queue.length"
            @next="onNext"
          />
        </div>
      </template>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { X } from 'lucide-vue-next'
import { useExerciseSessionStore } from '@/stores/exerciseSession'
import { useStudentStore } from '@/stores/student'
import { ExerciseRepository } from '@/infrastructure/repositories/ExerciseRepository'
import { LessonRepository } from '@/infrastructure/repositories/LessonRepository'
import { TopicRepository } from '@/infrastructure/repositories/TopicRepository'
import { pickExercises } from '@/domain/engines/exerciseEngine'
import { useProgressStore } from '@/stores/progress'
import MateBot from '@/components/robot/MateBot.vue'
import MultipleChoice from '@/components/exercises/MultipleChoice.vue'
import NumericInput from '@/components/exercises/NumericInput.vue'
import AnswerFeedback from '@/components/exercises/AnswerFeedback.vue'
import ResultScreen from '@/components/exercises/ResultScreen.vue'

const route = useRoute()
const router = useRouter()
const sessionStore = useExerciseSessionStore()
const studentStore = useStudentStore()

const mcRef = ref<InstanceType<typeof MultipleChoice> | null>(null)
const numRef = ref<InstanceType<typeof NumericInput> | null>(null)
const showResults = ref(false)
const topicLabel = ref('')
const progressStore = useProgressStore()

const robotMessage = computed(() => {
  if (!sessionStore.lastAnswer) return '¡Piensa bien antes de responder!'
  return sessionStore.lastAnswer.isCorrect
    ? '¡Excelente! ¡Sigue así!'
    : '¡No te rindas, inténtalo de nuevo!'
})

onMounted(async () => {
  const lessonId = route.query.lessonId as string | undefined
  const topicId = route.query.topicId as string | undefined

  let exercises: import('@/infrastructure/database/schema').Exercise[] = []

  if (lessonId) {
    exercises = await ExerciseRepository.getByLesson(lessonId)
    const lesson = await LessonRepository.getById(lessonId)
    if (lesson) {
      const topic = await TopicRepository.getById(lesson.topicId)
      topicLabel.value = topic?.title ?? ''
    }
  } else if (topicId) {
    // Usar dificultad recomendada por el motor adaptativo
    if (studentStore.student) {
      await progressStore.refresh(studentStore.student.id)
    }
    const summary = progressStore.topicSummaries[topicId]
    const difficulty = summary?.recommendedDifficulty ?? 1
    const pool = difficulty < 3
      ? await ExerciseRepository.getByDifficulty(topicId, difficulty)
      : await ExerciseRepository.getByTopic(topicId)
    // Si hay pocos en el nivel recomendado, complementar con el pool completo
    const fullPool = pool.length >= 5 ? pool : await ExerciseRepository.getByTopic(topicId)
    exercises = pickExercises(fullPool, 10)
    const topic = await TopicRepository.getById(topicId)
    topicLabel.value = topic?.title ?? ''
  }

  if (!exercises.length || !studentStore.student) {
    router.replace('/dashboard')
    return
  }

  await sessionStore.startSession(studentStore.student.id, exercises, 'PRACTICE')
})

async function onAnswer(answer: string) {
  await sessionStore.submitAnswer(answer)
  if (sessionStore.isFinished) {
    await sessionStore.finishSession()
    showResults.value = true
  }
}

function onNext() {
  sessionStore.advance()
  mcRef.value?.reset()
  numRef.value?.reset()
  if (sessionStore.isFinished) {
    sessionStore.finishSession()
    showResults.value = true
  }
}

function goBack() {
  sessionStore.reset()
  router.back()
}

function confirmExit() {
  if (confirm('¿Salir de los ejercicios? Tu progreso de esta sesión se guardará.')) {
    sessionStore.finishSession()
    sessionStore.reset()
    router.back()
  }
}
</script>
