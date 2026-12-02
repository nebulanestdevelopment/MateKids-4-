export interface Student {
  id: string
  name: string
  grade: number
  avatar: string
  createdAt: number
}

export interface Topic {
  id: string
  title: string
  description: string
  icon: string
  order: number
}

export interface Lesson {
  id: string
  topicId: string
  title: string
  explanation: string
  difficulty: number
  order: number
}

export interface Exercise {
  id: string
  lessonId: string
  topicId: string
  question: string
  correctAnswer: string
  options: string[]
  explanation: string
  difficulty: number
  exerciseType: string
}

export interface StudySession {
  id: string
  studentId: string
  startedAt: number
  completedAt?: number
  sessionType: 'DIAGNOSTIC' | 'PRACTICE' | 'EVALUATION'
}

export interface StudentAnswer {
  id: string
  exerciseId: string
  topicId: string
  sessionId: string
  givenAnswer: string
  isCorrect: boolean
  timeSeconds: number
  answeredAt: number
}

export interface TopicProgress {
  id: string
  studentId: string
  topicId: string
  masteryScore: number
  totalAnswered: number
  correctAnswered: number
  updatedAt: number
}

export interface AppSettings {
  id: string
  studentId: string
  lastBackupAt?: number
  reducedMotion: boolean
}
