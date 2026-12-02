<template>
  <RouterLink
    :to="to"
    class="flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-colors"
    :class="isActive
      ? 'bg-brand text-white'
      : 'text-text-secondary hover:bg-background hover:text-text-primary'"
    :aria-current="isActive ? 'page' : undefined"
  >
    <LucideIcon :name="icon" class="w-5 h-5 shrink-0" />
    <span>{{ label }}</span>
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
