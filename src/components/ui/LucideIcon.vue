<template>
  <component :is="iconComponent" v-if="iconComponent" />
  <span v-else class="inline-block w-5 h-5" aria-hidden="true" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  Grid3x3,
  X,
  Divide,
  Banknote,
  Ruler,
  Book,
  ChevronRight,
  ChevronLeft,
} from 'lucide-vue-next'
import type { Component } from 'vue'

const ICONS: Record<string, Component> = {
  'grid-3x3': Grid3x3,
  'x': X,
  'divide': Divide,
  'banknote': Banknote,
  'ruler': Ruler,
  'book': Book,
  'chevron-right': ChevronRight,
  'chevron-left': ChevronLeft,
}

const props = defineProps<{ name: string }>()

const iconComponent = computed(() => ICONS[props.name] ?? null)
</script>
