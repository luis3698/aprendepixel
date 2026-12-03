/**
 * Simulacros de Saber 11 con la cantidad de preguntas del examen real (Guía de orientación Saber 11, ICFES 2026,
 * cuadernillo estándar): Lectura Crítica 41, Matemáticas 50, Sociales y Ciudadanas 50, Ciencias Naturales 58 e
 * Inglés 55 = 254 preguntas, en dos sesiones de 4 h 30 min.
 *
 * - Simulacros por área (formulario A): una prueba completa de cada área.
 * - Simulacro completo (formulario B, preguntas distintas): dividido en las dos sesiones del examen real.
 *   Sesión 1: Matemáticas 25, Lectura Crítica 41, Sociales 25, Ciencias 29 (120).
 *   Sesión 2: Matemáticas 25, Sociales 25, Ciencias 29, Inglés 55 (134).
 */
import { minutosPara } from './_comun.mjs'
import { CIENCIAS_A, CIENCIAS_B } from './_ciencias.mjs'
import { INGLES_A, INGLES_B } from './_ingles.mjs'
import { LECTURA_A, LECTURA_B } from './_lectura.mjs'
import { MATEMATICAS_A, MATEMATICAS_B } from './_matematicas.mjs'
import { SOCIALES_A, SOCIALES_B } from './_sociales.mjs'

const AVISO = '**Importante:** es un simulacro de práctica creado por AprendePixel. No usa preguntas del ICFES, no usa su escala de puntaje y **no predice tu resultado oficial**. Al terminar verás tus aciertos por competencia y la explicación de cada pregunta.'

function porArea(key, area, preguntas, detalle) {
  const min = minutosPara(preguntas.length)
  return {
    key,
    type: 'mock_exam',
    title: `Simulacro Saber 11 · ${area}`,
    description: `${preguntas.length} preguntas, **la misma cantidad que la prueba de ${area} del examen real**, con ${min} minutos (el ritmo aproximado del examen: unos 2 minutos por pregunta). ${detalle}\n\n${AVISO}`,
    minGrade: 10,
    maxGrade: 11,
    timeLimitSeconds: min * 60,
    passingScorePct: 0,
    esperadas: preguntas.length,
    questions: preguntas,
  }
}

const MAT_B1 = MATEMATICAS_B.slice(0, 25)
const MAT_B2 = MATEMATICAS_B.slice(25)
const SOC_B1 = SOCIALES_B.slice(0, 25)
const SOC_B2 = SOCIALES_B.slice(25)
const CN_B1 = CIENCIAS_B.slice(0, 29)
const CN_B2 = CIENCIAS_B.slice(29)

export default [
  porArea('saber11-lectura-1', 'Lectura Crítica', LECTURA_A, 'Incluye textos literarios, filosóficos, informativos y discontinuos (tablas), y dos textos con posturas opuestas.'),
  porArea('saber11-matematicas-1', 'Matemáticas', MATEMATICAS_A, 'Incluye situaciones con tablas y gráficas, problemas de álgebra, geometría, estadística y probabilidad, y preguntas de argumentación.'),
  porArea('saber11-sociales-1', 'Sociales y Ciudadanas', SOCIALES_A, 'Incluye casos con varios actores, fuentes históricas y preguntas sobre la Constitución y la organización del Estado.'),
  porArea('saber11-ciencias-1', 'Ciencias Naturales', CIENCIAS_A, 'Incluye experimentos con tablas de datos (indagación), y preguntas de biología, química, física y ciencia, tecnología y sociedad.'),
  porArea('saber11-ingles-1', 'Inglés', INGLES_A, 'Sigue las 7 partes de la prueba: definiciones, avisos, conversaciones, textos para completar y comprensión de lectura.'),
  {
    key: 'simulacro-saber11-sesion-1',
    type: 'mock_exam',
    title: 'Simulacro completo Saber 11 · Sesión 1',
    description: `**Primera sesión** del simulacro completo, con la estructura del examen real: **120 preguntas en 4 h 30 min** — Matemáticas (25), Lectura Crítica (41), Sociales y Ciudadanas (25) y Ciencias Naturales (29). La segunda sesión completa las 254 preguntas del examen.\n\n${AVISO}`,
    minGrade: 10,
    maxGrade: 11,
    timeLimitSeconds: 16_200,
    passingScorePct: 0,
    esperadas: 120,
    questions: [...MAT_B1, ...LECTURA_B, ...SOC_B1, ...CN_B1],
  },
  {
    key: 'simulacro-saber11-sesion-2',
    type: 'mock_exam',
    title: 'Simulacro completo Saber 11 · Sesión 2',
    description: `**Segunda sesión** del simulacro completo, con la estructura del examen real: **134 preguntas en 4 h 30 min** — Matemáticas (25), Sociales y Ciudadanas (25), Ciencias Naturales (29) e Inglés (55). Junto con la primera sesión suma las 254 preguntas del examen.\n\n${AVISO}`,
    minGrade: 10,
    maxGrade: 11,
    timeLimitSeconds: 16_200,
    passingScorePct: 0,
    esperadas: 134,
    questions: [...MAT_B2, ...SOC_B2, ...CN_B2, ...INGLES_B],
  },
]
