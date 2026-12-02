<template>
  <component :is="iconComponent" v-if="iconComponent" />
  <span v-else class="inline-block w-5 h-5" aria-hidden="true" />
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import * as icons from 'lucide-vue-next'

const props = defineProps<{ name: string }>()

const iconComponent = computed(() => {
  const key = props.name
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('') as keyof typeof icons
  return (icons[key] as any) ?? null
})
</script>
