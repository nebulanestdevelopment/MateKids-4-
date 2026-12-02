/**
 * Valida si una respuesta dada es correcta para un ejercicio.
 * Normaliza espacios, mayúsculas y el símbolo de moneda C$.
 */
export function validateAnswer(given: string, correct: string): boolean {
  const normalize = (s: string) =>
    s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/c\$/gi, '').trim()

  if (normalize(given) === normalize(correct)) return true

  // Comparación numérica para respuestas que sólo contienen dígitos
  const gNum = parseFloat(given.replace(/[^\d.-]/g, ''))
  const cNum = parseFloat(correct.replace(/[^\d.-]/g, ''))
  if (!isNaN(gNum) && !isNaN(cNum)) return gNum === cNum

  return false
}

/**
 * Calcula el porcentaje de aciertos dado un arreglo de booleanos.
 */
export function calcAccuracy(results: boolean[]): number {
  if (results.length === 0) return 0
  const correct = results.filter(Boolean).length
  return Math.round((correct / results.length) * 100)
}

/**
 * Verifica que una multiplicación sea matemáticamente correcta.
 */
export function checkMultiplication(a: number, b: number, result: number): boolean {
  return a * b === result
}

/**
 * Verifica una división (con residuo opcional).
 */
export function checkDivision(dividend: number, divisor: number, quotient: number, remainder = 0): boolean {
  return divisor * quotient + remainder === dividend && remainder < divisor
}

/**
 * Para operaciones monetarias usa enteros (centavos) para evitar errores de punto flotante.
 */
export function moneyAdd(a: number, b: number): number {
  return Math.round(a * 100 + b * 100) / 100
}

export function moneySub(a: number, b: number): number {
  return Math.round(a * 100 - b * 100) / 100
}
