import { sc, tf } from '../../dsl.mjs'
import { con, serie, mcdGen, mcmGen, primos, potencias, raices, multFracciones, divFracciones, razones, anguloTriangulo, frecuenciaRelativa, promedio, probabilidadDado } from './_gen.mjs'

export default {
  tema: 'Divisibilidad, potencias y razones',
  summary: 'Números primos, m.c.d. y m.c.m., potencias y raíces, multiplicación y división de fracciones, razones, triángulos y frecuencias.',
  description: 'Un curso para **6.º** que profundiza en los números naturales (primos, divisibilidad, potencias), completa las operaciones con fracciones y empieza a razonar con **razones** y datos estadísticos.',
  c: 'MAT-2',
  objectives: ['Identificar números primos y descomponer en factores.', 'Calcular el m.c.d. y el m.c.m. en problemas.', 'Calcular potencias y raíces cuadradas exactas.', 'Multiplicar y dividir fracciones.', 'Usar razones, ángulos de un triángulo y frecuencias.'],
  glossary: [
    ['número primo', 'Número natural mayor que 1 que solo es divisible por 1 y por sí mismo.'],
    ['m.c.d.', 'Máximo común divisor: el mayor número que divide exactamente a varios números.'],
    ['m.c.m.', 'Mínimo común múltiplo: el menor múltiplo común (distinto de 0) de varios números.'],
    ['razón', 'Comparación entre dos cantidades por medio de un cociente.'],
  ],
  modules: [
    {
      key: 'primos-y-divisibilidad',
      title: 'Primos y divisibilidad',
      lessons: [
        {
          key: 'numeros-primos',
          title: 'Números primos y compuestos',
          md: `## Primos

Un número **primo** tiene exactamente **dos divisores**: 1 y él mismo. Ejemplos: 2, 3, 5, 7, 11, 13…

Un número **compuesto** tiene más divisores: 12 = 1, 2, 3, 4, 6, 12.

## Descomposición en factores primos

Todo número compuesto se puede escribir como producto de primos:

60 = 2 × 30 = 2 × 2 × 15 = **2² × 3 × 5**

> El 1 no es primo ni compuesto. El 2 es el único primo par.`,
          items: serie(primos, mcdGen),
        },
        {
          key: 'mcd-y-mcm',
          title: 'm.c.d. y m.c.m.',
          md: `## ¿Cuándo uso cada uno?

- **m.c.d.** (máximo común divisor): para **repartir o cortar** en partes iguales lo más grandes posible. Ej.: cortar cintas de 12 y 18 cm en trozos iguales del mayor tamaño → m.c.d.(12, 18) = **6 cm**.
- **m.c.m.** (mínimo común múltiplo): para saber **cuándo coinciden** eventos que se repiten. Ej.: dos buses que pasan cada 4 y 6 minutos coinciden cada m.c.m.(4, 6) = **12 min**.

Con factores primos: 12 = 2² × 3 y 18 = 2 × 3². m.c.d. = comunes con menor exponente = 2 × 3 = 6; m.c.m. = todos con mayor exponente = 2² × 3² = 36.`,
          items: serie(mcdGen, mcmGen),
        },
      ],
      quiz: serie(primos, mcdGen, mcmGen),
    },
    {
      key: 'potencias-y-raices',
      title: 'Potencias y raíces',
      lessons: [
        {
          key: 'potenciacion',
          title: 'Potenciación',
          md: `## Multiplicar el mismo número

**2⁵** = 2 × 2 × 2 × 2 × 2 = **32**

- **Base**: el número que se multiplica (2).
- **Exponente**: cuántas veces (5).

Casos especiales: cualquier número elevado a **1** es él mismo; elevado a **0** es **1** (si no es cero).

Las potencias de 10 sirven para escribir números grandes: 10³ = 1.000; 10⁶ = 1.000.000.`,
          items: serie(potencias),
        },
        {
          key: 'radicacion',
          title: 'Raíz cuadrada',
          md: `## La operación inversa

La **raíz cuadrada** responde: ¿qué número multiplicado por sí mismo da este?

√49 = **7**, porque 7² = 49.

**Cuadrados perfectos** que conviene recordar: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225.

> Un terreno cuadrado de 144 m² tiene lados de √144 = **12 m**.`,
          items: serie(raices, potencias),
        },
      ],
      quiz: serie(potencias, raices),
    },
    {
      key: 'fracciones-y-razones',
      title: 'Fracciones y razones',
      lessons: [
        {
          key: 'multiplicar-dividir-fracciones',
          title: 'Multiplicar y dividir fracciones',
          md: `## Multiplicar

Se multiplican **numeradores entre sí** y **denominadores entre sí**:

2/3 × 4/5 = **8/15**

## Dividir

Se multiplica por el **inverso** de la segunda fracción:

2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = **5/6**

> Simplifica siempre el resultado dividiendo numerador y denominador por su m.c.d.`,
          items: serie(multFracciones, divFracciones),
        },
        {
          key: 'razones',
          title: 'Razones',
          md: `## Comparar con cocientes

Si en un curso hay 12 niñas y 8 niños, la **razón** niñas a niños es 12 : 8 = **3 : 2** (por cada 3 niñas hay 2 niños).

Las razones sirven para **escalar** recetas, mapas y mezclas: si por cada 2 tazas de agua van 3 de leche, para 8 tazas de agua van **12** de leche (se multiplicó todo por 4).`,
          items: serie(razones),
        },
      ],
      quiz: serie(multFracciones, divFracciones, razones),
    },
    {
      key: 'geometria-y-estadistica',
      title: 'Triángulos y estadística',
      lessons: [
        {
          key: 'angulos-del-triangulo',
          title: 'Ángulos de un triángulo',
          md: `## Siempre suman 180°

En **todo** triángulo, los tres ángulos internos suman **180°**.

Si dos ángulos miden 50° y 70°, el tercero mide 180 − 50 − 70 = **60°**.

Según sus ángulos, un triángulo es:
- **Acutángulo**: tres ángulos agudos.
- **Rectángulo**: un ángulo de 90°.
- **Obtusángulo**: un ángulo obtuso.`,
          items: serie(anguloTriangulo),
        },
        {
          key: 'frecuencias',
          title: 'Frecuencias y probabilidad',
          md: `## Tablas de frecuencia

- **Frecuencia absoluta**: cuántas veces aparece un dato.
- **Frecuencia relativa**: frecuencia ÷ total. Se puede expresar en **porcentaje**.

Si 12 de 40 estudiantes prefieren baloncesto: 12/40 = 0,3 = **30 %**.

**Probabilidad con un dado**: hay 6 resultados posibles. Sacar un número par (2, 4, 6) tiene probabilidad 3/6 = **1/2**.`,
          items: serie(frecuenciaRelativa, probabilidadDado, promedio(5, 50)),
        },
      ],
      quiz: serie(anguloTriangulo, frecuenciaRelativa, probabilidadDado),
    },
  ],
  final: con(
    [
      sc('Se quieren empacar 24 mangos y 36 naranjas en bolsas iguales, sin mezclar y con la mayor cantidad posible por bolsa. ¿Qué se debe calcular?', ['El m.c.d. de 24 y 36', 'El m.c.m. de 24 y 36', 'La suma 24 + 36', 'El producto 24 × 36'], 'Repartir en grupos iguales lo más grandes posible es el **m.c.d.**: m.c.d.(24, 36) = 12.', { c: 'MAT-3' }),
      tf('Todo número primo es impar.', false, 'El **2** es primo y es par. Es el único primo par.', { c: 'MAT-3' }),
    ],
    mcdGen, mcmGen, primos, potencias, raices, multFracciones, divFracciones, razones, anguloTriangulo, frecuenciaRelativa,
  ),
}
