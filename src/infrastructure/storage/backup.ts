import { z } from 'zod'
import { db } from '../database/dexie'

// ── Schemas Zod para validación de importación ──

const StudentSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(100),
  grade: z.number().int(),
  avatar: z.string(),
  createdAt: z.number().int(),
})

const StudentAnswerSchema = z.object({
  id: z.string(),
  exerciseId: z.string(),
  topicId: z.string(),
  sessionId: z.string(),
  givenAnswer: z.string(),
  isCorrect: z.boolean(),
  timeSeconds: z.number(),
  answeredAt: z.number().int(),
})

const TopicProgressSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  topicId: z.string(),
  masteryScore: z.number().min(0).max(100),
  totalAnswered: z.number().int().min(0),
  correctAnswered: z.number().int().min(0),
  updatedAt: z.number().int(),
})

const StudySessionSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  startedAt: z.number().int(),
  completedAt: z.number().int().optional(),
  sessionType: z.enum(['DIAGNOSTIC', 'PRACTICE', 'EVALUATION']),
})

const BackupSchema = z.object({
  version: z.literal(1),
  exportedAt: z.number().int(),
  students: z.array(StudentSchema),
  studentAnswers: z.array(StudentAnswerSchema),
  topicProgress: z.array(TopicProgressSchema),
  studySessions: z.array(StudySessionSchema),
})

export type BackupData = z.infer<typeof BackupSchema>

// ── Exportar ──

export async function exportBackup(): Promise<void> {
  const data: BackupData = {
    version: 1,
    exportedAt: Date.now(),
    students: await db.students.toArray(),
    studentAnswers: await db.studentAnswers.toArray(),
    topicProgress: await db.topicProgress.toArray(),
    studySessions: await db.studySessions.toArray(),
  }

  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  const date = new Date().toISOString().split('T')[0]
  const a = document.createElement('a')
  a.href = url
  a.download = `matekids-respaldo-${date}.json`
  a.click()
  URL.revokeObjectURL(url)

  // Actualizar fecha del último respaldo
  const settings = await db.settings.toArray()
  if (settings.length > 0 && settings[0]) {
    await db.settings.update(settings[0].id, { lastBackupAt: Date.now() })
  }
}

// ── Importar ──

export type ImportResult =
  | { ok: true; studentName: string }
  | { ok: false; error: string }

export async function importBackup(file: File): Promise<ImportResult> {
  try {
    const text = await file.text()
    const raw = JSON.parse(text)
    const parsed = BackupSchema.safeParse(raw)

    if (!parsed.success) {
      const issue = parsed.error.issues[0]
      return { ok: false, error: `Archivo inválido: ${issue?.message ?? 'formato incorrecto'}` }
    }

    const data = parsed.data

    await db.transaction('rw', db.students, db.studentAnswers, db.topicProgress, db.studySessions, async () => {
      await db.students.bulkPut(data.students)
      await db.studentAnswers.bulkPut(data.studentAnswers)
      await db.topicProgress.bulkPut(data.topicProgress)
      await db.studySessions.bulkPut(data.studySessions)
    })

    return { ok: true, studentName: data.students[0]?.name ?? 'Estudiante' }
  } catch {
    return { ok: false, error: 'No se pudo leer el archivo. Verifica que sea un respaldo válido.' }
  }
}

// ── Fecha del último respaldo ──

export async function getLastBackupDate(): Promise<Date | null> {
  const settings = await db.settings.toArray()
  const ts = settings[0]?.lastBackupAt
  return ts ? new Date(ts) : null
}
