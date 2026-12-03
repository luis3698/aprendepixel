import { sc, tf } from '../../dsl.mjs'
import { con, serie, decimalesSuma, decimalesResta, compararDecimales, sumaFraccionesIgual, fraccionDeCantidad, porcentajeSimple, volumenCubos, coordenadas, probabilidadSimple, multiplos, promedio, ubicarRecta } from './_gen.mjs'

export default {
  tema: 'Decimales, porcentajes y volumen',
  summary: 'Números decimales, suma de fracciones, porcentajes, múltiplos, volumen, plano cartesiano y probabilidad para 5.º.',
  description: 'Un curso para **5.º** que conecta fracciones, decimales y porcentajes con situaciones reales (compras, descuentos, recetas), mide el volumen con cubos y da los primeros pasos en el plano cartesiano y la probabilidad.',
  c: 'MAT-2',
  objectives: ['Leer, comparar y operar números decimales.', 'Sumar fracciones de igual denominador.', 'Calcular porcentajes sencillos.', 'Hallar volúmenes con cubos unitarios.', 'Ubicar puntos en el plano y calcular probabilidades simples.'],
  glossary: [
    ['décima', 'Una de las 10 partes iguales de la unidad: 0,1.'],
    ['porcentaje', 'Fracción con denominador 100: 25 % = 25/100.'],
    ['volumen', 'Espacio que ocupa un cuerpo; se mide en unidades cúbicas.'],
    ['probabilidad', 'Qué tan posible es un evento: casos favorables entre casos posibles.'],
  ],
  modules: [
    {
      key: 'decimales',
      title: 'Números decimales',
      lessons: [
        {
          key: 'decimas-y-centesimas',
          title: 'Décimas y centésimas',
          md: `## Después de la coma

Si divides una unidad en 10 partes, cada una es una **décima** (0,1); en 100 partes, una **centésima** (0,01).

**3,45** = 3 unidades, 4 décimas y 5 centésimas.

Para comparar decimales, iguala la cantidad de cifras después de la coma: 2,5 y 2,47 → 2,50 y 2,47 → **2,5 > 2,47**.

> En Colombia escribimos la coma decimal: 3,45. El punto separa los miles: 3.450.`,
          items: serie(compararDecimales, ubicarRecta, compararDecimales, ubicarRecta),
        },
        {
          key: 'operar-decimales',
          title: 'Sumar y restar decimales',
          md: `## ¡Alinea las comas!

\`\`\`
  12,50
+  3,27
-------
  15,77
\`\`\`

1. Escribe los números con las **comas una debajo de la otra**.
2. Completa con ceros si hace falta: 12,50.
3. Suma o resta como siempre y baja la coma.

Esto sirve con el dinero: $12.500 son 12,5 miles de pesos.`,
          items: serie(decimalesSuma, decimalesResta),
        },
      ],
      quiz: serie(decimalesSuma, compararDecimales, decimalesResta),
    },
    {
      key: 'fracciones-y-porcentajes',
      title: 'Fracciones y porcentajes',
      lessons: [
        {
          key: 'sumar-fracciones',
          title: 'Sumar fracciones',
          md: `## Mismo denominador

Si comes 2/8 de una pizza y tu hermano 3/8, juntos comieron:

2/8 + 3/8 = **5/8**

Con igual denominador **se suman los numeradores** y el denominador se queda igual (¡las partes siguen siendo del mismo tamaño!).

**Fracción de una cantidad**: 3/5 de 40 → 40 ÷ 5 = 8 → 8 × 3 = **24**.`,
          items: serie(sumaFraccionesIgual, fraccionDeCantidad([4, 5, 8, 10])),
        },
        {
          key: 'porcentajes',
          title: '¿Qué es el porcentaje?',
          md: `## Por cada cien

**25 %** significa 25 de cada 100: es la fracción 25/100 = **1/4**.

| Porcentaje | Fracción | Atajo |
|---|---|---|
| 50 % | 1/2 | la mitad |
| 25 % | 1/4 | la mitad de la mitad |
| 10 % | 1/10 | divide entre 10 |
| 75 % | 3/4 | tres cuartas partes |

**Ejemplo**: el 10 % de $80.000 es **$8.000**.`,
          items: serie(porcentajeSimple),
        },
      ],
      quiz: serie(sumaFraccionesIgual, porcentajeSimple, fraccionDeCantidad([5, 10])),
    },
    {
      key: 'numeros-y-volumen',
      title: 'Múltiplos y volumen',
      lessons: [
        {
          key: 'multiplos-y-divisores',
          title: 'Múltiplos y divisores',
          md: `## Múltiplos

Los **múltiplos** de 6 son los resultados de su tabla: 6, 12, 18, 24, 30…

## Divisores

Un número es **divisor** de otro si lo divide exactamente: 4 es divisor de 20 porque 20 ÷ 4 = 5 (sin residuo).

**Criterios rápidos**:
- Divisible por **2**: termina en cifra par.
- Divisible por **5**: termina en 0 o 5.
- Divisible por **3**: la suma de sus cifras es múltiplo de 3 (123 → 1 + 2 + 3 = 6 ✔).`,
          items: serie(multiplos),
        },
        {
          key: 'volumen',
          title: 'Volumen con cubos',
          md: `## ¿Cuánto cabe?

El **volumen** mide el espacio que ocupa un cuerpo. Se cuenta en **cubos unitarios**: si cada cubo mide 1 cm de lado, su volumen es **1 cm³**.

Una caja de 4 cubos de largo, 3 de ancho y 2 de alto tiene:

4 × 3 × 2 = **24 cm³**

> Primero cuenta los cubos de una capa (4 × 3 = 12) y luego multiplica por las capas (× 2).`,
          items: serie(volumenCubos),
        },
      ],
      quiz: serie(multiplos, volumenCubos, volumenCubos),
    },
    {
      key: 'plano-y-azar',
      title: 'Plano cartesiano y probabilidad',
      lessons: [
        {
          key: 'plano-cartesiano',
          title: 'El plano cartesiano',
          md: `## Ubicar puntos

El plano tiene dos rectas numéricas que se cruzan en el **origen (0, 0)**:

- El **eje x** (horizontal).
- El **eje y** (vertical).

El punto **(3, 5)** se ubica caminando **3 a la derecha** y luego **5 hacia arriba**. El primer número siempre es x.

> Recuerda: "primero caminas, luego subes".`,
          items: serie(coordenadas),
        },
        {
          key: 'probabilidad',
          title: '¿Qué tan probable es?',
          md: `## Casos favorables y posibles

En una bolsa hay 3 bolas rojas y 5 azules. ¿Cuál es la probabilidad de sacar una roja?

**P = casos favorables / casos posibles = 3/8**

- Un evento **seguro** tiene probabilidad 1.
- Uno **imposible**, probabilidad 0.
- Entre más cerca de 1, **más probable**.

**Promedio**: suma ÷ cantidad. Te ayuda a resumir datos de un experimento.`,
          items: serie(probabilidadSimple, promedio(4, 20)),
        },
      ],
      quiz: serie(coordenadas, probabilidadSimple, promedio(5, 20)),
    },
  ],
  final: con(
    [
      sc('¿Cuál de estas cantidades es la mayor?', ['0,8', '3/5', '50 %', '0,75'], '0,8 = 80 %; 3/5 = 60 %; 50 %; 0,75 = 75 %. La mayor es **0,8**.', { c: 'MAT-3' }),
      tf('El 50 % de una cantidad es lo mismo que la mitad.', true, '50 % = 50/100 = **1/2**.', { c: 'MAT-3' }),
    ],
    decimalesSuma, compararDecimales, sumaFraccionesIgual, porcentajeSimple, multiplos, volumenCubos, coordenadas, probabilidadSimple,
  ),
}
