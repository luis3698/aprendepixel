import { serie, valorPosicional, suma, resta, sumaRepetida, grupos, tabla, reparto, division, relacionMultDiv, dinero, hora, medirCm, comparar } from './_gen.mjs'

const T = [2, 3, 4, 5, 10]

export default {
  tema: 'Multiplico y divido',
  summary: 'Números hasta 999, sumas y restas llevando, multiplicación (tablas del 2, 3, 4, 5 y 10) y división como reparto.',
  description: 'Un curso para **2.º** en el que das el gran paso: **multiplicar** (sumar grupos iguales) y **dividir** (repartir en partes iguales). También repasas centenas, sumas y restas llevando, el dinero y la hora.',
  c: 'MAT-2',
  objectives: ['Leer, escribir y comparar números hasta 999.', 'Sumar y restar llevando y prestando.', 'Multiplicar con las tablas del 2, 3, 4, 5 y 10.', 'Dividir repartiendo en partes iguales.', 'Resolver problemas con dinero, tiempo y longitudes.'],
  glossary: [
    ['centena', 'Un grupo de **100** unidades (10 decenas).'],
    ['multiplicar', 'Sumar varias veces el mismo número: 3 × 4 = 4 + 4 + 4.'],
    ['dividir', 'Repartir una cantidad en partes iguales.'],
    ['factor', 'Cada número que se multiplica: en 3 × 4, los factores son 3 y 4.'],
  ],
  modules: [
    {
      key: 'centenas-y-operaciones',
      title: 'Centenas, sumas y restas',
      lessons: [
        {
          key: 'hasta-999',
          title: 'Números hasta 999',
          md: `## Unidades, decenas y centenas

Diez decenas forman una **centena** (100).

| Centenas | Decenas | Unidades | Número |
|---|---|---|---|
| 3 | 4 | 7 | **347** |
| 5 | 0 | 9 | **509** |

En **347**: el 3 vale **300**, el 4 vale **40** y el 7 vale **7**. Por eso decimos que el **valor** de una cifra depende de su **posición**.

Para comparar 347 y 374, mira primero las centenas (iguales), luego las decenas: 4 < 7, así que **347 < 374**.`,
          items: serie(valorPosicional(3), comparar(999)),
        },
        {
          key: 'llevar-y-prestar',
          title: 'Sumar llevando y restar prestando',
          md: `## Sumar llevando

48 + 37: las unidades suman 8 + 7 = **15**. Escribimos el **5** y **llevamos 1** decena. Decenas: 4 + 3 + 1 = **8**. Resultado: **85**.

## Restar prestando

52 − 27: no podemos quitar 7 de 2, así que **pedimos prestada** una decena: el 2 se vuelve **12** y el 5 se vuelve **4**.

- Unidades: 12 − 7 = **5**
- Decenas: 4 − 2 = **2**
- Resultado: **25**. Comprueba: 25 + 27 = 52.`,
          items: serie(suma(99), resta(99)),
        },
      ],
      quiz: serie(valorPosicional(3), suma(500), resta(500)),
    },
    {
      key: 'multiplicacion',
      title: 'La multiplicación',
      lessons: [
        {
          key: 'grupos-iguales',
          title: 'Grupos iguales',
          md: `## Multiplicar es sumar grupos iguales

Si hay **4 platos** con **3 buñuelos** cada uno, puedes sumar:

3 + 3 + 3 + 3 = **12**

o **multiplicar**: **4 × 3 = 12** (se lee "cuatro por tres").

- El primer número dice **cuántos grupos** hay.
- El segundo dice **cuántos hay en cada grupo**.
- El resultado se llama **producto**.

> El orden no cambia el resultado: 4 × 3 = 3 × 4 = 12.`,
          items: serie(sumaRepetida(T), grupos(T)),
        },
        {
          key: 'tablas',
          title: 'Las tablas del 2, 3, 4, 5 y 10',
          md: `## Trucos para las tablas

- **Tabla del 2**: es el doble. 2 × 7 = 7 + 7 = **14**.
- **Tabla del 10**: agrega un cero. 10 × 6 = **60**.
- **Tabla del 5**: siempre termina en **0** o en **5**. 5 × 8 = **40**.
- **Tabla del 4**: es el doble del doble. 4 × 6 → 6 + 6 = 12 → 12 + 12 = **24**.
- **Tabla del 3**: cuenta de 3 en 3: 3, 6, 9, 12, 15…

Practica un poco cada día: con el tiempo te las sabrás de memoria.`,
          items: serie(tabla(T)),
        },
      ],
      quiz: serie(tabla(T), grupos(T)),
    },
    {
      key: 'division',
      title: 'La división y los problemas',
      lessons: [
        {
          key: 'repartir',
          title: 'Repartir en partes iguales',
          md: `## Dividir es repartir

Si repartes **12 mangos** entre **3 amigos** en partes iguales, cada uno recibe **4**.

Lo escribimos **12 ÷ 3 = 4** (se lee "doce dividido entre tres").

¿Cómo saberlo? Busca en la tabla del 3 el número que da 12: **3 × 4 = 12**. Por eso **12 ÷ 3 = 4**.

> Multiplicar y dividir son operaciones **inversas**: una deshace lo que hace la otra.`,
          items: serie(reparto(T), division(T), relacionMultDiv(T)),
        },
        {
          key: 'problemas-cotidianos',
          title: 'Dinero, hora y medidas',
          md: `## Problemas de todos los días

**Dinero.** Si pagas con un billete de $5.000 algo que cuesta $3.200, te devuelven 5.000 − 3.200 = **$1.800**.

**La hora.** Una clase que empieza a las 8:00 y dura 2 horas termina a las **10:00**. Media hora son **30 minutos**.

**Medidas.** Medimos longitudes cortas en **centímetros (cm)** con la regla. 100 cm forman **1 metro (m)**.

Lee bien el problema, piensa qué operación sirve (sumar, restar, multiplicar o dividir) y comprueba tu respuesta.`,
          items: serie(dinero, hora, medirCm),
        },
      ],
      quiz: serie(reparto(T), dinero, division(T)),
    },
  ],
  final: serie(valorPosicional(3), suma(500), resta(500), grupos(T), tabla(T), reparto(T), division(T), dinero),
}
