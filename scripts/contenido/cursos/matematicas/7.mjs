import { sc, tf } from '../../dsl.mjs'
import { con, serie, enterosSuma, enterosResta, enterosMult, temperatura, proporcionDirecta, proporcionInversa, descuento, aumento, ecuacion1, areaCirculo, mediana, promedio } from './_gen.mjs'

export default {
  tema: 'Enteros, proporciones y ecuaciones',
  summary: 'Números enteros, proporcionalidad directa e inversa, porcentajes de aumento y descuento, ecuaciones, círculo y medidas de tendencia central.',
  description: 'Un curso para **7.º** que amplía los números a los **enteros** (temperaturas, deudas, alturas), razona con proporciones y porcentajes de la vida diaria, resuelve las primeras **ecuaciones** y trabaja el círculo y la mediana.',
  c: 'MAT-2',
  objectives: ['Sumar, restar y multiplicar números enteros.', 'Distinguir y resolver problemas de proporcionalidad directa e inversa.', 'Calcular aumentos y descuentos porcentuales.', 'Resolver ecuaciones lineales sencillas.', 'Calcular el área del círculo, la media y la mediana.'],
  glossary: [
    ['número entero', 'Números positivos, negativos y el cero: …, −2, −1, 0, 1, 2, …'],
    ['valor absoluto', 'Distancia de un número al cero; |−5| = 5.'],
    ['proporcionalidad inversa', 'Cuando una cantidad aumenta, la otra disminuye en la misma proporción.'],
    ['ecuación', 'Igualdad con una incógnita cuyo valor se busca.'],
  ],
  modules: [
    {
      key: 'numeros-enteros',
      title: 'Números enteros',
      lessons: [
        {
          key: 'sumar-restar-enteros',
          title: 'Sumar y restar enteros',
          md: `## Positivos y negativos

Los enteros incluyen números **negativos**: −3 °C en el páramo, una deuda de −$5.000, un sótano en el piso −2.

**Sumar**:
- Signos iguales: se suman y se deja el signo. (−4) + (−6) = **−10**
- Signos distintos: se restan los valores absolutos y queda el signo del mayor. (−9) + 5 = **−4**

**Restar** es sumar el **opuesto**: 3 − (−5) = 3 + 5 = **8**.`,
          items: serie(enterosSuma, enterosResta, temperatura),
        },
        {
          key: 'multiplicar-enteros',
          title: 'Multiplicar enteros',
          md: `## Ley de los signos

| × | + | − |
|---|---|---|
| **+** | + | − |
| **−** | − | + |

- (+3) × (−4) = **−12**
- (−5) × (−2) = **+10**

"Signos iguales dan positivo; signos distintos dan negativo". La misma regla vale para la división: (−20) ÷ 4 = **−5**.`,
          items: serie(enterosMult, enterosSuma),
        },
      ],
      quiz: serie(enterosSuma, enterosResta, enterosMult, temperatura),
    },
    {
      key: 'proporcionalidad',
      title: 'Proporcionalidad',
      lessons: [
        {
          key: 'directa-e-inversa',
          title: 'Directa e inversa',
          md: `## ¿Cómo cambian juntas?

**Directa**: si una se duplica, la otra también. Más cuadernos → más dinero.
- 3 cuadernos cuestan $9.000 → 1 cuesta $3.000 → 7 cuestan **$21.000**.

**Inversa**: si una se duplica, la otra se reduce a la mitad. Más trabajadores → menos días.
- 4 obreros tardan 6 días → 1 obrero tardaría 24 días → 8 obreros tardan **3 días**.

> Pregúntate siempre: si una aumenta, ¿la otra aumenta o disminuye?`,
          items: serie(proporcionDirecta, proporcionInversa),
        },
        {
          key: 'porcentajes-cotidianos',
          title: 'Descuentos y aumentos',
          md: `## Porcentajes en la vida diaria

**Descuento del 20 %** sobre $50.000:
- Descuento: 50.000 × 20/100 = $10.000
- Se paga: 50.000 − 10.000 = **$40.000** (o directamente 50.000 × 0,8)

**Aumento del 10 %** sobre $800.000:
- 800.000 × 1,10 = **$880.000**

> Atajo: con descuento del p %, se paga el (100 − p) %; con aumento del p %, se paga el (100 + p) %.`,
          items: serie(descuento, aumento),
        },
      ],
      quiz: serie(proporcionDirecta, proporcionInversa, descuento, aumento),
    },
    {
      key: 'ecuaciones',
      title: 'Ecuaciones',
      lessons: [
        {
          key: 'ecuaciones-un-paso',
          title: 'Despejar la incógnita',
          md: `## Una balanza en equilibrio

Una ecuación es como una balanza: lo que hagas a un lado, hazlo al otro.

**3x + 5 = 20**
1. Resta 5 a ambos lados: 3x = 15
2. Divide entre 3: x = **5**

**Comprueba** reemplazando: 3(5) + 5 = 20 ✔

> Las operaciones se "deshacen" en orden inverso: primero sumas/restas, luego multiplicaciones/divisiones.`,
          items: serie(ecuacion1),
        },
        {
          key: 'plantear-ecuaciones',
          title: 'Plantear ecuaciones',
          md: `## Del texto a la ecuación

"El doble de un número, más 7, es 31."

- El número: **x**
- El doble: **2x**
- Más 7: **2x + 7**
- Es 31: **2x + 7 = 31** → 2x = 24 → x = **12**

Palabras clave: "el doble" (2x), "el triple" (3x), "la mitad" (x/2), "aumentado en" (+), "disminuido en" (−).`,
          items: con([
            sc('¿Qué ecuación representa "el triple de un número, menos 4, es 20"?', ['3x − 4 = 20', '3(x − 4) = 20', 'x/3 − 4 = 20', '3 + x − 4 = 20'], '"El triple de un número" es 3x; "menos 4" → 3x − 4; "es 20" → **3x − 4 = 20**.', { c: 'MAT-1' }),
          ], ecuacion1),
        },
      ],
      quiz: serie(ecuacion1),
    },
    {
      key: 'circulo-y-datos',
      title: 'Círculo y medidas de tendencia central',
      lessons: [
        {
          key: 'circulo',
          title: 'Circunferencia y círculo',
          md: `## Elementos

- **Radio (r)**: del centro al borde.
- **Diámetro (d)**: atraviesa por el centro; d = 2r.
- **π (pi)** ≈ 3,14: cuántas veces cabe el diámetro en la circunferencia.

**Longitud de la circunferencia**: L = 2πr
**Área del círculo**: A = πr²

Un círculo de radio 5 cm tiene área 3,14 × 25 = **78,5 cm²**.`,
          items: serie(areaCirculo),
        },
        {
          key: 'media-mediana-moda',
          title: 'Media, mediana y moda',
          md: `## Tres maneras de resumir

Datos: 3, 7, 7, 9, 14

- **Media**: (3 + 7 + 7 + 9 + 14) ÷ 5 = **8**
- **Mediana**: el dato del centro, con los datos **ordenados** → **7**
- **Moda**: el que más se repite → **7**

La mediana es útil cuando hay datos extremos: no se deja "jalar" por un valor muy grande o muy pequeño.`,
          items: serie(mediana, promedio(5, 30)),
        },
      ],
      quiz: serie(areaCirculo, mediana, promedio(4, 30)),
    },
  ],
  final: con(
    [
      sc('Una llave llena un tanque en 6 horas. ¿Qué tipo de proporcionalidad hay entre el número de llaves iguales y el tiempo de llenado?', ['Inversa', 'Directa', 'No hay proporcionalidad', 'Es la misma cantidad'], 'Con más llaves se llena en **menos** tiempo: es proporcionalidad **inversa**.', { c: 'MAT-3' }),
      tf('(−3) × (−3) = −9', false, 'Signos iguales dan positivo: (−3) × (−3) = **+9**.', { c: 'MAT-3' }),
    ],
    enterosSuma, enterosResta, enterosMult, proporcionDirecta, proporcionInversa, descuento, ecuacion1, areaCirculo, mediana, aumento,
  ),
}
