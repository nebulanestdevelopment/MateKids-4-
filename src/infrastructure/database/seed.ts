import { db } from './dexie'
import type { Topic, Lesson, Exercise } from './schema'

export const TOPICS: Topic[] = [
  { id: 'tables', title: 'Tablas de multiplicar', description: 'Aprende y practica las tablas del 2 al 10', icon: 'grid-3x3', order: 1 },
  { id: 'multiplication', title: 'Multiplicaciones', description: 'Multiplica números de varias cifras', icon: 'x', order: 2 },
  { id: 'division', title: 'Divisiones', description: 'Aprende a dividir con y sin residuo', icon: 'divide', order: 3 },
  { id: 'money', title: 'Dinero', description: 'Problemas con córdobas nicaragüenses', icon: 'banknote', order: 4 },
  { id: 'measures', title: 'Medidas', description: 'Longitud, peso y capacidad', icon: 'ruler', order: 5 },
]

export const LESSONS: Lesson[] = [
  // ── Tablas de multiplicar ──
  {
    id: 'tables-l1', topicId: 'tables', order: 1, difficulty: 1,
    title: 'Tablas del 2, 3 y 4',
    explanation: 'La multiplicación es una suma repetida. 3 × 4 significa sumar 3 cuatro veces: 3 + 3 + 3 + 3 = 12.\n\nTabla del 2: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20\nTabla del 3: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30\nTabla del 4: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40',
  },
  {
    id: 'tables-l2', topicId: 'tables', order: 2, difficulty: 1,
    title: 'Tablas del 5 y 6',
    explanation: 'La tabla del 5 siempre termina en 0 o 5.\n\nTabla del 5: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50\nTabla del 6: 6, 12, 18, 24, 30, 36, 42, 48, 54, 60\n\nTrucos: 5 × cualquier número par → termina en 0. 5 × impar → termina en 5.',
  },
  {
    id: 'tables-l3', topicId: 'tables', order: 3, difficulty: 2,
    title: 'Tablas del 7 y 8',
    explanation: 'Las tablas del 7 y 8 requieren más práctica.\n\nTabla del 7: 7, 14, 21, 28, 35, 42, 49, 56, 63, 70\nTabla del 8: 8, 16, 24, 32, 40, 48, 56, 64, 72, 80\n\nConsejo: 7 × 8 = 56 (recuerda: 5, 6, 7, 8 → 56 = 7 × 8)',
  },
  {
    id: 'tables-l4', topicId: 'tables', order: 4, difficulty: 2,
    title: 'Tablas del 9 y 10',
    explanation: 'La tabla del 9 tiene un patrón especial: las decenas suben y las unidades bajan.\n\nTabla del 9: 9, 18, 27, 36, 45, 54, 63, 72, 81, 90\nTabla del 10: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100\n\nTruco del 9: multiplica por 10 y resta el número. 9 × 7 = 70 − 7 = 63.',
  },
  // ── Multiplicaciones ──
  {
    id: 'mult-l1', topicId: 'multiplication', order: 1, difficulty: 1,
    title: 'Dos cifras × una cifra',
    explanation: 'Para multiplicar 24 × 3:\n1. Multiplica las unidades: 4 × 3 = 12. Escribe 2, lleva 1.\n2. Multiplica las decenas: 2 × 3 = 6. Suma lo que llevaste: 6 + 1 = 7.\n3. Resultado: 72.',
  },
  {
    id: 'mult-l2', topicId: 'multiplication', order: 2, difficulty: 2,
    title: 'Tres cifras × una cifra',
    explanation: 'Para multiplicar 125 × 4:\n1. 5 × 4 = 20. Escribe 0, lleva 2.\n2. 2 × 4 = 8. Suma 2: 10. Escribe 0, lleva 1.\n3. 1 × 4 = 4. Suma 1: 5.\n4. Resultado: 500.',
  },
  {
    id: 'mult-l3', topicId: 'multiplication', order: 3, difficulty: 3,
    title: 'Dos cifras × dos cifras',
    explanation: 'Para multiplicar 24 × 12:\n1. 24 × 2 = 48\n2. 24 × 10 = 240\n3. 48 + 240 = 288\n\nSiempre multiplica por las unidades primero, luego por las decenas (con un cero al final).',
  },
  // ── Divisiones ──
  {
    id: 'div-l1', topicId: 'division', order: 1, difficulty: 1,
    title: 'Concepto de división',
    explanation: 'Dividir es repartir en partes iguales.\n\nSi tienes 12 manzanas y las repartes en 4 grupos iguales:\n12 ÷ 4 = 3 (cada grupo tiene 3 manzanas)\n\nPartes: dividendo ÷ divisor = cociente\nEn 12 ÷ 4 = 3: dividendo=12, divisor=4, cociente=3.',
  },
  {
    id: 'div-l2', topicId: 'division', order: 2, difficulty: 1,
    title: 'Divisiones exactas',
    explanation: 'Una división es exacta cuando no sobra nada.\n\n48 ÷ 6 = 8 (exacta, porque 8 × 6 = 48)\n\nVerificación: multiplica el cociente por el divisor y debe darte el dividendo.',
  },
  {
    id: 'div-l3', topicId: 'division', order: 3, difficulty: 2,
    title: 'Divisiones con residuo',
    explanation: 'Cuando no se puede repartir por igual, queda un residuo.\n\n25 ÷ 4 = 6, residuo 1\nVerificación: 6 × 4 + 1 = 25 ✓\n\nEl residuo siempre es menor que el divisor.',
  },
  {
    id: 'div-l4', topicId: 'division', order: 4, difficulty: 3,
    title: 'Divisiones de varias cifras',
    explanation: 'Para dividir 156 ÷ 4:\n1. ¿Cuántas veces cabe 4 en 15? → 3 veces (3×4=12). Resto: 15−12=3.\n2. Bajas el 6: queda 36. ¿Cuántas veces cabe 4 en 36? → 9 veces. Resto: 0.\n3. Resultado: 39.',
  },
  // ── Dinero ──
  {
    id: 'money-l1', topicId: 'money', order: 1, difficulty: 1,
    title: 'Sumas y restas con dinero',
    explanation: 'En Nicaragua usamos córdobas (C$).\n\nSuma: C$35 + C$48 = C$83\nResta (vuelto): Si pagas C$100 por algo que cuesta C$83: 100 − 83 = C$17 de vuelto.\n\nSiempre alinea los puntos decimales al sumar o restar.',
  },
  {
    id: 'money-l2', topicId: 'money', order: 2, difficulty: 2,
    title: 'Multiplicaciones con dinero',
    explanation: 'Para calcular el precio de varios artículos:\n\n3 cuadernos a C$45 cada uno: 3 × 45 = C$135\n8 lápices a C$12 cada uno: 8 × 12 = C$96\n\nMultiplica la cantidad por el precio unitario.',
  },
  {
    id: 'money-l3', topicId: 'money', order: 3, difficulty: 2,
    title: 'Repartir dinero',
    explanation: 'Para dividir dinero en partes iguales:\n\nC$120 entre 4 personas: 120 ÷ 4 = C$30 cada una\n\nC$150 en 3 cuotas: 150 ÷ 3 = C$50 por cuota.',
  },
  // ── Medidas ──
  {
    id: 'measures-l1', topicId: 'measures', order: 1, difficulty: 1,
    title: 'Longitud: mm, cm, m, km',
    explanation: 'Unidades de longitud:\n• 10 mm = 1 cm\n• 100 cm = 1 m\n• 1000 m = 1 km\n\nEjemplo: una regla mide 30 cm = 300 mm.\nUna cancha de fútbol mide unos 100 m.',
  },
  {
    id: 'measures-l2', topicId: 'measures', order: 2, difficulty: 1,
    title: 'Peso: g y kg',
    explanation: 'Unidades de peso:\n• 1000 g = 1 kg\n\nUna manzana pesa unos 200 g.\nUna mochila escolar pesa unos 2 kg = 2000 g.\n\nConversión: multiplica por 1000 para pasar de kg a g.',
  },
  {
    id: 'measures-l3', topicId: 'measures', order: 3, difficulty: 2,
    title: 'Capacidad: ml y L',
    explanation: 'Unidades de capacidad:\n• 1000 ml = 1 L\n\nUna cucharadita tiene unos 5 ml.\nUna botella de agua tiene 500 ml = medio litro.\n\nConversión: 2.5 L = 2500 ml.',
  },
]

function makeOptions(correct: string, wrongs: string[]): string[] {
  const opts = [correct, ...wrongs.slice(0, 3)]
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opts[i], opts[j]] = [opts[j]!, opts[i]!]
  }
  return opts
}

export const EXERCISES: Exercise[] = [
  // ── Tablas ──
  { id: 'ex-t1', topicId: 'tables', lessonId: 'tables-l1', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuánto es 3 × 4?', correctAnswer: '12', options: ['12','9','15','16'], explanation: '3 × 4 = 12 (3 sumado 4 veces: 3+3+3+3)' },
  { id: 'ex-t2', topicId: 'tables', lessonId: 'tables-l1', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuánto es 2 × 7?', correctAnswer: '14', options: ['14','12','16','9'], explanation: '2 × 7 = 14 (tabla del 2)' },
  { id: 'ex-t3', topicId: 'tables', lessonId: 'tables-l1', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuánto es 4 × 6?', correctAnswer: '24', options: ['24','20','28','18'], explanation: '4 × 6 = 24' },
  { id: 'ex-t4', topicId: 'tables', lessonId: 'tables-l2', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuánto es 5 × 8?', correctAnswer: '40', options: ['40','35','45','48'], explanation: '5 × 8 = 40 (tabla del 5, siempre termina en 0 o 5)' },
  { id: 'ex-t5', topicId: 'tables', lessonId: 'tables-l2', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuánto es 6 × 7?', correctAnswer: '42', options: ['42','36','48','54'], explanation: '6 × 7 = 42' },
  { id: 'ex-t6', topicId: 'tables', lessonId: 'tables-l3', difficulty: 2, exerciseType: 'multiple_choice', question: '¿Cuánto es 7 × 8?', correctAnswer: '56', options: ['56','49','63','54'], explanation: '7 × 8 = 56 (recuerda 5,6,7,8 → 56 = 7×8)' },
  { id: 'ex-t7', topicId: 'tables', lessonId: 'tables-l3', difficulty: 2, exerciseType: 'multiple_choice', question: '¿Cuánto es 8 × 9?', correctAnswer: '72', options: ['72','64','81','63'], explanation: '8 × 9 = 72' },
  { id: 'ex-t8', topicId: 'tables', lessonId: 'tables-l4', difficulty: 2, exerciseType: 'multiple_choice', question: '¿Cuánto es 9 × 6?', correctAnswer: '54', options: ['54','45','63','56'], explanation: '9 × 6 = 54 (truco: 10×6=60, 60−6=54)' },
  { id: 'ex-t9', topicId: 'tables', lessonId: 'tables-l4', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuánto es 10 × 7?', correctAnswer: '70', options: ['70','60','80','77'], explanation: '10 × 7 = 70 (tabla del 10: agrega un cero)' },
  { id: 'ex-t10', topicId: 'tables', lessonId: 'tables-l1', difficulty: 2, exerciseType: 'fill_blank', question: '3 × ___ = 27', correctAnswer: '9', options: ['9','7','8','6'], explanation: '3 × 9 = 27' },

  // ── Multiplicaciones ──
  { id: 'ex-m1', topicId: 'multiplication', lessonId: 'mult-l1', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuánto es 24 × 3?', correctAnswer: '72', options: ['72','62','82','70'], explanation: 'Unidades: 4×3=12 (escribe 2, lleva 1). Decenas: 2×3=6, +1=7. Resultado: 72.' },
  { id: 'ex-m2', topicId: 'multiplication', lessonId: 'mult-l1', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuánto es 32 × 4?', correctAnswer: '128', options: ['128','118','138','124'], explanation: '2×4=8, 3×4=12. Resultado: 128.' },
  { id: 'ex-m3', topicId: 'multiplication', lessonId: 'mult-l2', difficulty: 2, exerciseType: 'multiple_choice', question: '¿Cuánto es 125 × 4?', correctAnswer: '500', options: ['500','480','520','450'], explanation: '5×4=20(0,lleva2), 2×4+2=10(0,lleva1), 1×4+1=5. Resultado: 500.' },
  { id: 'ex-m4', topicId: 'multiplication', lessonId: 'mult-l2', difficulty: 2, exerciseType: 'multiple_choice', question: '¿Cuánto es 213 × 3?', correctAnswer: '639', options: ['639','629','649','636'], explanation: '3×3=9, 1×3=3, 2×3=6. Resultado: 639.' },
  { id: 'ex-m5', topicId: 'multiplication', lessonId: 'mult-l3', difficulty: 3, exerciseType: 'multiple_choice', question: '¿Cuánto es 24 × 12?', correctAnswer: '288', options: ['288','268','298','284'], explanation: '24×2=48, 24×10=240. 48+240=288.' },
  { id: 'ex-m6', topicId: 'multiplication', lessonId: 'mult-l1', difficulty: 1, exerciseType: 'word_problem', question: 'Una tienda vende 8 cuadernos a C$35 cada uno. ¿Cuánto cuestan todos?', correctAnswer: '280', options: ['C$280','C$270','C$290','C$320'], explanation: '8 × 35 = 280. Resultado: C$280.' },

  // ── Divisiones ──
  { id: 'ex-d1', topicId: 'division', lessonId: 'div-l2', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuánto es 48 ÷ 6?', correctAnswer: '8', options: ['8','7','9','6'], explanation: '48 ÷ 6 = 8 porque 8 × 6 = 48.' },
  { id: 'ex-d2', topicId: 'division', lessonId: 'div-l2', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuánto es 36 ÷ 4?', correctAnswer: '9', options: ['9','8','7','6'], explanation: '36 ÷ 4 = 9 porque 9 × 4 = 36.' },
  { id: 'ex-d3', topicId: 'division', lessonId: 'div-l3', difficulty: 2, exerciseType: 'multiple_choice', question: '25 ÷ 4 = ? (cociente y residuo)', correctAnswer: '6 R1', options: ['6 R1','5 R5','7 R0','6 R2'], explanation: '4 × 6 = 24. 25 − 24 = 1. Cociente 6, residuo 1.' },
  { id: 'ex-d4', topicId: 'division', lessonId: 'div-l4', difficulty: 3, exerciseType: 'multiple_choice', question: '¿Cuánto es 125 ÷ 5?', correctAnswer: '25', options: ['25','20','30','15'], explanation: '5 cabe 2 veces en 12 (10), baja 5 → 5÷5=1. Cociente: 25.' },
  { id: 'ex-d5', topicId: 'division', lessonId: 'div-l1', difficulty: 1, exerciseType: 'word_problem', question: 'Una maestra tiene 36 lápices para repartir en 4 grupos iguales. ¿Cuántos lápices recibe cada grupo?', correctAnswer: '9', options: ['9','8','10','6'], explanation: '36 ÷ 4 = 9 lápices por grupo.' },

  // ── Dinero ──
  { id: 'ex-mo1', topicId: 'money', lessonId: 'money-l1', difficulty: 1, exerciseType: 'multiple_choice', question: 'Compras algo que cuesta C$83. Pagas con C$100. ¿Cuánto te devuelven?', correctAnswer: 'C$17', options: ['C$17','C$13','C$23','C$7'], explanation: '100 − 83 = C$17 de vuelto.' },
  { id: 'ex-mo2', topicId: 'money', lessonId: 'money-l2', difficulty: 2, exerciseType: 'word_problem', question: '3 productos cuestan C$45 cada uno. ¿Cuánto pagas en total?', correctAnswer: 'C$135', options: ['C$135','C$125','C$145','C$130'], explanation: '3 × 45 = C$135.' },
  { id: 'ex-mo3', topicId: 'money', lessonId: 'money-l2', difficulty: 2, exerciseType: 'word_problem', question: 'Pagas C$200 por 3 productos de C$45. ¿Cuánto te devuelven?', correctAnswer: 'C$65', options: ['C$65','C$55','C$75','C$60'], explanation: '3×45=135. 200−135=C$65 de vuelto.' },
  { id: 'ex-mo4', topicId: 'money', lessonId: 'money-l3', difficulty: 2, exerciseType: 'word_problem', question: 'C$120 se reparte en partes iguales entre 4 personas. ¿Cuánto le toca a cada una?', correctAnswer: 'C$30', options: ['C$30','C$25','C$40','C$35'], explanation: '120 ÷ 4 = C$30 por persona.' },

  // ── Medidas ──
  { id: 'ex-me1', topicId: 'measures', lessonId: 'measures-l1', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuántos centímetros hay en 1 metro?', correctAnswer: '100 cm', options: ['100 cm','10 cm','1000 cm','50 cm'], explanation: '1 m = 100 cm.' },
  { id: 'ex-me2', topicId: 'measures', lessonId: 'measures-l1', difficulty: 2, exerciseType: 'word_problem', question: 'Una cinta mide 240 cm y se divide en 4 partes iguales. ¿Cuánto mide cada parte?', correctAnswer: '60 cm', options: ['60 cm','80 cm','40 cm','50 cm'], explanation: '240 ÷ 4 = 60 cm por parte.' },
  { id: 'ex-me3', topicId: 'measures', lessonId: 'measures-l2', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuántos gramos hay en 2 kg?', correctAnswer: '2000 g', options: ['2000 g','200 g','20 g','2500 g'], explanation: '1 kg = 1000 g. 2 kg = 2000 g.' },
  { id: 'ex-me4', topicId: 'measures', lessonId: 'measures-l3', difficulty: 1, exerciseType: 'multiple_choice', question: '¿Cuántos mililitros hay en 1 litro?', correctAnswer: '1000 ml', options: ['1000 ml','100 ml','500 ml','250 ml'], explanation: '1 L = 1000 ml.' },
  { id: 'ex-me5', topicId: 'measures', lessonId: 'measures-l3', difficulty: 2, exerciseType: 'word_problem', question: 'Una botella tiene 2.5 L de agua. ¿Cuántos mililitros tiene?', correctAnswer: '2500 ml', options: ['2500 ml','250 ml','25000 ml','2000 ml'], explanation: '2.5 L × 1000 = 2500 ml.' },
]

export async function seedAll() {
  await db.transaction('rw', db.topics, db.lessons, db.exercises, async () => {
    if ((await db.topics.count()) === 0) await db.topics.bulkAdd(TOPICS)
    if ((await db.lessons.count()) === 0) await db.lessons.bulkAdd(LESSONS)
    if ((await db.exercises.count()) === 0) await db.exercises.bulkAdd(EXERCISES)
  })
}

// Keep backward compatibility
export async function seedTopics() {
  await seedAll()
}
