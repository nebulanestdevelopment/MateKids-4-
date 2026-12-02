import { db } from './dexie'
import type { Topic } from './schema'

export const TOPICS: Topic[] = [
  {
    id: 'tables',
    title: 'Tablas de multiplicar',
    description: 'Aprende y practica las tablas del 2 al 10',
    icon: 'grid-3x3',
    order: 1,
  },
  {
    id: 'multiplication',
    title: 'Multiplicaciones',
    description: 'Multiplica números de varias cifras',
    icon: 'x',
    order: 2,
  },
  {
    id: 'division',
    title: 'Divisiones',
    description: 'Aprende a dividir con y sin residuo',
    icon: 'divide',
    order: 3,
  },
  {
    id: 'money',
    title: 'Dinero',
    description: 'Problemas con córdobas nicaragüenses',
    icon: 'banknote',
    order: 4,
  },
  {
    id: 'measures',
    title: 'Medidas',
    description: 'Longitud, peso y capacidad',
    icon: 'ruler',
    order: 5,
  },
]

export async function seedTopics() {
  const count = await db.topics.count()
  if (count === 0) {
    await db.topics.bulkAdd(TOPICS)
  }
}
