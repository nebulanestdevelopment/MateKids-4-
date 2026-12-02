<template>
  <div class="app-shell">
    <!-- Sidebar — tablet y escritorio -->
    <aside class="sidebar hidden md:flex flex-col gap-2 p-4 w-64 bg-surface border-r border-border-soft shrink-0">
      <div class="flex items-center gap-3 px-2 py-4 mb-2">
        <div class="w-10 h-10 rounded-full bg-brand flex items-center justify-center text-white font-bold text-lg">M</div>
        <span class="text-xl font-extrabold text-space">MateKids 4°</span>
      </div>

      <NavItem v-for="item in navItems" :key="item.to" v-bind="item" />

      <div class="mt-auto">
        <div class="text-xs text-text-secondary text-center py-2">¡Aprender es una aventura!</div>
      </div>
    </aside>

    <!-- Contenido principal -->
    <main class="flex-1 flex flex-col min-h-0 overflow-hidden">
      <!-- Encabezado móvil -->
      <header class="md:hidden flex items-center justify-between px-4 py-3 bg-surface border-b border-border-soft">
        <span class="text-lg font-extrabold text-space">MateKids 4°</span>
        <div class="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white font-bold text-sm">
          {{ studentInitial }}
        </div>
      </header>

      <div class="flex-1 overflow-y-auto">
        <RouterView />
      </div>
    </main>

    <!-- Navegación inferior — móvil -->
    <nav class="md:hidden fixed bottom-0 inset-x-0 bg-surface border-t border-border-soft flex items-center justify-around px-2 py-1 z-10">
      <BottomNavItem v-for="item in navItems" :key="item.to" v-bind="item" />
    </nav>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useStudentStore } from '@/stores/student'
import NavItem from '@/components/layout/NavItem.vue'
import BottomNavItem from '@/components/layout/BottomNavItem.vue'

const studentStore = useStudentStore()
onMounted(() => studentStore.init())

const studentInitial = computed(() => studentStore.name.charAt(0).toUpperCase() || 'E')

const navItems = [
  { to: '/dashboard', label: 'Inicio', icon: 'house' },
  { to: '/learn', label: 'Aprender', icon: 'book-open' },
  { to: '/progress', label: 'Progreso', icon: 'chart-bar' },
  { to: '/profile', label: 'Perfil', icon: 'user' },
]
</script>

<style scoped>
.app-shell {
  display: flex;
  min-height: 100dvh;
}

@media (max-width: 767px) {
  main {
    padding-bottom: 64px;
  }
}
</style>
