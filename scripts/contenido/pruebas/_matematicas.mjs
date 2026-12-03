/** Matemáticas (50 preguntas por formulario). Competencias: MAT-1 34 %, MAT-2 43 %, MAT-3 23 % (Guía Saber 11). */
import { num, rng, sc, tf } from '../dsl.mjs'
import * as G from '../cursos/matematicas/_gen.mjs'
import { bloque, conClaves, reusar } from './_comun.mjs'

const M1 = { c: 'MAT-1' }
const M2 = { c: 'MAT-2' }
const M3 = { c: 'MAT-3' }

/** n actividades generadas (respuesta calculada) con claves estables. */
const gen = (prefijo, n, ...gens) => conClaves(prefijo, G.serie(...gens)(rng(prefijo), n))

/* ───────────── Formulario A ───────────── */

const planes = `> Una empresa de internet ofrece tres planes mensuales:
>
> | Plan | Cargo fijo | Costo por cada GB adicional (después de 10 GB incluidos) |
> |---|---|---|
> | Básico | $25.000 | $4.000 |
> | Medio | $40.000 | $2.000 |
> | Ilimitado | $70.000 | $0 |`

const notas = `> Las notas finales (de 1 a 5) de dos cursos de grado 11 fueron:
>
> | Curso | Notas |
> |---|---|
> | 11-A | 3,0 · 3,5 · 3,5 · 4,0 · 4,0 · 4,5 · 4,5 |
> | 11-B | 1,5 · 2,0 · 4,0 · 4,5 · 5,0 · 5,0 · 5,0 |`

const reciclaje = `> En una encuesta a 400 hogares de un municipio se preguntó qué hacen con los residuos:
>
> | Respuesta | Hogares |
> |---|---|
> | Separan siempre | 120 |
> | Separan a veces | 160 |
> | Nunca separan | 100 |
> | No responde | 20 |`

const terreno = `> Un terreno rectangular mide 40 m de largo y 30 m de ancho. Se quiere construir un camino recto de una esquina a la esquina opuesta y cercar todo el borde con 3 hilos de alambre.`

const A = [
  ...reusar('saber11-matematicas-1', ['m1-interes', 'm2-pendiente', 'm3-circulo', 'm4-obreros', 'm5-estrato', 'm6-cine', 'm7-azar', 'm8-escala']),
  ...conClaves('mta-planes', bloque(planes, [
    sc('Una persona usa 15 GB al mes. ¿Cuánto paga con el plan Básico?', ['$45.000', '$25.000', '$60.000', '$40.000'], '5 GB adicionales × $4.000 = $20.000; total **$45.000**.', M2),
    sc('¿Para cuántos GB de consumo mensual cuestan lo mismo el plan Básico y el Medio?', ['17,5 GB', '10 GB', '15 GB', '20 GB'], '25.000 + 4.000(x−10) = 40.000 + 2.000(x−10) → x − 10 = 7,5 → **17,5 GB**.', M2),
    sc('¿A partir de qué consumo el plan Ilimitado es más barato que el Medio?', ['Más de 25 GB', 'Más de 10 GB', 'Más de 15 GB', 'Nunca'], '40.000 + 2.000(x−10) > 70.000 → x − 10 > 15 → **x > 25 GB**.', M3),
    sc('¿Cuál gráfica representaría mejor el costo del plan Ilimitado según el consumo?', ['Una recta horizontal', 'Una recta que sube', 'Una curva que baja', 'Una parábola'], 'El costo es constante: **recta horizontal**.', M1),
  ])),
  ...conClaves('mta-notas', bloque(notas, [
    sc('¿Cuál es la mediana de las notas del curso 11-B?', ['4,5', '4,0', '3,9', '5,0'], 'Ordenadas, el dato central (4.º de 7) es **4,5**.', M1),
    sc('¿Cuál es el promedio del curso 11-A?', ['3,857 aproximadamente', '4,0', '3,5', '4,5'], 'Suma 27 ÷ 7 ≈ **3,86**.', M2),
    sc('¿Qué curso tiene notas más dispersas?', ['11-B, porque su rango es 3,5', '11-A, porque su rango es 1,5', 'Ambos tienen la misma dispersión', 'No se puede saber'], 'Rango 11-B = 5,0 − 1,5 = 3,5; 11-A = 1,5.', M1),
    sc('Un estudiante afirma: "11-B es mejor curso porque tiene más notas de 5,0". ¿Qué se puede decir de este argumento?', ['Es incompleto: 11-B también tiene las notas más bajas y mayor dispersión', 'Es correcto sin discusión', 'Es falso porque 11-A tiene más cincos', 'No tiene relación con los datos'], 'Mira solo una parte de los datos.', M3),
  ])),
  ...conClaves('mta-reciclaje', bloque(reciclaje, [
    sc('¿Qué porcentaje de los hogares separa siempre los residuos?', ['30 %', '12 %', '40 %', '25 %'], '120/400 = **30 %**.', M1),
    sc('¿Qué fracción de los hogares separa al menos a veces?', ['7/10', '3/10', '2/5', '1/4'], '(120 + 160)/400 = 280/400 = **7/10**.', M2),
    sc('En un diagrama circular, ¿qué ángulo corresponde a "Nunca separan"?', ['90°', '100°', '25°', '45°'], '100/400 = 1/4 de 360° = **90°**.', M2),
    sc('El alcalde dice: "La mayoría de los hogares nunca separa". Esta afirmación es:', ['Falsa, porque solo el 25 % nunca separa', 'Verdadera, porque 100 es un número grande', 'Verdadera, porque 20 no respondieron', 'Imposible de evaluar'], '100 de 400 = 25 %, no la mayoría.', M3),
  ])),
  ...conClaves('mta-terreno', bloque(terreno, [
    num('¿Cuántos metros mide el camino diagonal?', 50, '√(40² + 30²) = √2.500 = **50 m**.', { ...M2, unit: 'm' }),
    num('¿Cuántos metros de alambre se necesitan para cercar el terreno con 3 hilos?', 420, 'Perímetro 140 m × 3 = **420 m**.', { ...M2, unit: 'm' }),
    num('¿Cuál es el área del terreno en metros cuadrados?', 1200, '40 × 30 = **1.200 m²**.', { ...M1, unit: 'm²' }),
  ])),
  ...conClaves('mta-arg', [
    sc('Un estudiante afirma: "Si duplico el lado de un cuadrado, su área también se duplica". ¿Es correcto?', ['No, el área se cuadruplica', 'Sí, se duplica', 'No, se triplica', 'Sí, porque el lado y el área son proporcionales'], '(2L)² = 4L²: se **cuadruplica**.', M3),
    sc('Una tienda anuncia: "Descuento del 20 % y luego otro 20 % adicional: ¡40 % menos!". ¿Es correcto el anuncio?', ['No, el descuento total es 36 %', 'Sí, es 40 %', 'No, es 20 %', 'No, es 44 %'], '0,8 × 0,8 = 0,64 → descuento **36 %**.', M3),
    tf('Si la probabilidad de lluvia es 0,3 cada día de forma independiente, la probabilidad de que llueva dos días seguidos es 0,6.', false, 'Eventos independientes: 0,3 × 0,3 = **0,09**.', M3),
    sc('Para comprobar que "todo número par mayor que 2 es la suma de dos primos", un estudiante revisa 10 casos y concluye que es verdad para todos los pares. ¿Qué se puede decir?', ['Unos casos no demuestran la afirmación para todos los números', 'La demostración es completa', 'La afirmación es falsa', 'Debió revisar solo 2 casos'], 'Verificar casos **no es** una demostración general.', M3),
  ]),
  ...gen('mta-gen', 23, G.pendiente, G.mediana, G.frecuenciaRelativa, G.rango, G.circunferencia, G.gradosRadianes, G.coordenadas, G.leerBarras, G.moda, G.tarifaLineal, G.sistema2x2, G.cuadratica, G.descuento, G.proporcionInversa, G.pitagoras, G.trigRazon, G.condicional, G.combinaciones, G.interesCompuesto, G.logaritmo, G.semejanza, G.probabilidadDado, G.percentil),
]

/* ───────────── Formulario B ───────────── */

const ventas = `> Una tienda escolar registró sus ventas de jugos durante cinco semanas:
>
> | Semana | 1 | 2 | 3 | 4 | 5 |
> |---|---|---|---|---|---|
> | Jugos vendidos | 120 | 150 | 180 | 210 | 240 |`

const tanques = `> Dos tanques se llenan con agua. El tanque A tiene 200 L y recibe 30 L por minuto. El tanque B está vacío y recibe 50 L por minuto. Ambos tienen capacidad de 2.000 L.`

const urna = `> En una urna hay 4 balotas rojas, 6 azules y 2 verdes, todas del mismo tamaño. Se saca una balota al azar.`

const rampa = `> Una rampa de acceso para sillas de ruedas debe subir 60 cm de altura. La norma recomienda que la pendiente no supere el 8 % (8 cm de altura por cada 100 cm de distancia horizontal).`

const B = [
  ...reusar('simulacro-saber11-1', ['m1-promedio', 'm2-fraccion', 'm3-argumento', 'm4-tanque', 'm5-probabilidad'], { 'm1-promedio': 3 }),
  ...reusar('simulacro-saber11-2', ['m1-planes', 'm2-tanque', 'm3-mediana', 'm4-deportes', 'm5-aumento']),
  ...conClaves('mtb-ventas', bloque(ventas, [
    sc('¿Qué tipo de crecimiento muestran las ventas?', ['Lineal: aumentan 30 jugos cada semana', 'Exponencial', 'Decreciente', 'Constante'], 'La diferencia es siempre **30**.', M1),
    sc('Si la tendencia continúa, ¿cuántos jugos se venderán en la semana 8?', ['330', '300', '270', '360'], '240 + 3 × 30 = **330**.', M2),
    sc('¿Qué expresión da las ventas V en la semana s?', ['V = 30s + 90', 'V = 120s', 'V = 30s', 'V = 90s + 30'], 'Para s = 1: 30 + 90 = 120 ✔.', M2),
    sc('Un estudiante dice: "En 20 semanas venderán 2.400 jugos por semana". ¿Es correcto según el modelo?', ['No, según el modelo serían 690', 'Sí, porque 120 × 20 = 2.400', 'Sí, el modelo lo predice', 'No se puede calcular'], 'V(20) = 30(20) + 90 = **690**.', M3),
  ])),
  ...conClaves('mtb-tanques', bloque(tanques, [
    num('¿Después de cuántos minutos tendrán ambos tanques la misma cantidad de agua?', 10, '200 + 30t = 50t → 20t = 200 → **t = 10**.', { ...M2, unit: 'min' }),
    num('¿Cuántos litros tiene el tanque A después de 20 minutos?', 800, '200 + 30 × 20 = **800 L**.', { ...M2, unit: 'L' }),
    sc('¿Cuál tanque se llena primero?', ['El tanque B, en 40 minutos', 'El tanque A, en 60 minutos', 'Ambos al tiempo', 'El tanque A, en 40 minutos'], 'A: (2.000−200)/30 = 60 min; B: 2.000/50 = **40 min**.', M3),
    sc('¿Qué representa la pendiente de la recta del tanque B en una gráfica de litros contra minutos?', ['Los 50 litros que recibe por minuto', 'La capacidad del tanque', 'El tiempo de llenado', 'El agua inicial'], 'La pendiente es la **tasa de llenado**.', M1),
  ])),
  ...conClaves('mtb-urna', bloque(urna, [
    sc('¿Cuál es la probabilidad de sacar una balota azul?', ['1/2', '1/6', '6/10', '1/3'], '6/12 = **1/2**.', M2),
    sc('¿Cuál es la probabilidad de que la balota NO sea roja?', ['2/3', '1/3', '4/12', '1/2'], '8/12 = **2/3**.', M2),
    sc('Si se sacan dos balotas con reposición, ¿cuál es la probabilidad de que ambas sean verdes?', ['1/36', '1/6', '2/12', '1/12'], '(2/12)² = (1/6)² = **1/36**.', M2),
    tf('Si se agregan 2 balotas verdes, la probabilidad de sacar verde se duplica.', false, 'Pasa de 2/12 a 4/14 = 2/7 ≈ 0,29, que **no** es el doble de 1/6 ≈ 0,17 (sería 0,33).', M3),
  ])),
  ...conClaves('mtb-rampa', bloque(rampa, [
    num('¿Cuál es la distancia horizontal mínima que debe tener la rampa?', 750, '60 / 0,08 = **750 cm** (7,5 m).', { ...M2, unit: 'cm' }),
    sc('Una rampa sube 60 cm en 500 cm horizontales. ¿Cumple la norma?', ['No, su pendiente es 12 %', 'Sí, su pendiente es 8 %', 'Sí, su pendiente es 5 %', 'No se puede saber'], '60/500 = 0,12 = **12 %** > 8 %.', M3),
    sc('¿Qué significa una pendiente del 8 %?', ['Que sube 8 cm por cada 100 cm horizontales', 'Que mide 8 metros', 'Que tiene un ángulo de 8°', 'Que sube 8 cm en total'], 'Así se define la pendiente en **porcentaje**.', M1),
  ])),
  ...conClaves('mtb-arg', [
    sc('Un estudiante dice: "Como el precio subió 50 % y luego bajó 50 %, volvió al precio original". ¿Es correcto?', ['No, quedó en el 75 % del original', 'Sí, volvió al original', 'No, quedó más caro', 'Sí, porque 50 − 50 = 0'], '1,5 × 0,5 = **0,75**.', M3),
    sc('Se lanza una moneda 5 veces y sale cara todas las veces. Alguien afirma: "La próxima vez seguro saldrá sello". ¿Qué se puede decir?', ['Es falso: cada lanzamiento es independiente y la probabilidad sigue siendo 1/2', 'Es verdadero', 'La probabilidad de sello ahora es 5/6', 'La moneda dejó de ser justa'], 'Es la **falacia del jugador**.', M3),
    sc('Un mapa a escala 1:100.000 muestra dos pueblos separados 6 cm. Un estudiante dice que la distancia real es 60 km. ¿Es correcto?', ['No, es 6 km', 'Sí, es 60 km', 'No, es 600 m', 'No, es 0,6 km'], '6 cm × 100.000 = 600.000 cm = **6 km**.', M3),
    tf('Si a + b = 10 y a − b = 4, entonces a = 7.', true, 'Sumando: 2a = 14 → **a = 7**.', M2),
  ]),
  ...gen('mtb-gen', 21, G.pendiente, G.circunferencia, G.rango, G.mediana, G.frecuenciaRelativa, G.gradosRadianes, G.compararDecimales, G.construirBarra, G.evaluarLineal, G.ecuacionParentesis, G.cuadratica, G.aumento, G.volumenCilindro, G.alturaTrig, G.desviacion, G.interesSimple, G.exponencialCrecimiento, G.muestra, G.sucesionGeometrica, G.mcmGen, G.promedio(5, 50)),
]

export const MATEMATICAS_A = A
export const MATEMATICAS_B = B
