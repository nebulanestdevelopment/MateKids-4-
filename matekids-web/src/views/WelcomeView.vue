<template>
  <div class="min-h-dvh bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
    <!-- Fondo decorativo -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div class="absolute top-0 right-0 w-64 h-64 rounded-full bg-brand/5 -translate-y-1/2 translate-x-1/4" />
      <div class="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-turquoise/5 translate-y-1/2 -translate-x-1/4" />
      <div class="absolute top-1/4 left-8 w-6 h-6 rounded-full bg-solar/40 animate-bounce" style="animation-delay:.2s" />
      <div class="absolute top-1/3 right-12 w-4 h-4 rounded-full bg-coral/40 animate-bounce" style="animation-delay:.5s" />
      <div class="absolute bottom-1/4 right-8 w-5 h-5 rounded-full bg-violet/40 animate-bounce" style="animation-delay:.8s" />
    </div>

    <div class="relative z-10 flex flex-col items-center gap-6 w-full max-w-sm">
      <!-- Logo y título -->
      <div class="text-center">
        <h1 class="text-4xl font-extrabold text-space">MateKids 4°</h1>
        <p class="text-text-secondary font-semibold mt-1">¡Aprender es una aventura!</p>
      </div>

      <!-- MateBot -->
      <div class="mt-2 mb-4">
        <MateBot
          size="xl"
          :message="step === 'name' ? '¡Hola! ¿Cómo te llamas?' : '¡Elige tu avatar!'"
        />
      </div>

      <!-- Formulario paso 1: nombre -->
      <Transition name="slide-fade" mode="out-in">
        <div v-if="step === 'name'" key="name" class="w-full flex flex-col gap-4">
          <div>
            <label for="student-name" class="block text-sm font-bold text-text-primary mb-2">
              Tu nombre
            </label>
            <input
              id="student-name"
              v-model="studentName"
              type="text"
              maxlength="30"
              placeholder="Escribe tu nombre"
              autocomplete="given-name"
              class="w-full px-4 py-3 rounded-xl border-2 border-border-soft bg-surface text-text-primary
                     font-semibold text-base focus:outline-none focus:border-brand transition-colors
                     placeholder:text-text-secondary/60"
              @keyup.enter="goToAvatar"
            />
          </div>
          <button
            :disabled="!studentName.trim()"
            class="w-full py-4 rounded-xl bg-brand text-white font-extrabold text-base
                   disabled:opacity-40 disabled:cursor-not-allowed transition-all
                   active:scale-95 hover:bg-brand/90 min-h-[48px]"
            @click="goToAvatar"
          >
            Continuar →
          </button>
        </div>

        <!-- Paso 2: avatar -->
        <div v-else-if="step === 'avatar'" key="avatar" class="w-full flex flex-col gap-4">
          <p class="text-sm font-bold text-text-primary text-center">Elige tu avatar, {{ studentName }}</p>
          <div class="grid grid-cols-4 gap-3">
            <button
              v-for="av in avatars"
              :key="av.id"
              class="aspect-square rounded-xl text-3xl flex items-center justify-center border-2 transition-all
                     active:scale-90 min-h-[56px]"
              :class="selectedAvatar === av.id
                ? 'border-brand bg-brand/10 scale-105'
                : 'border-border-soft bg-surface hover:border-brand/40'"
              :aria-label="av.label"
              :aria-pressed="selectedAvatar === av.id"
              @click="selectedAvatar = av.id"
            >
              {{ av.emoji }}
            </button>
          </div>
          <button
            :disabled="!selectedAvatar || loading"
            class="w-full py-4 rounded-xl bg-brand text-white font-extrabold text-base
                   disabled:opacity-40 disabled:cursor-not-allowed transition-all
                   active:scale-95 hover:bg-brand/90 min-h-[48px]"
            @click="createProfile"
          >
            {{ loading ? 'Creando tu perfil…' : '¡Comenzar la aventura! 🚀' }}
          </button>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useStudentStore } from '@/stores/student'
import MateBot from '@/components/robot/MateBot.vue'

const router = useRouter()
const studentStore = useStudentStore()

const step = ref<'name' | 'avatar'>('name')
const studentName = ref('')
const selectedAvatar = ref('')
const loading = ref(false)

const avatars = [
  { id: '🦁', emoji: '🦁', label: 'León' },
  { id: '🐯', emoji: '🐯', label: 'Tigre' },
  { id: '🦊', emoji: '🦊', label: 'Zorro' },
  { id: '🐧', emoji: '🐧', label: 'Pingüino' },
  { id: '🦋', emoji: '🦋', label: 'Mariposa' },
  { id: '🐸', emoji: '🐸', label: 'Rana' },
  { id: '🦉', emoji: '🦉', label: 'Búho' },
  { id: '🐬', emoji: '🐬', label: 'Delfín' },
]

function goToAvatar() {
  if (studentName.value.trim()) step.value = 'avatar'
}

async function createProfile() {
  if (!selectedAvatar.value || loading.value) return
  loading.value = true
  try {
    await studentStore.createProfile(studentName.value, selectedAvatar.value)
    router.push('/dashboard')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.slide-fade-enter-active, .slide-fade-leave-active {
  transition: all 0.25s ease;
}
.slide-fade-enter-from { opacity: 0; transform: translateX(20px); }
.slide-fade-leave-to  { opacity: 0; transform: translateX(-20px); }
</style>
