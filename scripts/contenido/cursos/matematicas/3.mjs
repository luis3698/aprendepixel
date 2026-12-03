import { sc, tf } from '../../dsl.mjs'
import { con, serie, valorPosicional, comparar, tabla, multiplicarCifras, dividirExacta, fraccionDeCantidad, fraccionSombreadaWidget, sombrear, perimetroRect, leerBarras, construirBarra, relacionMultDiv, reparto } from './_gen.mjs'

const T = [2, 3, 4, 5, 6, 7, 8, 9, 10]

export default {
  tema: 'Tablas completas y fracciones',
  summary: 'Números hasta 9.999, todas las tablas, multiplicación y división de dos cifras, fracciones, perímetro y gráficas de barras.',
  description: 'Un curso para **3.º** que completa las tablas de multiplicar hasta el 10, multiplica y divide números más grandes, presenta las primeras **fracciones** y enseña a leer y construir gráficas de barras.',
  c: 'MAT-2',
  objectives: ['Usar números hasta 9.999.', 'Dominar las tablas del 2 al 10.', 'Multiplicar y dividir números de dos cifras entre una cifra.', 'Reconocer fracciones como partes de un todo.', 'Calcular perímetros y leer gráficas de barras.'],
  glossary: [
    ['fracción', 'Partes iguales que se toman de un todo; 3/4 son 3 de 4 partes iguales.'],
    ['numerador', 'Número de arriba de una fracción: cuántas partes se toman.'],
    ['denominador', 'Número de abajo: en cuántas partes iguales se divide el todo.'],
    ['perímetro', 'Medida del borde de una figura: la suma de sus lados.'],
  ],
  modules: [
    {
      key: 'miles-y-tablas',
      title: 'Miles y tablas',
      lessons: [
        {
          key: 'unidades-de-mil',
          title: 'Unidades de mil',
          md: `## Hasta 9.999

Diez centenas forman una **unidad de mil** (1.000).

| UM | C | D | U | Número |
|---|---|---|---|---|
| 4 | 2 | 0 | 6 | **4.206** |

El 4 vale **4.000**, el 2 vale **200**, el 0 indica que no hay decenas y el 6 vale **6**.

**Descomponer**: 4.206 = 4.000 + 200 + 6.

Para comparar dos números de 4 cifras, compara cifra por cifra desde la izquierda.`,
          items: serie(valorPosicional(4), comparar(9999)),
        },
        {
          key: 'tablas-6-a-9',
          title: 'Tablas del 6 al 9',
          md: `## Completamos las tablas

- **Del 6**: el doble de la del 3. 6 × 7 = 2 × 21 = **42**.
- **Del 8**: el doble de la del 4. 8 × 6 = 2 × 24 = **48**.
- **Del 9**: es la del 10 menos una vez. 9 × 7 = 70 − 7 = **63**.
- **Del 7**: apóyate en las que ya sabes: 7 × 8 = 8 × 7 = **56**.

> Las cifras de los resultados de la tabla del 9 siempre suman 9: 18, 27, 36, 45…`,
          items: serie(tabla([6, 7, 8, 9]), relacionMultDiv([6, 7, 8, 9])),
        },
      ],
      quiz: serie(valorPosicional(4), tabla(T), comparar(9999)),
    },
    {
      key: 'operaciones-grandes',
      title: 'Multiplicar y dividir números grandes',
      lessons: [
        {
          key: 'multiplicar-por-una-cifra',
          title: 'Multiplicar por una cifra',
          md: `## 23 × 4

Descompón el número grande: 23 = 20 + 3.

- 20 × 4 = **80**
- 3 × 4 = **12**
- 80 + 12 = **92**

En columna: multiplica primero las unidades (3 × 4 = 12: escribe 2 y lleva 1), luego las decenas (2 × 4 = 8, más 1 que llevabas = 9). Resultado: **92**.`,
          items: serie(multiplicarCifras(2, 1)),
        },
        {
          key: 'dividir-entre-una-cifra',
          title: 'Dividir entre una cifra',
          md: `## 84 ÷ 4

Piensa en repartir 84 en 4 grupos iguales:

1. Reparte las decenas: 8 decenas ÷ 4 = **2** decenas.
2. Reparte las unidades: 4 ÷ 4 = **1**.
3. Resultado: **21**.

Comprueba multiplicando: 21 × 4 = 84. ✔

Si una decena no alcanza, **conviértela en 10 unidades** y sigue repartiendo: 72 ÷ 3 → 7 decenas ÷ 3 = 2 y sobra 1 decena; 12 unidades ÷ 3 = 4 → **24**.`,
          items: serie(dividirExacta(2, 9), reparto(T)),
        },
      ],
      quiz: serie(multiplicarCifras(2, 1), dividirExacta(2, 9), multiplicarCifras(3, 1)),
    },
    {
      key: 'fracciones-medidas-datos',
      title: 'Fracciones, perímetro y gráficas',
      lessons: [
        {
          key: 'mitades-tercios-cuartos',
          title: 'Mitades, tercios y cuartos',
          md: `## Partes iguales

Si partes una arepa en **4 partes iguales** y te comes **3**, comiste **3/4** (tres cuartos).

- El **denominador** (abajo) dice en cuántas partes iguales se dividió.
- El **numerador** (arriba) dice cuántas partes se tomaron.

**Fracción de una cantidad**: ¿cuánto es 1/3 de 12? Reparte 12 en 3 grupos: **4**. Entonces 2/3 de 12 son **8**.

> Las partes deben ser **iguales**; si no, no es una fracción.`,
          items: serie(fraccionSombreadaWidget, sombrear, fraccionDeCantidad([2, 3, 4])),
        },
        {
          key: 'perimetro-y-graficas',
          title: 'Perímetro y gráficas de barras',
          md: `## Perímetro

El **perímetro** es la medida del borde. En un rectángulo de 6 cm por 4 cm: 6 + 4 + 6 + 4 = **20 cm**.

## Gráficas de barras

Una gráfica de barras compara cantidades: cada barra es una categoría y su **altura** dice cuánto hay. La barra más alta es la que tiene **más**.

Para construir una barra, súbela hasta el número que indica el dato, usando la escala del lado.`,
          items: serie(perimetroRect, leerBarras, construirBarra),
        },
      ],
      quiz: serie(fraccionDeCantidad([2, 3, 4, 5]), perimetroRect, leerBarras),
    },
  ],
  final: con(
    [
    sc('¿Cuál de estas situaciones se resuelve con una **división**?', ['Repartir 24 lápices entre 6 niños en partes iguales.', 'Juntar 24 lápices con 6 más.', 'Comprar 6 cajas de 24 lápices.'], 'Repartir en partes iguales es **dividir**: 24 ÷ 6 = 4.', { c: 'MAT-3' }),
    tf('Si una torta se corta en 4 pedazos de distinto tamaño, cada pedazo es 1/4 de la torta.', false, 'Para hablar de cuartos, las 4 partes deben ser **iguales**.', { c: 'MAT-3' }),
    ],
    valorPosicional(4), tabla(T), multiplicarCifras(2, 1), dividirExacta(2, 9), fraccionDeCantidad([2, 3, 4]), perimetroRect,
  ),
}
