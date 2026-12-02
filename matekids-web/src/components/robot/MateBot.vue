<template>
  <div class="matebot" :class="sizeClass" role="img" :aria-label="'MateBot dice: ' + message">
    <!-- Cuerpo del robot SVG inline -->
    <svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" class="w-full h-full drop-shadow-md">
      <!-- Antena -->
      <line x1="60" y1="8" x2="60" y2="22" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
      <circle cx="60" cy="6" r="5" fill="#FFD166"/>
      <!-- Cabeza -->
      <rect x="20" y="22" width="80" height="58" rx="16" fill="#2563EB"/>
      <!-- Ojos -->
      <circle cx="42" cy="46" r="10" fill="white"/>
      <circle cx="78" cy="46" r="10" fill="white"/>
      <circle cx="42" cy="46" r="5" fill="#102D50"/>
      <circle cx="78" cy="46" r="5" fill="#102D50"/>
      <!-- Brillo ojos -->
      <circle cx="44" cy="43" r="2" fill="white"/>
      <circle cx="80" cy="43" r="2" fill="white"/>
      <!-- Boca -->
      <path d="M 45 65 Q 60 75 75 65" stroke="white" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- Cuello -->
      <rect x="50" y="80" width="20" height="10" rx="4" fill="#1d4ed8"/>
      <!-- Cuerpo -->
      <rect x="22" y="90" width="76" height="44" rx="12" fill="#1d4ed8"/>
      <!-- Panel del cuerpo -->
      <rect x="34" y="100" width="52" height="24" rx="8" fill="#2563EB"/>
      <!-- Botones del panel -->
      <circle cx="46" cy="112" r="5" fill="#FFD166"/>
      <circle cx="60" cy="112" r="5" fill="#13B8A6"/>
      <circle cx="74" cy="112" r="5" fill="#FF746C"/>
      <!-- Brazos -->
      <rect x="2" y="92" width="18" height="32" rx="9" fill="#1d4ed8"/>
      <rect x="100" y="92" width="18" height="32" rx="9" fill="#1d4ed8"/>
      <!-- Manos -->
      <circle cx="11" cy="128" r="7" fill="#2563EB"/>
      <circle cx="109" cy="128" r="7" fill="#2563EB"/>
    </svg>

    <!-- Burbuja de mensaje -->
    <div
      v-if="message"
      class="speech-bubble absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full
             bg-surface border border-border-soft rounded-2xl px-4 py-2 text-sm font-semibold
             text-text-primary shadow-sm w-max max-w-[220px] text-center leading-snug"
      role="status"
    >
      {{ message }}
      <div class="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full
                  w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-surface" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  message?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}>(), { size: 'md' })

const sizeClass = computed(() => ({
  sm: 'w-16 h-20',
  md: 'w-24 h-28',
  lg: 'w-32 h-40',
  xl: 'w-40 h-48',
}[props.size]))
</script>

<style scoped>
.matebot {
  position: relative;
  display: inline-flex;
  align-items: flex-end;
  justify-content: center;
}
</style>
