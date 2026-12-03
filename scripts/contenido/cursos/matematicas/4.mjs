import { sc, tf } from '../../dsl.mjs'
import { con, serie, valorPosicional, comparar, multiplicarCifras, dividirResiduo, dividirExacta, equivalentes, compararFracciones, fraccionDeCantidad, ubicarRecta, perimetroRect, areaRect, angulo, promedio, moda, leerBarras } from './_gen.mjs'

export default {
  tema: 'Grandes números y fracciones',
  summary: 'Números hasta 999.999, multiplicación de dos cifras, división con residuo, fracciones equivalentes, área, ángulos y promedio.',
  description: 'Un curso para **4.º** que trabaja con números grandes, multiplica por dos cifras, divide aunque sobre algo, compara fracciones y mide superficies, ángulos y datos.',
  c: 'MAT-2',
  objectives: ['Leer y comparar números hasta 999.999.', 'Multiplicar por dos cifras y dividir con residuo.', 'Encontrar fracciones equivalentes y compararlas.', 'Calcular perímetros y áreas, y clasificar ángulos.', 'Hallar el promedio y la moda de un conjunto de datos.'],
  glossary: [
    ['residuo', 'Lo que sobra en una división que no es exacta.'],
    ['fracciones equivalentes', 'Fracciones que representan la misma cantidad: 1/2 = 2/4.'],
    ['área', 'Medida de la superficie de una figura, en unidades cuadradas.'],
    ['promedio', 'Suma de los datos dividida entre la cantidad de datos.'],
  ],
  modules: [
    {
      key: 'numeros-grandes',
      title: 'Números grandes',
      lessons: [
        {
          key: 'hasta-999999',
          title: 'Miles y centenas de mil',
          md: `## Leer números grandes

Separa el número en grupos de tres cifras desde la derecha:

**352.406** → 352 **mil** 406 → "trescientos cincuenta y dos mil cuatrocientos seis".

| CM | DM | UM | C | D | U |
|---|---|---|---|---|---|
| 3 | 5 | 2 | 4 | 0 | 6 |

El 3 vale **300.000**, el 5 vale **50.000** y el 2 vale **2.000**.

Para comparar, primero cuenta las cifras: el que tiene más cifras es mayor. Si tienen las mismas, compara de izquierda a derecha.`,
          items: serie(valorPosicional(6), comparar(999999)),
        },
        {
          key: 'redondear-y-estimar',
          title: 'Comparar y ordenar',
          md: `## Ordenar números grandes

Para ordenar 45.210, 45.120 y 54.012:

1. Todos tienen 5 cifras.
2. Decenas de mil: 4, 4 y 5 → **54.012** es el mayor.
3. Entre 45.210 y 45.120, las centenas deciden: 2 > 1.

Orden de menor a mayor: **45.120 < 45.210 < 54.012**.

> Estimar ayuda a revisar: 45.120 está cerca de 45.000; 54.012, cerca de 54.000.`,
          items: serie(comparar(999999), valorPosicional(5)),
        },
      ],
      quiz: serie(valorPosicional(6), comparar(999999)),
    },
    {
      key: 'multiplicar-y-dividir',
      title: 'Multiplicación y división',
      lessons: [
        {
          key: 'multiplicar-dos-cifras',
          title: 'Multiplicar por dos cifras',
          md: `## 34 × 26

Multiplica por partes: 26 = 20 + 6.

- 34 × 6 = **204**
- 34 × 20 = **680**
- 204 + 680 = **884**

En columna, el segundo renglón se corre un lugar a la izquierda porque multiplicas por **decenas**.

> Estima antes: 34 × 26 está cerca de 30 × 30 = 900. Si te da 8.840 o 88, revisa.`,
          items: serie(multiplicarCifras(2, 2), multiplicarCifras(3, 1)),
        },
        {
          key: 'division-con-residuo',
          title: 'Cuando sobra algo: el residuo',
          md: `## 47 ÷ 5

¿Cuántas veces cabe el 5 en 47? 5 × 9 = 45 y 5 × 10 = 50 (se pasa). Entonces:

- **Cociente**: 9
- **Residuo**: 47 − 45 = **2**

Se comprueba así: **cociente × divisor + residuo = dividendo** → 9 × 5 + 2 = 47 ✔

El residuo siempre es **menor** que el divisor.`,
          items: serie(dividirResiduo(999, 9), dividirExacta(3, 9)),
        },
      ],
      quiz: serie(multiplicarCifras(2, 2), dividirResiduo(999, 9)),
    },
    {
      key: 'fracciones',
      title: 'Fracciones',
      lessons: [
        {
          key: 'fracciones-equivalentes',
          title: 'Fracciones equivalentes',
          md: `## La misma cantidad, otro nombre

1/2 de una pizza es lo mismo que 2/4 o 4/8: son **fracciones equivalentes**.

Para encontrar una equivalente, **multiplica (o divide) el numerador y el denominador por el mismo número**:

- 2/3 = (2×4)/(3×4) = **8/12**
- 6/9 = (6÷3)/(9÷3) = **2/3** ← esto es **simplificar**.

En la recta numérica, las fracciones equivalentes caen en el **mismo punto**.`,
          items: serie(equivalentes, ubicarRecta, fraccionDeCantidad([3, 4, 5, 6])),
        },
        {
          key: 'comparar-fracciones',
          title: 'Comparar fracciones',
          md: `## ¿Cuál es mayor?

- **Mismo denominador**: gana el numerador mayor → 5/8 > 3/8.
- **Mismo numerador**: gana el denominador menor → 1/3 > 1/5 (los pedazos son más grandes).
- **Todo distinto**: busca un denominador común. 2/3 y 3/4 → 8/12 y 9/12 → **3/4 > 2/3**.`,
          items: serie(compararFracciones, equivalentes),
        },
      ],
      quiz: serie(compararFracciones, equivalentes, fraccionDeCantidad([4, 5, 8])),
    },
    {
      key: 'geometria-y-datos',
      title: 'Geometría y datos',
      lessons: [
        {
          key: 'area-y-angulos',
          title: 'Área, perímetro y ángulos',
          md: `## Área y perímetro

- **Perímetro**: el borde. Rectángulo de 8 m × 5 m: 8 + 5 + 8 + 5 = **26 m**.
- **Área**: lo que cubre. Mismo rectángulo: 8 × 5 = **40 m²** (40 cuadritos de 1 m de lado).

## Ángulos

| Tipo | Medida |
|---|---|
| Agudo | menos de 90° |
| Recto | 90° (como la esquina de un cuaderno) |
| Obtuso | entre 90° y 180° |
| Llano | 180° |`,
          items: serie(areaRect, perimetroRect, angulo),
        },
        {
          key: 'promedio-y-moda',
          title: 'Promedio y moda',
          md: `## Resumir datos

Notas de Camila: 4, 3, 5, 4.

- **Promedio (media)**: suma ÷ cantidad = (4 + 3 + 5 + 4) ÷ 4 = 16 ÷ 4 = **4**.
- **Moda**: el dato que más se repite → **4**.

El promedio sirve para saber "cuánto le toca a cada uno si se reparte por igual". La moda dice cuál es el valor **más frecuente**.`,
          items: serie(promedio(4, 10), moda, leerBarras),
        },
      ],
      quiz: serie(areaRect, angulo, promedio(4, 10), moda),
    },
  ],
  final: con(
    [
      sc('Un terreno de 12 m × 9 m se quiere cercar. ¿Qué se debe calcular?', ['El perímetro', 'El área', 'El volumen', 'El promedio'], 'Cercar es rodear el borde: se calcula el **perímetro**, 2 × (12 + 9) = 42 m.', { c: 'MAT-3' }),
      tf('En una división, el residuo puede ser mayor que el divisor.', false, 'Si el residuo fuera mayor o igual que el divisor, todavía se podría repartir una vez más. El residuo siempre es **menor**.', { c: 'MAT-3' }),
    ],
    valorPosicional(6), multiplicarCifras(2, 2), dividirResiduo(999, 9), equivalentes, compararFracciones, areaRect, angulo, promedio(4, 10),
  ),
}
