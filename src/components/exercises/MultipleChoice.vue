<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" role="listbox" :aria-label="'Opciones de respuesta'">
    <button
      v-for="option in options"
      :key="option"
      class="py-4 px-5 rounded-xl border-2 font-extrabold text-base text-left transition-all min-h-[56px]
             focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand active:scale-[.98]"
      :class="optionClass(option)"
      :disabled="disabled"
      :aria-pressed="selected === option"
      role="option"
      @click="select(option)"
    >
      {{ option }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  options: string[]
  correctAnswer: string
  disabled: boolean
}>()

const emit = defineEmits<{ selected: [value: string] }>()

const selected = ref<string | null>(null)

function select(option: string) {
  if (props.disabled || selected.value) return
  selected.value = option
  emit('selected', option)
}

function optionClass(option: string) {
  if (!selected.value) {
    return 'border-border-soft bg-surface text-text-primary hover:border-brand/50 hover:bg-brand/5'
  }
  if (option === props.correctAnswer) return 'border-success bg-success/10 text-success'
  if (option === selected.value) return 'border-error bg-error/10 text-error'
  return 'border-border-soft bg-surface text-text-secondary opacity-50'
}

function reset() {
  selected.value = null
}

defineExpose({ reset })
</script>
