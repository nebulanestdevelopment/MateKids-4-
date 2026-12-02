<template>
  <div class="p-4 md:p-6 max-w-2xl mx-auto space-y-5">
    <h1 class="text-2xl font-extrabold text-space">Mi perfil</h1>

    <!-- Tarjeta del estudiante -->
    <div v-if="studentStore.student" class="bg-surface rounded-2xl border border-border-soft p-5 shadow-sm">
      <div class="flex items-center gap-4">
        <div class="text-5xl select-none">{{ studentStore.student.avatar }}</div>
        <div>
          <div class="text-xl font-extrabold text-text-primary">{{ studentStore.student.name }}</div>
          <div class="text-sm text-text-secondary font-semibold mt-0.5">4° grado primaria</div>
        </div>
      </div>
    </div>

    <!-- Respaldo de datos -->
    <div class="bg-surface rounded-2xl border border-border-soft p-5 shadow-sm space-y-4">
      <div>
        <h2 class="text-base font-extrabold text-text-primary">Respaldo de datos</h2>
        <p class="text-sm text-text-secondary font-semibold mt-1">
          Guarda una copia de tu progreso en un archivo JSON. Puedes restaurarlo si cambias de dispositivo o navegador.
        </p>
        <p v-if="lastBackup" class="text-xs text-text-secondary mt-2">
          Último respaldo: <span class="font-bold">{{ lastBackup }}</span>
        </p>
        <p v-else class="text-xs text-coral font-bold mt-2">Aún no has creado ningún respaldo.</p>
      </div>

      <button
        :disabled="exporting"
        class="w-full py-3 rounded-xl bg-turquoise text-white font-extrabold text-sm
               disabled:opacity-50 transition-all active:scale-95 hover:bg-turquoise/90 min-h-[48px]"
        @click="doExport"
      >
        {{ exporting ? 'Exportando…' : '⬇ Exportar respaldo' }}
      </button>

      <!-- Importar -->
      <div class="border-t border-border-soft pt-4">
        <p class="text-sm font-bold text-text-primary mb-2">Restaurar desde archivo</p>
        <p class="text-xs text-text-secondary font-semibold mb-3">
          Al importar, se combinarán tus datos actuales con los del archivo.
        </p>
        <label
          class="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-dashed border-border-soft
                 text-sm font-bold text-text-secondary cursor-pointer hover:border-brand/40 hover:text-brand transition-colors min-h-[48px]"
        >
          ⬆ Seleccionar archivo de respaldo
          <input type="file" accept=".json" class="sr-only" @change="doImport" />
        </label>

        <div
          v-if="importMsg"
          class="mt-3 rounded-xl px-4 py-3 text-sm font-bold"
          :class="importOk ? 'bg-success/10 text-success' : 'bg-error/10 text-error'"
          role="alert"
        >
          {{ importMsg }}
        </div>
      </div>
    </div>

    <!-- Aviso de almacenamiento -->
    <div class="bg-solar/10 border border-solar/30 rounded-2xl p-4">
      <p class="text-xs font-bold text-space leading-relaxed">
        ⚠ Tu progreso se guarda en este dispositivo y navegador. Borrar los datos del sitio eliminará tu historial.
        Realiza respaldos periódicos para no perder tu avance.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useStudentStore } from '@/stores/student'
import { exportBackup, importBackup, getLastBackupDate } from '@/infrastructure/storage/backup'

const studentStore = useStudentStore()

const exporting = ref(false)
const lastBackup = ref<string | null>(null)
const importMsg = ref('')
const importOk = ref(false)

onMounted(async () => {
  const d = await getLastBackupDate()
  if (d) lastBackup.value = d.toLocaleDateString('es-NI', { dateStyle: 'long' })
})

async function doExport() {
  exporting.value = true
  try {
    await exportBackup()
    const d = new Date()
    lastBackup.value = d.toLocaleDateString('es-NI', { dateStyle: 'long' })
  } finally {
    exporting.value = false
  }
}

async function doImport(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  importMsg.value = ''
  const result = await importBackup(file)
  importOk.value = result.ok
  if (result.ok) {
    importMsg.value = `¡Datos restaurados correctamente para ${result.studentName}! Recarga la aplicación.`
    await studentStore.init()
  } else {
    importMsg.value = result.error
  }
  ;(event.target as HTMLInputElement).value = ''
}
</script>
