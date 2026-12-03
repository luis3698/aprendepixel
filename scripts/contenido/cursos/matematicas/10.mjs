import { sc, tf } from '../../dsl.mjs'
import { con, serie, trigRazon, gradosRadianes, alturaTrig, pitagoras, circunferencia, pendiente, rango, desviacion, promedio, permutaciones, combinaciones, composicion } from './_gen.mjs'

export default {
  tema: 'Trigonometría, cónicas y estadística',
  summary: 'Razones trigonométricas, ángulos en radianes, problemas de alturas, circunferencia, medidas de dispersión y técnicas de conteo.',
  description: 'Un curso para **10.º** que introduce la **trigonometría** para resolver triángulos y problemas de alturas y distancias, estudia la circunferencia en el plano y profundiza en estadística (dispersión) y conteo (permutaciones y combinaciones).',
  c: 'MAT-2',
  objectives: ['Calcular seno, coseno y tangente en triángulos rectángulos.', 'Convertir entre grados y radianes.', 'Resolver problemas de alturas y distancias.', 'Reconocer la ecuación de la circunferencia.', 'Calcular rango y desviación estándar, y contar con permutaciones y combinaciones.'],
  glossary: [
    ['seno', 'En un triángulo rectángulo, cateto opuesto ÷ hipotenusa.'],
    ['radián', 'Ángulo cuyo arco mide lo mismo que el radio; π rad = 180°.'],
    ['desviación estándar', 'Medida de qué tanto se alejan los datos de la media.'],
    ['combinación', 'Selección de elementos en la que el orden no importa.'],
  ],
  modules: [
    {
      key: 'razones-trigonometricas',
      title: 'Razones trigonométricas',
      lessons: [
        {
          key: 'seno-coseno-tangente',
          title: 'Seno, coseno y tangente',
          md: `## SOH-CAH-TOA

En un triángulo rectángulo, para un ángulo agudo α:

- **sen α** = opuesto / hipotenusa
- **cos α** = adyacente / hipotenusa
- **tan α** = opuesto / adyacente

Triángulo 3-4-5 (opuesto 3, adyacente 4): sen α = 0,6; cos α = 0,8; tan α = 0,75.

**Identidad fundamental**: sen²α + cos²α = 1.`,
          items: serie(trigRazon, pitagoras),
        },
        {
          key: 'grados-y-radianes',
          title: 'Grados y radianes',
          md: `## Dos unidades para los ángulos

Una vuelta completa = 360° = **2π rad**. Por eso **180° = π rad**.

- De grados a radianes: multiplica por π/180. 60° = 60π/180 = **π/3**.
- De radianes a grados: multiplica por 180/π. 3π/4 = **135°**.

Ángulos notables: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2.`,
          items: serie(gradosRadianes),
        },
      ],
      quiz: serie(trigRazon, gradosRadianes),
    },
    {
      key: 'resolver-triangulos',
      title: 'Alturas y distancias',
      lessons: [
        {
          key: 'angulo-de-elevacion',
          title: 'Ángulos de elevación y depresión',
          md: `## Medir sin subir

El **ángulo de elevación** se forma entre la horizontal y la línea de visión hacia arriba.

Si estás a 20 m de un edificio y ves la terraza con un ángulo de 60°:

tan 60° = h / 20 → h = 20 × 1,732 ≈ **34,6 m**

Valores útiles: tan 30° ≈ 0,577 · tan 45° = 1 · tan 60° ≈ 1,732.`,
          items: serie(alturaTrig),
        },
        {
          key: 'ley-de-senos-y-cosenos',
          title: 'Más allá del triángulo rectángulo',
          md: `## Triángulos cualquiera

Si el triángulo no es rectángulo, se usan:

- **Ley de senos**: a/sen A = b/sen B = c/sen C. Útil cuando conoces dos ángulos y un lado.
- **Ley de cosenos**: c² = a² + b² − 2ab·cos C. Útil cuando conoces dos lados y el ángulo entre ellos.

Si C = 90°, cos C = 0 y la ley de cosenos se convierte en **Pitágoras**.`,
          items: con([
            sc('Conoces dos lados de un triángulo y el ángulo comprendido entre ellos. ¿Qué herramienta te permite hallar el tercer lado?', ['La ley de cosenos', 'La ley de senos', 'El teorema de Tales', 'La fórmula del área del círculo'], 'Con dos lados y el ángulo entre ellos se usa la **ley de cosenos**: c² = a² + b² − 2ab·cos C.', { c: 'MAT-3' }),
            tf('La ley de cosenos con un ángulo de 90° es equivalente al teorema de Pitágoras.', true, 'cos 90° = 0, así que c² = a² + b².', { c: 'MAT-3' }),
          ], alturaTrig, pitagoras),
        },
      ],
      quiz: serie(alturaTrig, trigRazon),
    },
    {
      key: 'geometria-analitica',
      title: 'Geometría analítica',
      lessons: [
        {
          key: 'circunferencia',
          title: 'La circunferencia',
          md: `## (x − h)² + (y − k)² = r²

La circunferencia es el conjunto de puntos que están a la **misma distancia r** de un centro (h, k).

(x − 2)² + (y + 1)² = 25 → centro **(2, −1)** y radio **5**.

Ojo con los signos: (y + 1) = (y − (−1)), por eso k = −1.`,
          items: serie(circunferencia),
        },
        {
          key: 'rectas-y-funciones',
          title: 'Rectas y composición',
          md: `## Pendiente y paralelismo

- Rectas **paralelas**: tienen la **misma pendiente**.
- Rectas **perpendiculares**: el producto de sus pendientes es **−1**.

## Composición de funciones

(f ∘ g)(x) = f(g(x)): primero se aplica g y al resultado se le aplica f.

Si f(x) = 2x + 1 y g(x) = x²: f(g(3)) = f(9) = **19**.`,
          items: serie(pendiente, composicion),
        },
      ],
      quiz: serie(circunferencia, composicion),
    },
    {
      key: 'estadistica',
      title: 'Estadística: dispersión',
      lessons: [
        {
          key: 'rango-y-desviacion',
          title: 'Rango y desviación estándar',
          md: `## ¿Qué tan dispersos están los datos?

Dos cursos pueden tener la misma media y ser muy distintos.

- **Rango**: mayor − menor.
- **Varianza**: promedio de las distancias al cuadrado a la media.
- **Desviación estándar**: raíz cuadrada de la varianza.

Datos 4, 6, 4, 6: media 5, cada dato se aleja 1 → varianza 1 → **desviación 1**.

Una desviación pequeña indica datos **homogéneos**.`,
          items: serie(rango, desviacion),
        },
        {
          key: 'interpretar-datos',
          title: 'Interpretar resúmenes',
          md: `## Comparar grupos

| Curso | Media | Desviación |
|---|---|---|
| 10-A | 3,8 | 0,3 |
| 10-B | 3,8 | 1,1 |

Ambos cursos tienen la misma media, pero en **10-A** las notas están más **concentradas** cerca de 3,8; en 10-B hay estudiantes muy altos y muy bajos.

> Reportar solo la media puede ocultar diferencias importantes.`,
          items: con([
            sc('Dos cursos tienen la misma media en matemáticas. El curso A tiene desviación estándar 0,4 y el B, 1,5. ¿Qué se puede afirmar?', ['Las notas de A son más parecidas entre sí', 'El curso B tiene mejores notas', 'El curso A tiene más estudiantes', 'Las notas de B son todas iguales'], 'Menor desviación = datos más concentrados: en **A** las notas son más parecidas entre sí.', { c: 'MAT-3' }),
          ], promedio(5, 50), rango),
        },
      ],
      quiz: serie(rango, desviacion),
    },
    {
      key: 'conteo',
      title: 'Técnicas de conteo',
      lessons: [
        {
          key: 'permutaciones',
          title: 'Permutaciones',
          md: `## Cuando el orden importa

¿De cuántas formas se pueden ordenar 4 libros en un estante? 4 × 3 × 2 × 1 = **4! = 24**.

**Principio multiplicativo**: si una decisión tiene m opciones y otra n, juntas tienen m × n.

Variaciones: elegir y ordenar k de n elementos → n!/(n − k)!. Primer y segundo puesto entre 8 corredores: 8 × 7 = **56**.`,
          items: serie(permutaciones),
        },
        {
          key: 'combinaciones',
          title: 'Combinaciones',
          md: `## Cuando el orden no importa

Elegir 3 delegados de un grupo de 10 (sin cargos):

C(10, 3) = 10! / (3! · 7!) = **120**

**¿Importa el orden?**
- Sí (podio, contraseña, fila): **permutación**.
- No (comité, equipo, mano de cartas): **combinación**.`,
          items: serie(combinaciones),
        },
      ],
      quiz: serie(permutaciones, combinaciones),
    },
  ],
  final: con(
    [
      sc('Se elige un comité de 3 personas entre 12 estudiantes, sin cargos. ¿Qué técnica de conteo se usa?', ['Combinación', 'Permutación', 'Principio aditivo', 'Variación con repetición'], 'En un comité sin cargos el orden **no importa**: se usa **combinación**, C(12, 3) = 220.', { c: 'MAT-3' }),
      tf('sen²α + cos²α = 1 para cualquier ángulo α.', true, 'Es la **identidad pitagórica**, consecuencia del teorema de Pitágoras en el círculo unitario.', { c: 'MAT-3' }),
    ],
    trigRazon, gradosRadianes, alturaTrig, pitagoras, circunferencia, pendiente, composicion, rango, desviacion, permutaciones, combinaciones, promedio(5, 40), trigRazon,
  ),
}
