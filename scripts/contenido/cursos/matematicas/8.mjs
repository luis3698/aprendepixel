import { sc, tf } from '../../dsl.mjs'
import { con, serie, evaluarExpresion, terminosSemejantes, productoNotable, diferenciaCuadrados, factorComun, ecuacionParentesis, ecuacion1, pitagoras, volumenPrisma, volumenCilindro, probabilidadDado, frecuenciaRelativa, mediana } from './_gen.mjs'

export default {
  tema: 'Álgebra y geometría',
  summary: 'Expresiones algebraicas, productos notables, factorización, ecuaciones con paréntesis, teorema de Pitágoras, volúmenes y probabilidad.',
  description: 'Un curso para **8.º** que entra de lleno en el **álgebra**: reducir y evaluar expresiones, desarrollar productos notables, factorizar y resolver ecuaciones. En geometría, el teorema de Pitágoras y el volumen de prismas y cilindros.',
  c: 'MAT-2',
  objectives: ['Evaluar y reducir expresiones algebraicas.', 'Desarrollar productos notables y factorizar.', 'Resolver ecuaciones lineales con paréntesis.', 'Aplicar el teorema de Pitágoras.', 'Calcular volúmenes y probabilidades.'],
  glossary: [
    ['término semejante', 'Términos con la misma parte literal: 3x y −5x.'],
    ['factorizar', 'Escribir una expresión como producto de factores.'],
    ['hipotenusa', 'Lado opuesto al ángulo recto en un triángulo rectángulo.'],
    ['espacio muestral', 'Conjunto de todos los resultados posibles de un experimento.'],
  ],
  modules: [
    {
      key: 'expresiones-algebraicas',
      title: 'Expresiones algebraicas',
      lessons: [
        {
          key: 'evaluar-expresiones',
          title: 'Evaluar expresiones',
          md: `## Letras que representan números

En **3x² − 2x**, la letra x representa un número. **Evaluar** es reemplazarla:

Si x = −2: 3(−2)² − 2(−2) = 3(4) + 4 = **16**

**Orden de las operaciones**: paréntesis → potencias → multiplicaciones y divisiones → sumas y restas.

> Usa paréntesis al reemplazar números negativos: (−2)² = 4, pero −2² = −4.`,
          items: serie(evaluarExpresion),
        },
        {
          key: 'terminos-semejantes',
          title: 'Reducir términos semejantes',
          md: `## Sumar lo que se parece

Solo se suman términos con la **misma parte literal** (mismas letras y exponentes):

5x + 3y − 2x + y = (5 − 2)x + (3 + 1)y = **3x + 4y**

- 4x² y 4x **no** son semejantes (distinto exponente).
- 2ab y −7ab **sí** lo son: 2ab − 7ab = −5ab.`,
          items: serie(terminosSemejantes, evaluarExpresion),
        },
      ],
      quiz: serie(evaluarExpresion, terminosSemejantes),
    },
    {
      key: 'productos-y-factorizacion',
      title: 'Productos notables y factorización',
      lessons: [
        {
          key: 'productos-notables',
          title: 'Productos notables',
          md: `## Fórmulas que ahorran tiempo

- **Cuadrado de una suma**: (a + b)² = a² + 2ab + b²
- **Cuadrado de una diferencia**: (a − b)² = a² − 2ab + b²
- **Suma por diferencia**: (a + b)(a − b) = a² − b²

Ejemplo: (x + 5)² = x² + 10x + 25.

> Error común: (x + 5)² **no** es x² + 25. Falta el término 2ab = 10x.`,
          items: serie(productoNotable),
        },
        {
          key: 'factorizacion',
          title: 'Factorizar',
          md: `## El camino de regreso

**Factor común**: 6x² + 9x = **3x(2x + 3)** (3x divide a ambos términos).

**Diferencia de cuadrados**: x² − 49 = **(x + 7)(x − 7)**.

**Trinomio cuadrado perfecto**: x² + 6x + 9 = **(x + 3)²**.

> Comprueba multiplicando: si al desarrollar vuelves a la expresión original, factorizaste bien.`,
          items: serie(factorComun, diferenciaCuadrados),
        },
      ],
      quiz: serie(productoNotable, factorComun, diferenciaCuadrados),
    },
    {
      key: 'ecuaciones-lineales',
      title: 'Ecuaciones lineales',
      lessons: [
        {
          key: 'ecuaciones-con-parentesis',
          title: 'Ecuaciones con paréntesis',
          md: `## Paso a paso

**4(x − 2) + 3 = 23**

1. Propiedad distributiva: 4x − 8 + 3 = 23
2. Reduce: 4x − 5 = 23
3. Suma 5: 4x = 28
4. Divide entre 4: **x = 7**

Comprueba: 4(7 − 2) + 3 = 20 + 3 = 23 ✔`,
          items: serie(ecuacionParentesis),
        },
        {
          key: 'problemas-con-ecuaciones',
          title: 'Problemas con ecuaciones',
          md: `## Plantear y resolver

"La edad de Ana es el triple de la de su hermano. Juntos suman 48 años."

- Hermano: x · Ana: 3x
- x + 3x = 48 → 4x = 48 → **x = 12**. Ana tiene **36**.

Pasos: 1) nombra la incógnita, 2) traduce el texto, 3) resuelve, 4) **responde la pregunta** y comprueba.`,
          items: con([
            sc('Un rectángulo tiene un largo que es 5 cm mayor que su ancho y su perímetro es 50 cm. Si x es el ancho, ¿qué ecuación sirve?', ['2x + 2(x + 5) = 50', 'x + (x + 5) = 50', 'x(x + 5) = 50', '2x + 5 = 50'], 'Perímetro = 2·ancho + 2·largo = **2x + 2(x + 5) = 50** → x = 10 cm.', { c: 'MAT-1' }),
          ], ecuacion1, ecuacionParentesis),
        },
      ],
      quiz: serie(ecuacionParentesis, ecuacion1),
    },
    {
      key: 'pitagoras-y-volumen',
      title: 'Pitágoras y volúmenes',
      lessons: [
        {
          key: 'teorema-de-pitagoras',
          title: 'Teorema de Pitágoras',
          md: `## Solo en triángulos rectángulos

**c² = a² + b²**, donde c es la **hipotenusa** (el lado más largo, opuesto al ángulo recto) y a, b son los **catetos**.

- Catetos 6 y 8: c² = 36 + 64 = 100 → **c = 10**
- Hipotenusa 13 y un cateto 5: b² = 169 − 25 = 144 → **b = 12**

Sirve para calcular distancias, alturas de escaleras, diagonales de pantallas y más.`,
          items: serie(pitagoras),
        },
        {
          key: 'volumen-prismas-cilindros',
          title: 'Volumen de prismas y cilindros',
          md: `## Base por altura

Para prismas y cilindros: **V = área de la base × altura**.

- **Prisma rectangular**: V = largo × ancho × alto.
- **Cilindro**: la base es un círculo → V = π r² h.

Un tanque cilíndrico de radio 2 m y altura 5 m: V = 3,14 × 4 × 5 = **62,8 m³** (1 m³ = 1.000 litros).`,
          items: serie(volumenPrisma, volumenCilindro),
        },
      ],
      quiz: serie(pitagoras, volumenPrisma, volumenCilindro),
    },
    {
      key: 'probabilidad-y-datos',
      title: 'Probabilidad y datos',
      lessons: [
        {
          key: 'espacio-muestral',
          title: 'Espacio muestral y probabilidad',
          md: `## Todos los resultados posibles

Al lanzar un dado, el **espacio muestral** es {1, 2, 3, 4, 5, 6}.

**Regla de Laplace** (si todos son igual de probables):

P(evento) = casos favorables / casos posibles

P(sacar múltiplo de 3) = |{3, 6}| / 6 = 2/6 = **1/3**.

La probabilidad siempre está entre **0** (imposible) y **1** (seguro).`,
          items: serie(probabilidadDado),
        },
        {
          key: 'analizar-datos',
          title: 'Analizar datos',
          md: `## Leer más allá del promedio

Una encuesta da información si sabes resumirla:

- **Frecuencia relativa**: qué parte del total representa cada respuesta (en %).
- **Mediana**: el valor central cuando los datos están ordenados.

> Antes de sacar conclusiones, mira cuántas personas respondieron y cómo se eligieron: una muestra pequeña o sesgada puede engañar.`,
          items: serie(frecuenciaRelativa, mediana),
        },
      ],
      quiz: serie(probabilidadDado, frecuenciaRelativa, mediana),
    },
  ],
  final: con(
    [
      tf('(x + 3)² = x² + 9', false, 'Falta el doble producto: (x + 3)² = x² **+ 6x** + 9.', { c: 'MAT-3' }),
      sc('¿En cuál triángulo se puede aplicar el teorema de Pitágoras?', ['En uno con un ángulo de 90°', 'En cualquier triángulo', 'Solo en triángulos equiláteros', 'En triángulos con un ángulo obtuso'], 'Pitágoras solo vale en **triángulos rectángulos** (con un ángulo de 90°).', { c: 'MAT-3' }),
    ],
    evaluarExpresion, terminosSemejantes, productoNotable, factorComun, diferenciaCuadrados, ecuacionParentesis, pitagoras, volumenPrisma, volumenCilindro, probabilidadDado, ecuacion1, frecuenciaRelativa,
  ),
}
