import { match, ord, sc, short, tf, mc, deParejas } from '../../dsl.mjs'

const fabula = `> **La hormiga y la paloma**
>
> Una hormiga bajó a beber a un arroyo y la corriente la arrastró. Una paloma que estaba en una rama vio lo que pasaba, arrancó una hoja y la dejó caer al agua. La hormiga subió a la hoja y llegó a la orilla. Días después, un cazador apuntaba a la paloma con su honda. La hormiga lo vio y le mordió el pie. El cazador gritó, falló el tiro y la paloma escapó volando.
>
> *Moraleja: haz el bien sin mirar a quién; algún día te lo devolverán.*`

const noticia = `> **Estudiantes de Ráquira siembran 300 árboles**
>
> *Ráquira, Boyacá, 15 de abril.* Ayer, 120 estudiantes de la Institución Educativa San Antonio sembraron 300 árboles nativos cerca de la quebrada del pueblo. La actividad hizo parte del proyecto ambiental del colegio. "Queremos que la quebrada vuelva a tener agua todo el año", dijo Mariana, estudiante de quinto. Los árboles fueron donados por la alcaldía.`

const poema = `> **El río**
>
> Baja el río cantando
> entre piedras de cristal,
> lleva peces de colores
> y un secreto para el mar.`

export default {
  tema: 'Fábulas, noticias y poemas',
  summary: 'Fábulas con moraleja, noticias, poemas con rima, idea principal, sinónimos y antónimos para 3.º.',
  description: 'Un curso para **3.º** que lee tres tipos de textos —**fábulas, noticias y poemas**— para encontrar su idea principal y su propósito. También trabaja sinónimos, antónimos y el sujeto y el predicado de la oración.',
  c: 'LC-1',
  objectives: ['Identificar la moraleja de una fábula.', 'Responder qué, quién, cuándo y dónde en una noticia.', 'Reconocer rima y versos en un poema.', 'Usar sinónimos y antónimos.', 'Distinguir sujeto y predicado.'],
  glossary: [['moraleja', 'Enseñanza que deja una fábula.'], ['verso', 'Cada línea de un poema.'], ['sinónimo', 'Palabra que significa lo mismo que otra: feliz – contento.'], ['antónimo', 'Palabra de significado contrario: alto – bajo.']],
  modules: [
    {
      key: 'fabulas',
      title: 'Fábulas',
      lessons: [
        {
          key: 'que-es-una-fabula',
          title: '¿Qué es una fábula?',
          md: `## Animales que enseñan

Una **fábula** es una historia corta, casi siempre con **animales que hablan y actúan como personas**, que termina con una **moraleja** (una enseñanza).

${fabula}`,
          items: [
            sc(`${fabula}\n\n¿Cómo ayudó la paloma a la hormiga?`, ['Le tiró una hoja al agua.', 'La sacó con el pico.', 'Llamó a otras hormigas.'], 'La paloma **dejó caer una hoja** para que la hormiga subiera.'),
            sc(`${fabula}\n\n¿Cómo ayudó la hormiga a la paloma?`, ['Mordió el pie del cazador.', 'Le avisó a la paloma.', 'Escondió la honda.'], 'La hormiga **mordió el pie del cazador** y este falló el tiro.'),
            tf(`${fabula}\n\nLos personajes de esta fábula son animales que actúan como personas.`, true, 'La hormiga y la paloma **piensan y ayudan** como lo haría una persona.'),
            sc('¿Qué tiene una fábula al final?', ['Una moraleja', 'Un índice', 'Una receta'], 'Las fábulas terminan con una **moraleja**.'),
          ],
        },
        {
          key: 'la-moraleja',
          title: 'La moraleja',
          md: `## Encontrar la enseñanza

Si la fábula no dice la moraleja, puedes descubrirla:

1. ¿Qué hizo cada personaje?
2. ¿Qué consecuencia tuvo?
3. ¿Qué debería aprender quien lee?

Ejemplo: en *La liebre y la tortuga*, la liebre se confía y pierde la carrera. Moraleja: **la constancia vale más que la rapidez**.`,
          items: [
            sc(`${fabula}\n\n¿Cuál es la moraleja?`, ['Haz el bien sin mirar a quién.', 'Las palomas son más fuertes que las hormigas.', 'No hay que beber agua de los arroyos.'], 'La fábula lo dice al final: **haz el bien sin mirar a quién**.'),
            sc('En una fábula, un zorro se burla de un cuervo y termina sin comida por ser orgulloso. ¿Qué moraleja le queda mejor?', ['El orgullo trae problemas.', 'Los cuervos vuelan alto.', 'Hay que comer queso.'], 'La consecuencia viene del **orgullo**: esa es la enseñanza.'),
            ord(`${fabula}\n\nOrdena los hechos.`, ['La hormiga cayó al arroyo.', 'La paloma tiró una hoja.', 'El cazador apuntó a la paloma.', 'La hormiga mordió al cazador.'], 'Primero la paloma ayuda a la hormiga y después la hormiga devuelve el favor.'),
            tf('La moraleja siempre es el título de la fábula.', false, 'La moraleja es la **enseñanza**; suele estar al final o hay que deducirla.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué es una moraleja?', ['La enseñanza de una fábula', 'El nombre del autor', 'El lugar de la historia'], 'La **moraleja** es la enseñanza.'),
        sc(`${fabula}\n\n¿Qué palabra describe mejor a la paloma?`, ['Solidaria', 'Egoísta', 'Perezosa'], 'Ayudó sin esperar nada: es **solidaria**.'),
        tf('Las fábulas suelen ser historias largas, de muchos capítulos.', false, 'Las fábulas son **cortas**.'),
      ],
    },
    {
      key: 'noticias',
      title: 'La noticia',
      lessons: [
        {
          key: 'partes-de-la-noticia',
          title: 'Partes de una noticia',
          md: `## Informar lo que pasó

Una **noticia** cuenta un hecho real y reciente. Tiene:

- **Titular**: frase corta que resume.
- **Entrada**: lugar y fecha.
- **Cuerpo**: los detalles.

${noticia}`,
          items: [
            sc(`${noticia}\n\n¿Cuántos árboles sembraron?`, ['300', '120', '15'], 'Sembraron **300** árboles; 120 es el número de estudiantes.'),
            sc(`${noticia}\n\n¿Dónde ocurrió el hecho?`, ['En Ráquira, Boyacá', 'En Bogotá', 'En una ciudad de la costa'], 'La entrada dice **Ráquira, Boyacá**.'),
            sc(`${noticia}\n\n¿Cuál es el titular?`, ['Estudiantes de Ráquira siembran 300 árboles', 'Ráquira, Boyacá, 15 de abril', 'Los árboles fueron donados por la alcaldía'], 'El **titular** es la frase corta del principio que resume la noticia.'),
            tf(`${noticia}\n\nLa noticia cuenta un hecho inventado.`, false, 'Las noticias informan **hechos reales**.'),
          ],
        },
        {
          key: 'preguntas-de-la-noticia',
          title: 'Qué, quién, cuándo, dónde y por qué',
          md: `## Las preguntas clave

Una buena noticia responde:

| Pregunta | En la noticia de Ráquira |
|---|---|
| ¿Qué pasó? | Sembraron 300 árboles |
| ¿Quiénes? | 120 estudiantes |
| ¿Cuándo? | El 14 de abril (ayer) |
| ¿Dónde? | Cerca de la quebrada |
| ¿Por qué? | Para que la quebrada tenga agua |

Busca estas respuestas cada vez que leas una noticia.`,
          items: [
            sc(`${noticia}\n\n¿Por qué sembraron los árboles?`, ['Para que la quebrada tenga agua todo el año.', 'Para vender madera.', 'Para ganar un premio.'], 'Mariana lo explica: **"queremos que la quebrada vuelva a tener agua todo el año"**.'),
            sc(`${noticia}\n\n¿Quién donó los árboles?`, ['La alcaldía', 'Los estudiantes', 'Mariana'], 'Los árboles fueron donados por **la alcaldía**.'),
            match('Une cada pregunta con su respuesta según la noticia.', [['¿Quiénes?', '120 estudiantes'], ['¿Qué?', 'sembraron árboles'], ['¿Dónde?', 'cerca de la quebrada']], 'Así se organiza la información de una noticia.'),
            sc(`${noticia}\n\nLas palabras entre comillas son:`, ['Lo que dijo una persona', 'El título', 'Una pregunta'], 'Las **comillas** muestran las palabras exactas que dijo alguien (una cita).'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué parte de la noticia resume el hecho en pocas palabras?', ['El titular', 'El cuerpo', 'La firma'], 'El **titular** resume la noticia.'),
        sc('¿Qué propósito tiene una noticia?', ['Informar un hecho real', 'Enseñar una moraleja', 'Dar los pasos de una receta'], 'La noticia **informa**.'),
        sc(`${noticia}\n\n¿Qué proyecto tiene el colegio?`, ['Un proyecto ambiental', 'Un proyecto de música', 'Un proyecto de fútbol'], 'La siembra hizo parte del **proyecto ambiental**.'),
      ],
    },
    {
      key: 'poesia-y-palabras',
      title: 'Poesía y palabras',
      lessons: [
        {
          key: 'versos-y-rima',
          title: 'Versos y rima',
          md: `## El poema

Un **poema** se escribe en **versos** (líneas) que se agrupan en **estrofas**.

${poema}

La **rima** es la repetición de sonidos al final de los versos: *crist**al*** y *m**ar*** riman porque terminan en "-al"/"-ar" parecido; en rima perfecta, como *canción – corazón*, se repiten los mismos sonidos desde la última vocal acentuada.`,
          items: [
            sc(`${poema}\n\n¿Cuántos versos tiene el poema?`, ['4', '2', '6'], 'Cada línea es un verso: hay **4**.'),
            sc('¿Qué palabra rima con **canción**?', ['corazón', 'cantar', 'canto'], 'Can-**ción** y cora-**zón** terminan con el mismo sonido "-ón".'),
            sc(`${poema}\n\n¿Qué hace el río en el poema?`, ['Baja cantando.', 'Se seca.', 'Duerme.'], 'El primer verso dice: "Baja el río **cantando**".'),
            tf(`${poema}\n\nEn el poema, el río hace cosas de persona, como cantar y tener un secreto.`, true, 'El poeta le da al río acciones humanas: **canta** y **lleva un secreto**.'),
          ],
        },
        {
          key: 'sinonimos-antonimos-oracion',
          title: 'Sinónimos, antónimos y la oración',
          md: `## Palabras parecidas y contrarias

- **Sinónimos** (significan lo mismo): bonito – lindo; rápido – veloz.
- **Antónimos** (significan lo contrario): día – noche; abrir – cerrar.

## Sujeto y predicado

En "**Los niños** *juegan en el parque*":

- **Sujeto**: de quién se habla → *Los niños*.
- **Predicado**: lo que se dice del sujeto → *juegan en el parque*.

Pregunta al verbo "¿quién juega?" para encontrar el sujeto.`,
          items: [
            ...deParejas((p) => `¿Cuál es un **antónimo** de **${p}**?`, [['alto', 'bajo'], ['frío', 'caliente'], ['alegre', 'triste']], (a, b) => `**${a}** y **${b}** tienen significados contrarios.`),
            sc('En "Mi abuela teje una ruana", ¿cuál es el sujeto?', ['Mi abuela', 'teje una ruana', 'una ruana'], '¿Quién teje? **Mi abuela**: ese es el sujeto.'),
          ],
        },
      ],
      quiz: [
        match('Une cada palabra con su sinónimo.', [['contento', 'feliz'], ['veloz', 'rápido'], ['hermoso', 'lindo']], 'Los sinónimos significan lo mismo.'),
        sc('En "El cóndor vuela sobre los Andes", ¿cuál es el predicado?', ['vuela sobre los Andes', 'El cóndor', 'los Andes'], 'El predicado dice qué hace el sujeto: **vuela sobre los Andes**.'),
        sc('¿Cómo se llama cada línea de un poema?', ['Verso', 'Párrafo', 'Título'], 'Cada línea es un **verso**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué texto tiene moraleja?', ['La fábula', 'La noticia', 'La receta'], 'La **fábula** deja una moraleja.'),
    sc('¿Qué texto informa un hecho real y reciente?', ['La noticia', 'El poema', 'La fábula'], 'La **noticia** informa hechos reales.'),
    sc(`${fabula}\n\n¿Por qué el cazador falló el tiro?`, ['Porque la hormiga le mordió el pie.', 'Porque llovía.', 'Porque la paloma se escondió.'], 'El mordisco de la hormiga lo hizo **gritar y fallar**.'),
    sc(`${noticia}\n\n¿Qué dato responde a la pregunta "¿quiénes?"?`, ['120 estudiantes', '300 árboles', 'La quebrada'], '**120 estudiantes** realizaron la siembra.'),
    sc('¿Qué palabra rima con **estrella**?', ['bella', 'estrellar', 'cielo'], 'Estr-**ella** y b-**ella** riman.'),
    sc('¿Cuál es un sinónimo de **contento**?', ['alegre', 'triste', 'cansado'], '**Contento** y **alegre** significan lo mismo.'),
    sc('En "La profesora explica la tarea", ¿cuál es el sujeto?', ['La profesora', 'explica la tarea', 'la tarea'], '¿Quién explica? **La profesora**.'),
    tf('Un poema se escribe en versos.', true, 'Los poemas se escriben en **versos** agrupados en estrofas.'),
  ],
}
