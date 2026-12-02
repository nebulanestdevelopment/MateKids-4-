<template>
  <div class="flex flex-col gap-3">
    <input
      ref="inputRef"
      v-model="value"
      type="text"
      inputmode="numeric"
      :placeholder="placeholder"
      :disabled="disabled"
      class="w-full px-5 py-4 rounded-xl border-2 font-extrabold text-xl text-center bg-surface
             focus:outline-none focus:border-brand transition-colors min-h-[64px]"
      :class="disabled ? 'border-border-soft text-text-secondary' : 'border-border-soft text-text-primary'"
      :aria-label="'Escribe tu respuesta'"
      @keyup.enter="submit"
    />
    <button
      :disabled="!value.trim() || disabled"
      class="w-full py-4 rounded-xl bg-brand text-white font-extrabold text-base
             disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95
             hover:bg-brand/90 min-h-[48px]"
      @click="submit"
    >
      Comprobar
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'

withDefaults(defineProps<{ placeholder?: string; disabled: boolean }>(), {
  placeholder: 'Escribe el resultado…',
})

const emit = defineEmits<{ submitted: [value: string] }>()

const value = ref('')
const inputRef = ref<HTMLInputElement | null>(null)

function submit() {
  if (!value.value.trim()) return
  emit('submitted', value.value.trim())
}

function reset() {
  value.value = ''
  nextTick(() => inputRef.value?.focus())
}

defineExpose({ reset })
</script>
