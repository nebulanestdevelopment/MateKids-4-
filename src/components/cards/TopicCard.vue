<template>
  <RouterLink
    :to="{ name: 'learn', query: { topic: topic.id } }"
    class="group flex items-center gap-4 p-4 bg-surface rounded-2xl border border-border-soft
           shadow-sm hover:shadow-md hover:border-brand/30 transition-all active:scale-[.98]
           min-h-[80px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
  >
    <div class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-white font-bold"
         :class="colorClass">
      <LucideIcon :name="topic.icon" class="w-6 h-6" />
    </div>
    <div class="flex-1 min-w-0">
      <div class="font-extrabold text-text-primary leading-tight text-sm truncate">{{ topic.title }}</div>
      <div class="text-xs text-text-secondary mt-0.5 leading-snug line-clamp-2">{{ topic.description }}</div>
    </div>
    <ChevronRight class="w-5 h-5 text-text-secondary/40 shrink-0 group-hover:text-brand transition-colors" />
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ChevronRight } from 'lucide-vue-next'
import LucideIcon from '@/components/ui/LucideIcon.vue'
import type { Topic } from '@/infrastructure/database/schema'

const props = defineProps<{ topic: Topic }>()

const colors: Record<string, string> = {
  tables: 'bg-brand',
  multiplication: 'bg-turquoise',
  division: 'bg-violet',
  money: 'bg-solar text-space',
  measures: 'bg-coral',
}

const colorClass = computed(() => colors[props.topic.id] ?? 'bg-brand')
</script>
