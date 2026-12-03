import { sc, tf, mc } from '../../dsl.mjs'
import { con, serie, logaritmo, exponencialCrecimiento, interesSimple, interesCompuesto, limite, limiteFactorizar, derivada, condicional, percentil, muestra, composicion, inversa, evaluarLineal } from './_gen.mjs'

export default {
  tema: 'Funciones, cálculo y probabilidad',
  summary: 'Funciones exponenciales y logarítmicas, matemática financiera, límites, derivadas, probabilidad condicional e inferencia estadística, con mirada a Saber 11.',
  description: 'Un curso para **11.º** que cierra la educación media: modelos **exponenciales y logarítmicos**, interés simple y compuesto, una introducción al **cálculo** (límites y derivadas) y probabilidad y estadística para interpretar información, como en la prueba de Matemáticas de Saber 11.',
  c: 'MAT-2',
  objectives: ['Usar funciones exponenciales y logarítmicas para modelar.', 'Calcular interés simple y compuesto.', 'Calcular límites sencillos y derivadas de polinomios.', 'Trabajar con funciones compuestas e inversas.', 'Calcular probabilidades condicionales e interpretar muestras.'],
  glossary: [
    ['logaritmo', 'Exponente al que hay que elevar la base para obtener un número: log₂ 8 = 3.'],
    ['interés compuesto', 'Interés que se suma al capital y también genera intereses.'],
    ['derivada', 'Razón de cambio instantánea de una función; pendiente de la recta tangente.'],
    ['probabilidad condicional', 'Probabilidad de un evento sabiendo que otro ya ocurrió: P(A | B).'],
  ],
  modules: [
    {
      key: 'exponencial-y-logaritmica',
      title: 'Exponenciales y logaritmos',
      lessons: [
        {
          key: 'crecimiento-exponencial',
          title: 'Crecimiento exponencial',
          md: `## Multiplicar en cada paso

Si una cantidad se **multiplica** por el mismo factor en cada periodo, crece de forma **exponencial**:

**f(t) = a · bᵗ**

- a: valor inicial · b: factor de crecimiento (b > 1 crece, 0 < b < 1 decrece).

Bacterias que se duplican cada hora desde 300: f(4) = 300 · 2⁴ = **4.800**.

Lo exponencial termina superando a cualquier crecimiento lineal.`,
          items: serie(exponencialCrecimiento),
        },
        {
          key: 'logaritmos',
          title: 'Logaritmos',
          md: `## La pregunta inversa

**log_b(x) = y** significa **bʸ = x**.

- log₂ 32 = 5, porque 2⁵ = 32.
- log₁₀ 1.000 = 3.

**Propiedades**: log(a·b) = log a + log b · log(a/b) = log a − log b · log(aⁿ) = n·log a.

Los logaritmos sirven para despejar exponentes: ¿en cuántas horas 300 bacterias llegan a 4.800? 2ᵗ = 16 → t = log₂ 16 = **4**.`,
          items: serie(logaritmo),
        },
      ],
      quiz: serie(exponencialCrecimiento, logaritmo),
    },
    {
      key: 'matematica-financiera',
      title: 'Matemática financiera',
      lessons: [
        {
          key: 'interes-simple',
          title: 'Interés simple',
          md: `## Solo sobre el capital

**I = C · i · t**

- C: capital · i: tasa (en decimal) · t: tiempo.

$2.000.000 al 5 % anual por 3 años: I = 2.000.000 × 0,05 × 3 = **$300.000**. Monto final: $2.300.000.

> Lee bien si la tasa es anual o mensual y usa el tiempo en la misma unidad.`,
          items: serie(interesSimple),
        },
        {
          key: 'interes-compuesto',
          title: 'Interés compuesto',
          md: `## Intereses sobre intereses

**M = C · (1 + i)ᵗ**

$1.000.000 al 10 % anual compuesto por 2 años: M = 1.000.000 × 1,1² = **$1.210.000** (con interés simple serían $1.200.000).

El interés compuesto es un **crecimiento exponencial**: es la base de los ahorros, los créditos y las tarjetas.

> Una deuda en tarjeta de crédito también crece así: ¡ojo con pagar solo el mínimo!`,
          items: serie(interesCompuesto, interesSimple),
        },
      ],
      quiz: serie(interesSimple, interesCompuesto),
    },
    {
      key: 'introduccion-al-calculo',
      title: 'Introducción al cálculo',
      lessons: [
        {
          key: 'limites',
          title: 'Límites',
          md: `## ¿A qué valor se acerca?

El límite de f(x) cuando x → a es el valor al que se **acerca** f(x) cuando x se acerca a a.

- En polinomios basta **reemplazar**: lím (x² + 1) cuando x → 3 = **10**.
- Si al reemplazar da 0/0, **factoriza y simplifica**: (x² − 9)/(x − 3) = x + 3 → cuando x → 3, el límite es **6**.`,
          items: serie(limite, limiteFactorizar),
        },
        {
          key: 'derivadas',
          title: 'La derivada',
          md: `## Razón de cambio instantánea

La derivada f′(x) es la **pendiente de la recta tangente** a la curva en cada punto.

**Reglas básicas**:
- (xⁿ)′ = n·xⁿ⁻¹
- (constante)′ = 0
- (a·f + b·g)′ = a·f′ + b·g′

f(x) = 3x² − 4x + 1 → f′(x) = **6x − 4** → en x = 2, la pendiente es 8.

Donde f′(x) = 0 puede haber un **máximo o mínimo**.`,
          items: serie(derivada),
        },
      ],
      quiz: serie(limite, limiteFactorizar, derivada),
    },
    {
      key: 'funciones',
      title: 'Composición e inversa',
      lessons: [
        {
          key: 'funcion-compuesta',
          title: 'Funciones compuestas',
          md: `## Una función dentro de otra

(f ∘ g)(x) = f(g(x)). El orden importa: en general f(g(x)) ≠ g(f(x)).

f(x) = x + 3 y g(x) = 2x:
- f(g(5)) = f(10) = **13**
- g(f(5)) = g(8) = **16**

Dominio y rango: el dominio son los valores de entrada permitidos (por ejemplo, en √x solo x ≥ 0).`,
          items: serie(composicion, evaluarLineal),
        },
        {
          key: 'funcion-inversa',
          title: 'Función inversa',
          md: `## Deshacer la función

La inversa f⁻¹ hace el camino contrario: si f(2) = 7, entonces f⁻¹(7) = 2.

Para hallarla: escribe y = f(x), **despeja x** e intercambia las letras.

f(x) = 3x − 6 → y = 3x − 6 → x = (y + 6)/3 → **f⁻¹(x) = (x + 6)/3**.

Solo tienen inversa las funciones **uno a uno** (cada y viene de un único x). La exponencial y el logaritmo son inversas entre sí.`,
          items: serie(inversa),
        },
      ],
      quiz: serie(composicion, inversa),
    },
    {
      key: 'probabilidad-y-estadistica',
      title: 'Probabilidad y estadística',
      lessons: [
        {
          key: 'probabilidad-condicional',
          title: 'Probabilidad condicional',
          md: `## Sabiendo que…

**P(A | B) = P(A y B) / P(B)**: la probabilidad de A cuando ya sabemos que ocurrió B.

En una tabla de doble entrada, P(A | B) se calcula mirando **solo la fila o columna de B** como nuevo total.

> Error frecuente: confundir P(A | B) con P(B | A). No es lo mismo "probabilidad de ser mujer dado que practica deporte" que "probabilidad de practicar deporte dado que es mujer".`,
          items: serie(condicional),
        },
        {
          key: 'muestras-y-percentiles',
          title: 'Muestras y percentiles',
          md: `## De la muestra a la población

Una **muestra aleatoria** permite estimar lo que pasa en toda la población: si 30 de 100 estudiantes encuestados leen cada semana, se estima que el **30 %** del colegio lo hace.

**Percentil**: el percentil 80 es el valor por debajo del cual está el 80 % de los datos. Los resultados de Saber 11 se informan también con percentiles.

> Una muestra **sesgada** (por ejemplo, solo encuestar en la biblioteca) lleva a conclusiones equivocadas.`,
          items: con([
            mc('Para estimar cuántos estudiantes de un colegio usan transporte público, ¿qué muestras serían adecuadas? (marca todas)', ['Estudiantes elegidos al azar de todos los cursos', 'Una muestra al azar de la lista completa de matrícula'], ['Solo los estudiantes que llegan en bus', 'Solo los amigos del encuestador'], 'Una buena muestra debe ser **aleatoria y representativa** de toda la población, no de un grupo particular.', { c: 'MAT-3' }),
          ], muestra, percentil),
        },
      ],
      quiz: serie(condicional, muestra, percentil),
    },
  ],
  final: con(
    [
      tf('Si una función tiene derivada cero en un punto, la recta tangente en ese punto es horizontal.', true, 'f′(a) es la pendiente de la tangente; si vale 0, la tangente es **horizontal**.', { c: 'MAT-3' }),
      sc('Un banco ofrece 10 % anual simple y otro 10 % anual compuesto. A 5 años, con el mismo capital, ¿cuál da más dinero?', ['El compuesto', 'El simple', 'Dan exactamente lo mismo', 'Depende del capital'], 'El compuesto genera intereses sobre los intereses: 1,1⁵ ≈ 1,61 frente a 1 + 0,5 = 1,5. Da más el **compuesto**.', { c: 'MAT-3' }),
    ],
    exponencialCrecimiento, logaritmo, interesSimple, interesCompuesto, limite, limiteFactorizar, derivada, composicion, inversa, condicional, muestra, percentil, logaritmo, derivada,
  ),
}
