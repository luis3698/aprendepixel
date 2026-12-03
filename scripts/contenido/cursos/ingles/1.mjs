import { match, ord, sc, tf, short, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Hello! Colores, números y animales',
  summary: 'Saludos, colores, números del 1 al 10, objetos del salón y animales en inglés para 1.º.',
  description: 'Un curso para **1.º** para dar los primeros pasos en inglés jugando: **saludar**, nombrar **colores**, contar del **1 al 10** y reconocer los objetos del salón y algunos **animales**.',
  c: 'ING-2',
  objectives: ['Saludar y despedirse en inglés.', 'Nombrar colores básicos.', 'Contar del 1 al 10.', 'Reconocer objetos del salón y animales.'],
  glossary: [['hello', 'Hola.'], ['goodbye', 'Adiós.'], ['color', 'Color.'], ['number', 'Número.']],
  modules: [
    {
      key: 'greetings-and-colors',
      title: 'Saludos y colores',
      lessons: [
        {
          key: 'hello-goodbye',
          title: 'Hello and goodbye',
          md: `## Saludamos en inglés

| Inglés | Español |
|---|---|
| **Hello! / Hi!** | ¡Hola! |
| **Good morning** | Buenos días |
| **Good afternoon** | Buenas tardes |
| **Goodbye! / Bye!** | ¡Adiós! |
| **My name is Ana.** | Me llamo Ana. |
| **Thank you** | Gracias |`,
          items: [
            sc('¿Qué significa **Hello**?', ['Hola', 'Adiós', 'Gracias'], '**Hello** = Hola.'),
            sc('¿Cómo se dice **Adiós** en inglés?', ['Goodbye', 'Hello', 'Please'], '**Goodbye** = Adiós.'),
            sc('Por la mañana saludas a tu profesora. ¿Qué le dices?', ['Good morning', 'Good night', 'Goodbye'], 'En la mañana: **Good morning**.'),
          ],
        },
        {
          key: 'colors',
          title: 'Colors',
          md: `## Los colores

- **red** → rojo 🔴
- **blue** → azul 🔵
- **yellow** → amarillo 🟡
- **green** → verde 🟢
- **orange** → naranja 🟠
- **black** → negro ⚫
- **white** → blanco ⚪

> La bandera de Colombia es **yellow, blue and red**.`,
          items: deParejas((c) => `¿Qué color es **${c}**?`, [['red', 'Rojo'], ['green', 'Verde'], ['yellow', 'Amarillo']], (c, e) => `**${c}** = ${e.toLowerCase()}.`),
        },
      ],
      quiz: [
        sc('¿Cómo se dice **azul** en inglés?', ['blue', 'black', 'brown'], 'Azul = **blue**.'),
        sc('¿Qué significa **Thank you**?', ['Gracias', 'Hola', 'Por favor'], '**Thank you** = Gracias.'),
        ord('Ordena los colores de la bandera de Colombia de arriba hacia abajo.', ['yellow', 'blue', 'red'], 'Amarillo, azul y rojo.'),
      ],
    },
    {
      key: 'numbers-and-classroom',
      title: 'Números y salón de clase',
      lessons: [
        {
          key: 'numbers-1-10',
          title: 'Numbers 1 to 10',
          md: `## Contamos en inglés

| | | | | |
|---|---|---|---|---|
| 1 **one** | 2 **two** | 3 **three** | 4 **four** | 5 **five** |
| 6 **six** | 7 **seven** | 8 **eight** | 9 **nine** | 10 **ten** |

> ¿Cuántos dedos tienes en una mano? **Five!**`,
          items: [
            sc('¿Qué número es **three**?', ['3', '8', '2'], '**three** = 3.'),
            sc('¿Cómo se dice **7** en inglés?', ['seven', 'six', 'eleven'], '7 = **seven**.'),
            ord('Ordena los números de menor a mayor.', ['one', 'two', 'three', 'four'], 'one, two, three, four = 1, 2, 3, 4.'),
          ],
        },
        {
          key: 'classroom-objects',
          title: 'In the classroom',
          md: `## Objetos del salón

- **pencil** → lápiz ✏️
- **book** → libro 📘
- **notebook** → cuaderno 📓
- **eraser** → borrador
- **chair** → silla 🪑
- **table** → mesa
- **bag** → maleta 🎒`,
          items: [
            match('Une cada palabra con su significado.', [['pencil', 'lápiz'], ['book', 'libro'], ['chair', 'silla']], 'Objetos del **salón de clase**.'),
            sc('¿Qué significa **bag**?', ['Maleta', 'Mesa', 'Borrador'], '**bag** = maleta.'),
            short('Escribe en inglés la palabra **libro**.', ['book', 'a book'], 'Libro = **book**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué número es **ten**?', ['10', '2', '12'], '**ten** = 10.'),
        sc('¿Cómo se dice **lápiz** en inglés?', ['pencil', 'pen', 'paper'], 'Lápiz = **pencil**.'),
        sc('¿Cuánto es **two + two**?', ['four', 'three', 'five'], '2 + 2 = 4 = **four**.'),
      ],
    },
    {
      key: 'animals',
      title: 'Animales',
      lessons: [
        {
          key: 'farm-animals',
          title: 'Farm animals',
          md: `## Animales de la finca

- **dog** → perro 🐶
- **cat** → gato 🐱
- **cow** → vaca 🐄
- **horse** → caballo 🐴
- **chicken** → gallina 🐔
- **pig** → cerdo 🐷

¿Qué dice la vaca? **Moo!** ¿Y el perro? **Woof!**`,
          items: deParejas((a) => `¿Qué animal es **${a}**?`, [['dog', 'Perro'], ['cow', 'Vaca'], ['horse', 'Caballo']], (a, e) => `**${a}** = ${e.toLowerCase()}.`),
        },
        {
          key: 'animals-and-colors',
          title: 'Animals and colors',
          md: `## Describimos animales

Podemos decir el **color** de un animal:

- **A black cat.** → Un gato negro.
- **A white horse.** → Un caballo blanco.
- **A yellow bird.** → Un pájaro amarillo.

En inglés, el color va **antes** del animal: *black cat* (no "cat black").`,
          items: [
            sc('¿Qué significa **a white horse**?', ['Un caballo blanco', 'Un perro negro', 'Una vaca blanca'], '**white** = blanco, **horse** = caballo.'),
            sc('¿Cómo se dice **un gato negro**?', ['a black cat', 'a cat black', 'a blue cat'], 'El color va antes: **a black cat**.'),
            tf('**bird** significa pájaro.', true, '**bird** = pájaro.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se dice **gato** en inglés?', ['cat', 'dog', 'cow'], 'Gato = **cat**.'),
        sc('¿Qué animal hace **Woof!**?', ['dog', 'cat', 'cow'], 'El **perro**.'),
        sc('¿Qué significa **a red bird**?', ['Un pájaro rojo', 'Un pájaro azul', 'Un gato rojo'], '**red** = rojo.'),
      ],
    },
  ],
  final: [
    sc('¿Qué significa **Good morning**?', ['Buenos días', 'Buenas noches', 'Adiós'], '**Good morning** = Buenos días.'),
    sc('¿Cómo se dice **verde** en inglés?', ['green', 'gray', 'red'], 'Verde = **green**.'),
    sc('¿Qué número es **five**?', ['5', '4', '9'], '**five** = 5.'),
    sc('¿Qué significa **notebook**?', ['Cuaderno', 'Lápiz', 'Silla'], '**notebook** = cuaderno.'),
    sc('¿Cómo se dice **perro** en inglés?', ['dog', 'pig', 'cat'], 'Perro = **dog**.'),
    tf('**yellow** significa amarillo.', true, '**yellow** = amarillo.'),
  ],
}
