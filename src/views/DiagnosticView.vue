<template>
  <div class="min-h-dvh bg-background flex flex-col">
    <!-- Intro -->
    <template v-if="phase === 'intro'">
      <div class="flex-1 flex flex-col items-center justify-center p-6 max-w-md mx-auto text-center gap-6">
        <MateBot size="xl" message="¡Vamos a ver cuánto sabes!" />

        <div>
          <h1 class="text-3xl font-extrabold text-space">Diagnóstico inicial</h1>
          <p class="text-text-secondary font-semibold mt-2">
            Responde 40 preguntas para descubrir tu punto de partida en cada tema.
          </p>
        </div>

        <div class="bg-surface rounded-2xl border border-border-soft p-5 w-full text-left space-y-3 shadow-sm">
          <div v-for="area in areas" :key="area.topic" class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                 :class="area.color">
              {{ area.count }}
            </div>
            <span class="text-sm font-semibold text-text-primary">{{ area.label }}</span>
          </div>
        </div>

        <p class="text-xs text-text-secondary font-semibold">
          No hay límite de tiempo. Tómate el tiempo que necesites.
        </p>

        <button
          :disabled="loading"
          class="w-full py-4 rounded-xl bg-brand text-white font-extrabold text-base
                 disabled:opacity-40 transition-all active:scale-95 hover:bg-brand/90 min-h-[48px]"
          @click="startDiagnostic"
        >
          {{ loading ? 'Preparando…' : '¡Comenzar diagnóstico!' }}
        </button>
      </div>
    </template>

    <!-- Sesión de ejercicios -->
    <template v-else-if="phase === 'active'">
      <!-- Cabecera -->
      <header class="bg-surface border-b border-border-soft px-4 py-3 flex items-center gap-3">
        <span class="text-sm font-extrabold text-space">Diagnóstico</span>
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

      <main class="flex-1 overflow-y-auto p-4 md:p-6 max-w-2xl mx-auto w-full">
        <template v-if="sessionStore.isFinished && showResults">
          <DiagnosticResult :answered="sessionStore.answered" @done="goToDashboard" />
        </template>

        <template v-else-if="sessionStore.currentExercise">
          <div class="flex flex-col gap-5">
            <div class="flex items-center gap-3">
              <MateBot size="sm" :message="robotMessage" />
              <span class="text-xs font-bold text-text-secondary bg-background border border-border-soft rounded-full px-3 py-1">
                {{ currentTopicLabel }}
              </span>
            </div>

            <div class="bg-surface rounded-2xl border border-border-soft p-5 shadow-sm">
              <p class="text-lg font-extrabold text-text-primary leading-snug">
                {{ sessionStore.currentExercise.question }}
              </p>
            </div>

            <div v-if="!sessionStore.lastAnswer">
              <MultipleChoice
                ref="mcRef"
                :options="sessionStore.currentExercise.options"
                :correct-answer="sessionStore.currentExercise.correctAnswer"
                :disabled="!!sessionStore.lastAnswer"
                @selected="onAnswer"
              />
            </div>

            <AnswerFeedback
              :answer="sessionStore.lastAnswer"
              :is-last="sessionStore.currentIndex + 1 >= sessionStore.queue.length"
              @next="onNext"
            />
          </div>
        </template>
      </main>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useExerciseSessionStore } from '@/stores/exerciseSession'
import { useStudentStore } from '@/stores/student'
import { ExerciseRepository } from '@/infrastructure/repositories/ExerciseRepository'
import { TopicRepository } from '@/infrastructure/repositories/TopicRepository'
import { buildDiagnosticSet } from '@/domain/engines/exerciseEngine'
import MateBot from '@/components/robot/MateBot.vue'
import MultipleChoice from '@/components/exercises/MultipleChoice.vue'
import AnswerFeedback from '@/components/exercises/AnswerFeedback.vue'
import DiagnosticResult from '@/components/exercises/DiagnosticResult.vue'

const router = useRouter()
const sessionStore = useExerciseSessionStore()
const studentStore = useStudentStore()

const phase = ref<'intro' | 'active'>('intro')
const loading = ref(false)
const showResults = ref(false)
const mcRef = ref<InstanceType<typeof MultipleChoice> | null>(null)
const topicNames = ref<Record<string, string>>({})

const areas = [
  { topic: 'tables', label: 'Tablas de multiplicar', count: 10, color: 'bg-brand' },
  { topic: 'multiplication', label: 'Multiplicaciones', count: 10, color: 'bg-turquoise' },
  { topic: 'division', label: 'Divisiones', count: 10, color: 'bg-violet' },
  { topic: 'money', label: 'Dinero', count: 5, color: 'bg-solar' },
  { topic: 'measures', label: 'Medidas', count: 5, color: 'bg-coral' },
]

const currentTopicLabel = computed(() =>
  sessionStore.currentExercise
    ? (topicNames.value[sessionStore.currentExercise.topicId] ?? '')
    : ''
)

const robotMessage = computed(() => {
  if (!sessionStore.lastAnswer) return '¡Tómate tu tiempo!'
  return sessionStore.lastAnswer.isCorrect ? '¡Muy bien!' : '¡Sigue adelante!'
})

async function startDiagnostic() {
  if (!studentStore.student) return
  loading.value = true
  try {
    const topicIds = ['tables', 'multiplication', 'division', 'money', 'measures']
    const exercisesByTopic: Record<string, any[]> = {}

    for (const id of topicIds) {
      exercisesByTopic[id] = await ExerciseRepository.getByTopic(id)
      const topic = await TopicRepository.getById(id)
      topicNames.value[id] = topic?.title ?? id
    }

    const exercises = buildDiagnosticSet(exercisesByTopic)

    if (!exercises.length) {
      alert('No hay ejercicios disponibles. Intenta recargar la aplicación.')
      return
    }

    await sessionStore.startSession(studentStore.student.id, exercises, 'DIAGNOSTIC')
    phase.value = 'active'
  } finally {
    loading.value = false
  }
}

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
  if (sessionStore.isFinished) {
    sessionStore.finishSession()
    showResults.value = true
  }
}

function goToDashboard() {
  sessionStore.reset()
  router.replace('/dashboard')
}
</script>
