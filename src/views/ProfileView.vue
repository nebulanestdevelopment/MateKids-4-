<template>
  <div class="p-4 md:p-6 max-w-4xl mx-auto">
    <h1 class="text-2xl font-extrabold text-space mb-4">Mi perfil</h1>
    <div v-if="studentStore.student" class="bg-surface rounded-2xl border border-border-soft p-6 flex items-center gap-4 shadow-sm">
      <div class="text-5xl">{{ studentStore.student.avatar }}</div>
      <div>
        <div class="text-xl font-extrabold text-text-primary">{{ studentStore.student.name }}</div>
        <div class="text-sm text-text-secondary font-semibold mt-1">4° grado</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStudentStore } from '@/stores/student'
const studentStore = useStudentStore()
</script>
