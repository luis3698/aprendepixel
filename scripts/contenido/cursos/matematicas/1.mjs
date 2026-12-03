import { match, sc, tf } from '../../dsl.mjs'
import { comparar, contarDecenas, ordenarNumeros, resta, secuencia, serie, suma } from './_gen.mjs'

const figuras = [
  sc('¿Qué figura tiene 3 lados?', ['Triángulo', 'Cuadrado', 'Círculo'], 'El **triángulo** tiene 3 lados y 3 esquinas.', { c: 'MAT-1' }),
  sc('¿Qué figura no tiene esquinas?', ['Círculo', 'Rectángulo', 'Triángulo'], 'El **círculo** es redondo: no tiene lados rectos ni esquinas.', { c: 'MAT-1' }),
  tf('Un cuadrado tiene 4 lados iguales.', true, 'Sí: el cuadrado tiene **4 lados iguales** y 4 esquinas.', { c: 'MAT-1' }),
  match('Relaciona cada objeto con su forma.', [['Una moneda', 'Círculo'], ['Una ventana', 'Cuadrado'], ['Un trozo de pizza', 'Triángulo']], 'La moneda es redonda, la ventana tiene 4 lados iguales y el trozo de pizza tiene 3 lados.', { c: 'MAT-1' }),
  sc('¿Cuántos lados tiene un rectángulo?', ['4', '3', '5'], 'El rectángulo tiene **4 lados**: dos largos y dos cortos.', { c: 'MAT-1' }),
  tf('Un balón tiene forma de cubo.', false, 'El balón es una **esfera**: es redondo por todos lados.', { c: 'MAT-1' }),
]

export default {
  tema: 'Cuento, sumo y resto',
  summary: 'Números hasta 99, decenas y unidades, sumas y restas sencillas, figuras y patrones para 1.º.',
  description: 'Un curso para **1.º** con situaciones de la casa, la tienda y el colegio. Aprenderás a contar de 10 en 10, comparar números, sumar y restar con objetos, y reconocer figuras.',
  c: 'MAT-1',
  objectives: ['Contar, leer y escribir números hasta 99.', 'Agrupar de 10 en 10 (decenas y unidades).', 'Resolver sumas y restas sencillas.', 'Reconocer figuras planas y continuar patrones.'],
  glossary: [['decena', 'Un grupo de **10** unidades.'], ['sumar', 'Juntar cantidades para saber cuántas hay en total.'], ['restar', 'Quitar una cantidad a otra para saber cuántas quedan.']],
  modules: [
    {
      key: 'numeros-hasta-99',
      title: 'Números hasta 99',
      lessons: [
        {
          key: 'contamos-de-10-en-10',
          title: 'Contamos de 10 en 10',
          md: `## Grupos de 10

Cuando hay muchos objetos, es más fácil contarlos en **grupos de 10**. Un grupo de 10 se llama **decena**.

- 1 decena = 10
- 3 decenas = 30
- 3 decenas y 4 sueltos = **34**

En el número **34**, el **3** dice cuántas decenas hay y el **4** cuántas **unidades** sueltas.

> Truco: cuenta primero las bolsas de 10 (10, 20, 30…) y luego suma los sueltos.`,
          items: serie(contarDecenas(9)),
        },
        {
          key: 'mayor-y-menor',
          title: '¿Cuál es mayor?',
          md: `## Comparar números

Para saber cuál número es **mayor**, mira primero las **decenas**:

- 52 y 38: 5 decenas es más que 3 decenas, así que **52 > 38**.
- Si las decenas son iguales, mira las unidades: 47 y 43 → **47 > 43**.

Usamos símbolos:

- **>** mayor que
- **<** menor que
- **=** igual a

La "boca" del símbolo siempre se abre hacia el número más grande.`,
          items: serie(comparar(99), ordenarNumeros(99)),
        },
      ],
      quiz: serie(contarDecenas(9), comparar(99), ordenarNumeros(99)),
    },
    {
      key: 'sumas-y-restas',
      title: 'Sumas y restas',
      lessons: [
        {
          key: 'juntamos',
          title: 'Juntamos: la suma',
          md: `## Sumar es juntar

Si tienes **5 mangos** y te dan **3 más**, juntas todo: 5 + 3 = **8**.

Para sumar números de dos cifras sin llevar:

1. Suma las **unidades**: 23 + 14 → 3 + 4 = 7
2. Suma las **decenas**: 2 + 1 = 3
3. Resultado: **37**

> Puedes ayudarte con los dedos, con fichas o dibujando palitos.`,
          items: serie(suma(50, false)),
        },
        {
          key: 'quitamos',
          title: 'Quitamos: la resta',
          md: `## Restar es quitar

Si hay **9 arepas** y se comen **4**, quedan 9 − 4 = **5**.

Para restar números de dos cifras sin prestar:

1. Resta las **unidades**: 58 − 23 → 8 − 3 = 5
2. Resta las **decenas**: 5 − 2 = 3
3. Resultado: **35**

**Comprueba** sumando: 35 + 23 = 58. ¡Correcto!`,
          items: serie(resta(60, false)),
        },
      ],
      quiz: serie(suma(60, false), resta(80, false)),
    },
    {
      key: 'figuras-y-patrones',
      title: 'Figuras y patrones',
      lessons: [
        {
          key: 'figuras-planas',
          title: 'Figuras a mi alrededor',
          md: `## Figuras planas

Mira a tu alrededor: hay figuras en todas partes.

| Figura | Lados | Ejemplo |
|---|---|---|
| Triángulo | 3 | un trozo de pizza |
| Cuadrado | 4 iguales | una baldosa |
| Rectángulo | 4 (dos largos y dos cortos) | una puerta |
| Círculo | ninguno | una moneda |

Los objetos con volumen, como un balón o una caja, son **cuerpos**: el balón es una **esfera** y la caja un **cubo** o un **prisma**.`,
          items: figuras.slice(0, 3),
        },
        {
          key: 'patrones',
          title: '¿Qué sigue?',
          md: `## Patrones

Un **patrón** es algo que se repite o que cambia siempre igual.

- 2, 4, 6, 8, … aumenta de **2 en 2** → sigue el **10**.
- 5, 10, 15, 20, … aumenta de **5 en 5** → sigue el **25**.
- 10, 20, 30, … aumenta de **10 en 10** → sigue el **40**.

Para descubrir el patrón, mira **cuánto cambia** de un número al siguiente.`,
          items: serie(secuencia([2, 5, 10])),
        },
      ],
      quiz: [figuras[3], figuras[4], figuras[5]],
    },
  ],
  final: serie(contarDecenas(9), comparar(99), suma(70, false), resta(90, false), secuencia([2, 5, 10]), ordenarNumeros(99)),
}
