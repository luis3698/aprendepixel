import { match, ord, sc, short, tf } from '../../dsl.mjs'

const cuento = `> **El gato Pirulo**
>
> Pirulo es un gato gris. Vive en una finca con Ana. Un día, Pirulo subió a un árbol y no podía bajar. Ana trajo una escalera y lo bajó. Pirulo le dio un beso con su nariz fría.`

export default {
  tema: 'Leo mis primeras historias',
  summary: 'Sílabas, palabras, oraciones con mayúscula y punto, y cuentos cortos para empezar a leer en 1.º.',
  description: 'Un curso para **1.º** con palabras de la casa y del campo, oraciones cortas y cuentos sencillos. Aprenderás a unir sílabas, a escribir oraciones con mayúscula y punto, y a contar quién hizo qué en una historia.',
  c: 'LC-1',
  objectives: ['Unir sílabas para leer palabras.', 'Leer oraciones cortas y reconocer la mayúscula y el punto.', 'Identificar personajes y hechos de un cuento corto.', 'Ordenar los sucesos de una historia.'],
  glossary: [['sílaba', 'Cada golpe de voz de una palabra: ca-sa tiene 2 sílabas.'], ['oración', 'Grupo de palabras que dice algo completo; empieza con mayúscula y termina en punto.'], ['personaje', 'Quien participa en una historia.']],
  modules: [
    {
      key: 'silabas-y-palabras',
      title: 'Sílabas y palabras',
      lessons: [
        {
          key: 'unimos-silabas',
          title: 'Unimos sílabas',
          md: `## Palabras por pedacitos

Las palabras se forman con **sílabas**. Aplaude mientras dices cada una:

- **ma – no** → mano (2 aplausos)
- **pe – lo – ta** → pelota (3 aplausos)
- **sol** → sol (1 aplauso)

Si juntas **ca** + **sa**, lees **casa**. Si cambias una sílaba, cambia la palabra: **ca**sa → **me**sa.`,
          items: [
            sc('¿Qué palabra se forma con **pa** + **to**?', ['pato', 'topa', 'paso'], '**pa** + **to** = **pato**.'),
            sc('¿Cuántas sílabas tiene la palabra **mariposa**?', ['4', '3', '2'], 'ma – ri – po – sa: **4** sílabas.'),
            short('Une las sílabas y escribe la palabra: **lu** + **na**', ['luna'], '**lu** + **na** = **luna**.'),
          ],
        },
        {
          key: 'palabras-y-dibujos',
          title: 'Palabras de mi casa',
          md: `## Leemos palabras

Lee despacio, sílaba por sílaba, y luego la palabra completa:

| Sílabas | Palabra |
|---|---|
| me – sa | mesa |
| ca – ma | cama |
| va – so | vaso |
| ga – lli – na | gallina |

> Cuando leas una palabra nueva, piensa: ¿qué es? ¿la he visto? Así entiendes lo que lees.`,
          items: [
            match('Une cada palabra con lo que es.', [['vaso', 'sirve para tomar agua'], ['cama', 'sirve para dormir'], ['mesa', 'sirve para comer encima']], 'Leer es entender: el vaso es para tomar agua, la cama para dormir y la mesa para poner la comida.'),
            sc('¿Cuál palabra empieza igual que **gato**?', ['gallina', 'pato', 'mesa'], '**Ga**to y **ga**llina empiezan con la sílaba **ga**.'),
            sc('¿Qué palabra está bien escrita?', ['perro', 'pero', 'perrro'], 'El animal que ladra se escribe **perro**, con rr.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué palabra se forma con **me** + **sa**?', ['mesa', 'sama', 'masa'], '**me** + **sa** = **mesa**.'),
        sc('¿Cuántas sílabas tiene **sol**?', ['1', '2', '3'], '**sol** se dice de un solo golpe de voz: 1 sílaba.'),
        short('Escribe la palabra que se forma con **ga** + **to**.', ['gato'], '**ga** + **to** = **gato**.'),
      ],
    },
    {
      key: 'oraciones',
      title: 'Oraciones',
      lessons: [
        {
          key: 'leer-oraciones',
          title: 'Leemos oraciones',
          md: `## Una idea completa

Una **oración** dice algo completo:

- **El perro come.**
- **Mi mamá canta en la cocina.**

Fíjate:
1. Empieza con **mayúscula** (E, M).
2. Termina con **punto** (.).
3. Las palabras van **separadas** por espacios.

"perro el come" no es una oración: las palabras están desordenadas.`,
          items: [
            sc('¿Cuál está escrita como una oración?', ['La vaca da leche.', 'la vaca da leche', 'vaca La leche da.'], 'Empieza con **mayúscula**, tiene las palabras en orden y termina con **punto**.'),
            ord('Ordena las palabras para formar una oración.', ['El', 'niño', 'juega', 'fútbol.'], 'La oración es: **El niño juega fútbol.**'),
            tf('La oración "Ana tiene un loro." empieza con mayúscula.', true, 'Empieza con **A** mayúscula y termina con punto.'),
          ],
        },
        {
          key: 'entender-oraciones',
          title: '¿Qué dice la oración?',
          md: `## Leer para entender

Lee: **Luis come un mango maduro.**

- ¿Quién? → **Luis**
- ¿Qué hace? → **come**
- ¿Qué come? → **un mango maduro**

Hazte siempre estas preguntas cuando leas: **¿quién?, ¿qué hace?, ¿dónde?, ¿cuándo?**`,
          items: [
            sc('Lee: "Sara riega las flores del patio." ¿Quién riega las flores?', ['Sara', 'el patio', 'las flores'], 'La oración dice que **Sara** riega las flores.'),
            sc('Lee: "El bus llega a las siete." ¿Qué llega?', ['El bus', 'Las siete', 'La escuela'], 'Lo que llega es **el bus**.'),
            sc('Lee: "Los pájaros cantan en el árbol." ¿Dónde cantan?', ['En el árbol', 'En la casa', 'En el río'], 'Cantan **en el árbol**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué le falta a la oración "mi papá cocina arroz."?', ['La mayúscula al inicio', 'El punto final', 'Nada, está completa'], 'Una oración empieza con **mayúscula**: "Mi papá cocina arroz."'),
        sc('Lee: "Tomás pinta un barco azul." ¿De qué color es el barco?', ['Azul', 'Rojo', 'Verde'], 'El texto dice que el barco es **azul**.'),
        ord('Ordena para formar la oración.', ['La', 'luna', 'brilla', 'de', 'noche.'], '**La luna brilla de noche.**'),
      ],
    },
    {
      key: 'cuentos-cortos',
      title: 'Cuentos cortos',
      lessons: [
        {
          key: 'personajes',
          title: '¿Quién está en el cuento?',
          md: `## Los personajes

Los **personajes** son quienes viven la historia: personas, animales o hasta objetos que hablan.

${cuento}

En este cuento los personajes son **Pirulo** (un gato) y **Ana**.`,
          items: [
            sc(`${cuento}\n\n¿Qué animal es Pirulo?`, ['Un gato', 'Un perro', 'Un pájaro'], 'El cuento dice: "Pirulo es un **gato** gris".'),
            sc(`${cuento}\n\n¿Quién ayudó a Pirulo?`, ['Ana', 'Su mamá', 'Un vecino'], '**Ana** trajo una escalera y lo bajó.'),
            tf(`${cuento}\n\nPirulo vive en una ciudad.`, false, 'El cuento dice que vive en una **finca**.'),
          ],
        },
        {
          key: 'que-paso',
          title: '¿Qué pasó primero?',
          md: `## Inicio, problema y final

Los cuentos tienen un orden:

1. **Inicio**: conocemos a los personajes. *Pirulo vive en una finca con Ana.*
2. **Problema**: algo pasa. *Pirulo sube a un árbol y no puede bajar.*
3. **Final**: se resuelve. *Ana lo baja con una escalera.*

Para recordar un cuento, piensa: **¿qué pasó primero, luego y al final?**`,
          items: [
            ord(`${cuento}\n\nOrdena lo que pasó.`, ['Pirulo subió a un árbol.', 'Ana trajo una escalera.', 'Pirulo le dio un beso a Ana.'], 'Primero subió al árbol, luego Ana trajo la escalera y al final Pirulo le dio un beso.'),
            sc(`${cuento}\n\n¿Cuál fue el problema del cuento?`, ['Pirulo no podía bajar del árbol.', 'Ana perdió la escalera.', 'Pirulo tenía hambre.'], 'El problema es que **Pirulo no podía bajar** del árbol.'),
            sc(`${cuento}\n\n¿Cómo se sintió Pirulo al final?`, ['Agradecido', 'Enojado', 'Triste'], 'Le dio un beso a Ana: estaba **agradecido**.'),
          ],
        },
      ],
      quiz: [
        sc('En un cuento, ¿cómo se llaman quienes viven la historia?', ['Personajes', 'Títulos', 'Dibujos'], 'Quienes viven la historia son los **personajes**.'),
        ord('Ordena las partes de un cuento.', ['Inicio', 'Problema', 'Final'], 'Un cuento tiene **inicio**, **problema** y **final**.'),
        sc(`${cuento}\n\n¿Dónde se subió Pirulo?`, ['A un árbol', 'Al techo', 'A una silla'], 'Pirulo **subió a un árbol**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué palabra se forma con **ca** + **ba** + **llo**?', ['caballo', 'callabo', 'bacallo'], '**ca** + **ba** + **llo** = **caballo**.'),
    sc('¿Cuál es una oración bien escrita?', ['El río es largo.', 'el río es largo', 'Río el largo es.'], 'Tiene **mayúscula**, orden y **punto**.'),
    sc('Lee: "Pedro come pan con queso." ¿Qué come Pedro?', ['Pan con queso', 'Arroz', 'Una fruta'], 'Pedro come **pan con queso**.'),
    tf('Las oraciones terminan con un punto.', true, 'Sí: al final de una oración va un **punto**.'),
    sc(`${cuento}\n\n¿Cómo es Pirulo?`, ['Gris', 'Negro', 'Blanco'], 'El cuento dice que es un gato **gris**.'),
    sc('¿Qué parte del cuento cuenta cómo se solucionó el problema?', ['El final', 'El inicio', 'El título'], 'El problema se resuelve en el **final**.'),
  ],
}
