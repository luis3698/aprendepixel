import { sc, tf } from '../../dsl.mjs'
import { con, serie, pendiente, evaluarLineal, tarifaLineal, sistema2x2, cuadratica, exponentes, raices, semejanza, sucesionAritmetica, sucesionGeometrica, probabilidadDado, condicional } from './_gen.mjs'

export default {
  tema: 'Funciones y ecuaciones',
  summary: 'Función lineal, sistemas de ecuaciones 2×2, ecuación cuadrática, potencias y raíces, semejanza, sucesiones y probabilidad.',
  description: 'Un curso para **9.º** centrado en el concepto de **función** y en los modelos que usarás en la media: rectas, sistemas de ecuaciones, ecuaciones cuadráticas y sucesiones. Incluye semejanza de triángulos y probabilidad.',
  c: 'MAT-2',
  objectives: ['Interpretar la pendiente y el intercepto de una función lineal.', 'Resolver sistemas de dos ecuaciones lineales.', 'Resolver ecuaciones cuadráticas por factorización.', 'Usar propiedades de potencias y semejanza de triángulos.', 'Reconocer sucesiones aritméticas y geométricas.'],
  glossary: [
    ['función', 'Relación que asigna a cada valor de x exactamente un valor de y.'],
    ['pendiente', 'Cuánto cambia y por cada unidad que aumenta x.'],
    ['sistema de ecuaciones', 'Varias ecuaciones que deben cumplirse al mismo tiempo.'],
    ['triángulos semejantes', 'Triángulos con la misma forma: ángulos iguales y lados proporcionales.'],
  ],
  modules: [
    {
      key: 'funcion-lineal',
      title: 'La función lineal',
      lessons: [
        {
          key: 'pendiente-e-intercepto',
          title: 'Pendiente e intercepto',
          md: `## y = mx + b

- **m (pendiente)**: cuánto sube (o baja) y cuando x aumenta 1.
- **b (intercepto)**: dónde corta la recta al eje y (cuando x = 0).

Con dos puntos (x₁, y₁) y (x₂, y₂):

**m = (y₂ − y₁) / (x₂ − x₁)**

Entre (1, 3) y (4, 9): m = (9 − 3)/(4 − 1) = **2**.

Si m > 0 la recta **sube**; si m < 0, **baja**; si m = 0, es horizontal.`,
          items: serie(pendiente, evaluarLineal),
        },
        {
          key: 'modelos-lineales',
          title: 'Modelos lineales',
          md: `## Situaciones que crecen a ritmo constante

Un plan de celular cuesta $20.000 fijos más $100 por cada mensaje: **C(x) = 20.000 + 100x**.

- La parte **fija** es el intercepto (b = 20.000).
- El **costo por unidad** es la pendiente (m = 100).

Para 50 mensajes: C(50) = 20.000 + 5.000 = **$25.000**.`,
          items: serie(tarifaLineal, evaluarLineal),
        },
      ],
      quiz: serie(pendiente, evaluarLineal, tarifaLineal),
    },
    {
      key: 'sistemas-de-ecuaciones',
      title: 'Sistemas de ecuaciones',
      lessons: [
        {
          key: 'metodos-de-solucion',
          title: 'Sustitución y eliminación',
          md: `## Dos incógnitas, dos ecuaciones

x + y = 10
x − y = 4

**Eliminación**: suma las ecuaciones → 2x = 14 → **x = 7**; luego y = 10 − 7 = **3**.

**Sustitución**: despeja x = 10 − y y reemplaza en la otra: (10 − y) − y = 4 → y = 3.

Gráficamente, la solución es el **punto donde se cortan** las dos rectas.`,
          items: serie(sistema2x2),
        },
        {
          key: 'problemas-con-sistemas',
          title: 'Problemas con sistemas',
          md: `## Plantear el sistema

"En una tienda, 2 empanadas y 1 jugo cuestan $7.000; 1 empanada y 2 jugos cuestan $8.000."

- e: precio de la empanada · j: precio del jugo
- 2e + j = 7.000
- e + 2j = 8.000

Resolviendo: e = $2.000 y j = $3.000. ¡Comprueba en ambas ecuaciones!`,
          items: con([
            sc('En una granja hay gallinas y vacas: 20 cabezas y 56 patas. Si g son las gallinas y v las vacas, ¿qué sistema sirve?', ['g + v = 20 y 2g + 4v = 56', 'g + v = 56 y 2g + 4v = 20', 'g + v = 20 y 4g + 2v = 56', '2g + v = 20 y g + 4v = 56'], 'Cada animal tiene una cabeza (**g + v = 20**); las gallinas 2 patas y las vacas 4 (**2g + 4v = 56**). Solución: 12 gallinas y 8 vacas.', { c: 'MAT-1' }),
          ], sistema2x2),
        },
      ],
      quiz: serie(sistema2x2),
    },
    {
      key: 'cuadratica-y-potencias',
      title: 'Ecuación cuadrática y potencias',
      lessons: [
        {
          key: 'ecuacion-cuadratica',
          title: 'Ecuación cuadrática',
          md: `## ax² + bx + c = 0

**Por factorización**: x² − 5x + 6 = 0 → busca dos números que multiplicados den 6 y sumados −5: −2 y −3.

(x − 2)(x − 3) = 0 → **x = 2** o **x = 3**

**Fórmula general** (sirve siempre):

x = (−b ± √(b² − 4ac)) / 2a

El **discriminante** b² − 4ac dice cuántas soluciones reales hay: positivo → 2; cero → 1; negativo → ninguna.`,
          items: serie(cuadratica),
        },
        {
          key: 'potencias-y-radicales',
          title: 'Propiedades de las potencias',
          md: `## Reglas

- aᵐ · aⁿ = aᵐ⁺ⁿ
- aᵐ ÷ aⁿ = aᵐ⁻ⁿ
- (aᵐ)ⁿ = aᵐ·ⁿ
- a⁰ = 1 · a⁻ⁿ = 1/aⁿ

Ejemplo: 2⁵ · 2³ ÷ 2⁶ = 2⁵⁺³⁻⁶ = **2²** = 4.

La raíz es una potencia fraccionaria: √a = a^(1/2).`,
          items: serie(exponentes, raices),
        },
      ],
      quiz: serie(cuadratica, exponentes, cuadratica),
    },
    {
      key: 'semejanza-y-sucesiones',
      title: 'Semejanza y sucesiones',
      lessons: [
        {
          key: 'semejanza-de-triangulos',
          title: 'Triángulos semejantes',
          md: `## Misma forma, distinto tamaño

Dos triángulos son **semejantes** si sus ángulos son iguales; entonces sus lados son **proporcionales**.

**Teorema de Tales (sombras)**: un palo de 2 m da una sombra de 3 m; a la misma hora un edificio da una sombra de 30 m. Como los rayos del Sol llegan paralelos:

2/3 = h/30 → **h = 20 m**`,
          items: serie(semejanza),
        },
        {
          key: 'sucesiones',
          title: 'Sucesiones',
          md: `## Patrones con fórmula

**Aritmética** (se suma siempre lo mismo, d): 4, 7, 10, 13… → aₙ = a₁ + (n − 1)d. El término 20: 4 + 19·3 = **61**.

**Geométrica** (se multiplica siempre por lo mismo, r): 3, 6, 12, 24… → aₙ = a₁·rⁿ⁻¹. El término 6: 3·2⁵ = **96**.

Las aritméticas crecen de forma **lineal**; las geométricas, de forma **exponencial**.`,
          items: serie(sucesionAritmetica, sucesionGeometrica),
        },
      ],
      quiz: serie(semejanza, sucesionAritmetica, sucesionGeometrica),
    },
    {
      key: 'probabilidad',
      title: 'Probabilidad',
      lessons: [
        {
          key: 'eventos',
          title: 'Eventos y probabilidad',
          md: `## Complemento

La probabilidad de que **no** ocurra un evento es 1 − P(A).

Si la probabilidad de lluvia es 0,3, la de que no llueva es **0,7**.

**Eventos independientes**: la probabilidad de que ocurran ambos es el producto. Sacar cara dos veces seguidas: 1/2 × 1/2 = **1/4**.`,
          items: serie(probabilidadDado),
        },
        {
          key: 'tablas-de-contingencia',
          title: 'Tablas de doble entrada',
          md: `## Probabilidad con tablas

|  | Deporte | No deporte | Total |
|---|---|---|---|
| Hombres | 12 | 8 | 20 |
| Mujeres | 15 | 5 | 20 |
| Total | 27 | 13 | 40 |

- P(practica deporte) = 27/40
- P(mujer **dado que** practica deporte) = 15/27 = **5/9** → se mira solo la columna "Deporte".

Leer bien **cuál es el total** de referencia es la clave.`,
          items: serie(condicional, probabilidadDado),
        },
      ],
      quiz: serie(condicional, probabilidadDado, condicional),
    },
  ],
  final: con(
    [
      tf('Si la pendiente de una recta es negativa, la recta baja de izquierda a derecha.', true, 'm < 0 significa que y **disminuye** cuando x aumenta: la recta baja.', { c: 'MAT-3' }),
      sc('Una ecuación cuadrática tiene discriminante b² − 4ac = −16. ¿Qué se puede concluir?', ['No tiene soluciones reales', 'Tiene dos soluciones reales', 'Tiene una sola solución real', 'Su solución es x = −16'], 'Con discriminante negativo, √(b² − 4ac) no es real: **no hay soluciones reales**.', { c: 'MAT-3' }),
    ],
    pendiente, evaluarLineal, tarifaLineal, sistema2x2, cuadratica, exponentes, semejanza, sucesionAritmetica, sucesionGeometrica, probabilidadDado, condicional, raices,
  ),
}
