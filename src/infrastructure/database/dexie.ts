import Dexie, { type Table } from 'dexie'
import type {
  Student, Topic, Lesson, Exercise,
  StudySession, StudentAnswer, TopicProgress, AppSettings,
} from './schema'

export class MateKidsDB extends Dexie {
  students!: Table<Student, string>
  topics!: Table<Topic, string>
  lessons!: Table<Lesson, string>
  exercises!: Table<Exercise, string>
  studySessions!: Table<StudySession, string>
  studentAnswers!: Table<StudentAnswer, string>
  topicProgress!: Table<TopicProgress, string>
  settings!: Table<AppSettings, string>

  constructor() {
    super('MateKidsDatabase')

    this.version(1).stores({
      students: 'id',
      topics: 'id, order',
      lessons: 'id, topicId, order',
      exercises: 'id, topicId, lessonId, difficulty, [topicId+difficulty]',
      studySessions: 'id, studentId, startedAt',
      studentAnswers: 'id, exerciseId, topicId, sessionId, answeredAt',
      topicProgress: 'id, studentId, topicId, [studentId+topicId]',
      settings: 'id, studentId',
    })
  }
}

export const db = new MateKidsDB()
