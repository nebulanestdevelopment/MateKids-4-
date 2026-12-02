<template>
  <RouterLink
    :to="to"
    class="flex flex-col items-center gap-1 px-3 py-2 rounded-xl min-w-[48px] min-h-[48px] transition-colors"
    :class="isActive ? 'text-brand' : 'text-text-secondary'"
    :aria-current="isActive ? 'page' : undefined"
    :aria-label="label"
  >
    <LucideIcon :name="icon" class="w-6 h-6" />
    <span class="text-[10px] font-semibold leading-none">{{ label }}</span>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import LucideIcon from '@/components/ui/LucideIcon.vue'

const props = defineProps<{ to: string; label: string; icon: string }>()
const route = useRoute()
const isActive = computed(() => route.path === props.to || route.path.startsWith(props.to + '/'))
</script>
