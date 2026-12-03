import { match, ord, sc, tf, short, mc, deParejas } from '../../dsl.mjs'

const perfil = `> **New student profile**
>
> Name: Valeria Rojas · Age: 12 · From: Ibagué, Tolima
> Favorite subject: Science · Doesn't like: History
> Hobbies: playing the guitar, reading comics
> Pet: a turtle called Speedy`

const email = `> Hi Daniel,
>
> How are you? I'm in Santa Marta with my family. The beach is beautiful and the water is warm. Every morning we swim, and in the afternoon we visit different places. Tomorrow we're going to Tayrona Park! I'm sending you some photos.
>
> See you on Monday,
> Camila`

export default {
  tema: 'All about me and my school',
  summary: 'Información personal y preguntas con wh-, materias y preguntas con do/does, alimentos contables e incontables, y lectura de avisos y mensajes cortos en inglés para 6.º (A1).',
  description: 'Un curso para **6.º** (nivel **A1** del Marco Común Europeo) que presenta información personal, hace **preguntas** en presente simple, habla de las **materias** del colegio, usa **some/any, much/many** con alimentos y practica la **lectura** de avisos y mensajes cortos, como en las primeras partes de la prueba de inglés.',
  c: 'ING-1',
  objectives: ['Dar y pedir información personal con wh- questions.', 'Hacer preguntas y respuestas cortas con do / does.', 'Diferenciar sustantivos contables e incontables.', 'Comprender avisos y mensajes cortos.'],
  glossary: [['subject', 'Materia o asignatura.'], ['countable', 'Contable (se puede contar: one apple, two apples).'], ['notice', 'Aviso.'], ['hobby', 'Pasatiempo.']],
  modules: [
    {
      key: 'personal-information',
      title: 'Información personal',
      lessons: [
        {
          key: 'wh-questions',
          title: 'Wh- questions',
          md: `## Preguntas para conocer a alguien

| Pregunta | Respuesta |
|---|---|
| **What** is your name? | My name is Valeria. |
| **How old** are you? | I'm 12 (years old). |
| **Where** are you from? | I'm from Ibagué. |
| **When** is your birthday? | It's in May. |
| **Who** is your best friend? | Juliana. |
| **What** is your favorite food? | Bandeja paisa! |`,
          items: [
            sc('Pregunta para saber la edad:', ['How old are you?', 'Where are you from?', 'What is your name?'], '**How old** = qué edad.'),
            sc('**Where are you from?** — Respuesta correcta:', ['I\'m from Cali.', 'I\'m 12.', 'My name is Luis.'], 'Where = dónde: **I\'m from Cali.**'),
            match('Une cada palabra interrogativa con su significado.', [['Who', 'quién'], ['When', 'cuándo'], ['Where', 'dónde']], 'Palabras **wh-**.'),
            sc('¿Qué palabra completa? "___ is your birthday? — It\'s in July."', ['When', 'Who', 'Where'], 'Fecha: **When**.'),
          ],
        },
        {
          key: 'a-profile',
          title: 'Reading: a profile',
          md: `## Un perfil

${perfil}

Fíjate: *She **is** 12. She **is** from Ibagué. She **likes** science. She **doesn't like** history.*`,
          items: [
            sc(`${perfil}\n\nWhere is Valeria from?`, ['Ibagué', 'Santa Marta', 'Bogotá'], 'She is from **Ibagué**.'),
            sc(`${perfil}\n\nWhat is her favorite subject?`, ['Science', 'History', 'Math'], 'Her favorite subject is **science**.'),
            sc(`${perfil}\n\nWhat pet does she have?`, ['A turtle', 'A dog', 'A cat'], 'She has **a turtle** called Speedy.'),
            tf(`${perfil}\n\nValeria plays the guitar.`, true, 'Her hobbies include **playing the guitar**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué pregunta usas para saber el nombre de alguien?', ['What is your name?', 'How are you?', 'Who are you from?'], '**What is your name?**'),
        sc(`${perfil}\n\nWhat doesn't Valeria like?`, ['History', 'Comics', 'Science'], 'She **doesn\'t like history**.'),
        sc('**Who is your teacher?** — Respuesta:', ['Mrs. Gómez.', 'In Medellín.', 'At 7 o\'clock.'], 'Who = quién: una **persona**.'),
        tf('**How old** se usa para preguntar la edad.', true, 'How old = qué edad.'),
      ],
    },
    {
      key: 'school-subjects',
      title: 'Materias y preguntas con do / does',
      lessons: [
        {
          key: 'subjects',
          title: 'School subjects',
          md: `## Las materias

- **Math** → matemáticas · **Science** → ciencias
- **Spanish** → español · **English** → inglés
- **History / Social Studies** → sociales
- **Art** → artes · **Music** → música
- **P.E.** (Physical Education) → educación física
- **Technology** → tecnología

**My favorite subject is P.E. because I love sports.**`,
          items: deParejas((s) => `¿Qué materia es **${s}**?`, [['P.E.', 'Educación física'], ['Math', 'Matemáticas'], ['Art', 'Artes'], ['Science', 'Ciencias']], (s, e) => `**${s}** = ${e.toLowerCase()}.`),
        },
        {
          key: 'do-does',
          title: 'Do you…? Does she…?',
          md: `## Preguntas en presente simple

- **Do** you like math? — Yes, I **do**. / No, I **don't**.
- **Does** she play the guitar? — Yes, she **does**. / No, she **doesn't**.

Con **does**, el verbo principal **no** lleva -s: *Does he **play**…?* (no "plays").

Negativo: *He **doesn't** like history.*`,
          items: [
            sc('Completa: "___ your brother like soccer?"', ['Does', 'Do', 'Is'], 'Con he/she: **Does**.'),
            sc('Completa: "___ you have English on Mondays?"', ['Do', 'Does', 'Are'], 'Con you: **Do**.'),
            sc('¿Cuál pregunta está bien?', ['Does she speak French?', 'Does she speaks French?', 'Do she speak French?'], 'Con does, el verbo va **sin -s**.'),
            sc('**Does Valeria like history?** — Respuesta corta negativa:', ['No, she doesn\'t.', 'No, she don\'t.', 'No, she isn\'t.'], '**No, she doesn\'t.**'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué significa **Social Studies**?', ['Sociales', 'Ciencias', 'Artes'], '**Social Studies** = sociales.'),
        sc('Completa: "My friends ___ like math."', ['don\'t', 'doesn\'t', 'isn\'t'], 'Con they (my friends): **don\'t**.'),
        sc('Completa: "He ___ study on Sundays."', ['doesn\'t', 'don\'t', 'not'], 'Con he: **doesn\'t**.'),
        tf('"Do you like music?" se puede responder "Yes, I do."', true, 'Respuesta corta **afirmativa**.'),
      ],
    },
    {
      key: 'food-countable',
      title: 'Alimentos contables e incontables',
      lessons: [
        {
          key: 'countable-uncountable',
          title: 'Countable and uncountable',
          md: `## ¿Se puede contar?

- **Contables**: one **apple**, two **apples**; an **egg**, three **eggs**.
- **Incontables** (no tienen plural): **water**, **rice**, **milk**, **sugar**, **bread**.

Con incontables usamos medidas: *a glass of water*, *a bag of rice*, *a cup of coffee*.

- **some** → afirmativo: *There is some milk.*
- **any** → negativo y preguntas: *There isn't any sugar. Are there any eggs?*`,
          items: [
            mc('¿Cuáles sustantivos son incontables? (marca todos)', ['water', 'rice', 'sugar'], ['apple', 'egg'], 'Apple y egg se pueden **contar**.'),
            sc('Completa: "There isn\'t ___ milk in the fridge."', ['any', 'some', 'a'], 'Negativo: **any**.'),
            sc('Completa: "I\'d like ___ water, please."', ['some', 'any', 'many'], 'Ofrecimiento/afirmativo: **some**.'),
            sc('¿Cuál expresión es correcta?', ['a glass of water', 'a water', 'two waters of glass'], 'Incontable con medida: **a glass of water**.'),
          ],
        },
        {
          key: 'much-many',
          title: 'How much? How many?',
          md: `## Preguntar cantidades

- **How many** + contables: *How **many** apples do you want?*
- **How much** + incontables: *How **much** rice do we need?*
- **How much** también pregunta precios: *How much is the T-shirt? — It's 20.000 pesos.*

**a lot of** sirve con ambos: *a lot of friends*, *a lot of water*.`,
          items: [
            sc('Completa: "How ___ eggs do you need?"', ['many', 'much', 'any'], 'Eggs es contable: **many**.'),
            sc('Completa: "How ___ sugar do you put in your coffee?"', ['much', 'many', 'a'], 'Sugar es incontable: **much**.'),
            sc('¿Qué preguntas con **How much is this hat?**', ['El precio del sombrero', 'Cuántos sombreros hay', 'De qué color es'], 'Pregunta el **precio**.'),
            tf('**a lot of** se puede usar con contables e incontables.', true, '*a lot of friends / a lot of water*.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "Are there ___ bananas?"', ['any', 'some', 'much'], 'Pregunta: **any**.'),
        sc('Completa: "How ___ students are in your class?"', ['many', 'much', 'lot'], 'Students es contable: **many**.'),
        sc('¿Cuál es incontable?', ['bread', 'sandwich', 'orange'], '**bread** es incontable.'),
        tf('"How much is it?" sirve para preguntar el precio.', true, 'Pregunta **cuánto cuesta**.'),
      ],
    },
    {
      key: 'notices-and-messages',
      title: 'Avisos y mensajes',
      lessons: [
        {
          key: 'notices',
          title: 'Where can you see this notice?',
          md: `## Avisos (como en la prueba de inglés)

Un **aviso** es un texto corto con un propósito. Pregúntate: **¿dónde lo vería?** y **¿qué me pide?**

- **"Please keep off the grass."** → en un parque: no pisar el césped.
- **"No swimming. Dangerous currents."** → en una playa o río: no nadar.
- **"Silence, please. Students studying."** → en una biblioteca.
- **"Exit only."** → una puerta de salida.`,
          items: [
            sc('Notice: **"Please return your books before Friday."** Where can you see it?', ['In a library', 'In a hospital', 'At a swimming pool'], 'Devolver libros: **library**.'),
            sc('Notice: **"No swimming. Dangerous currents."** Where can you see it?', ['At a river or beach', 'In a classroom', 'In a supermarket'], 'Habla de corrientes: **río o playa**.'),
            sc('Notice: **"Keep off the grass."** What does it mean?', ['Don\'t walk on the grass.', 'Cut the grass.', 'Sit on the grass.'], 'No pisar el **césped**.'),
            sc('Notice: **"Turn off your phone. Exam in progress."** Where can you see it?', ['In a school', 'At a party', 'In a park'], 'Examen: **school**.'),
          ],
        },
        {
          key: 'short-messages',
          title: 'Reading: an email',
          md: `## Mensajes cortos

${email}

Para entender un mensaje: ¿**quién** escribe? ¿a **quién**? ¿**dónde** está? ¿**qué** hace? ¿**qué** va a hacer?`,
          items: [
            sc(`${email}\n\nWhere is Camila?`, ['In Santa Marta', 'In Bogotá', 'In Tayrona Park now'], 'She is **in Santa Marta**.'),
            sc(`${email}\n\nWhat does Camila do every morning?`, ['She swims', 'She visits museums', 'She sleeps late'], 'Every morning **we swim**.'),
            sc(`${email}\n\nWhere is she going tomorrow?`, ['To Tayrona Park', 'To school', 'To Bogotá'], 'Tomorrow they are going **to Tayrona Park**.'),
            tf(`${email}\n\nThe water at the beach is cold.`, false, 'The water is **warm**.'),
          ],
        },
      ],
      quiz: [
        sc('Notice: **"Wash your hands before eating."** Where can you see it?', ['In a school cafeteria', 'In a library', 'On a bus'], 'Antes de comer: **cafeteria**.'),
        sc(`${email}\n\nWho is the email for?`, ['Daniel', 'Camila', 'Her family'], 'Hi **Daniel**.'),
        sc(`${email}\n\nWhen will Camila see Daniel?`, ['On Monday', 'Tomorrow', 'Next year'], '"See you **on Monday**".'),
        tf('Para entender un aviso conviene pensar dónde lo verías.', true, 'Es la estrategia de la **parte 2** de la prueba.'),
      ],
    },
  ],
  final: [
    sc('¿Qué pregunta corresponde a la respuesta "I\'m from Neiva"?', ['Where are you from?', 'How old are you?', 'What is your name?'], '**Where are you from?**'),
    sc('Completa: "___ is your favorite singer? — Karol G."', ['Who', 'Where', 'When'], 'Una persona: **Who**.'),
    sc('Completa: "___ your sister study in the morning?"', ['Does', 'Do', 'Is'], 'Con she: **Does**.'),
    sc('Completa: "I ___ like math. It\'s difficult for me."', ['don\'t', 'doesn\'t', 'not'], 'Con I: **don\'t**.'),
    sc('¿Qué materia es **Technology**?', ['Tecnología', 'Música', 'Inglés'], '**Technology** = tecnología.'),
    sc('Completa: "There is ___ bread on the table."', ['some', 'any', 'many'], 'Afirmativo: **some**.'),
    sc('Completa: "How ___ water do you drink every day?"', ['much', 'many', 'any'], 'Water es incontable: **much**.'),
    sc('Completa: "How ___ brothers do you have?"', ['many', 'much', 'some'], 'Brothers es contable: **many**.'),
    sc('Notice: **"Fasten your seatbelt."** Where can you see it?', ['On a plane or bus', 'In a kitchen', 'In a garden'], 'Cinturón: **plane or bus**.'),
    sc(`${perfil}\n\nHow old is Valeria?`, ['12', '21', '10'], 'She is **12**.'),
    mc('¿Cuáles son contables? (marca todos)', ['apple', 'egg', 'banana'], ['milk', 'rice'], 'Milk y rice son **incontables**.'),
    ord('Ordena las palabras para formar una pregunta.', ['Does', 'he', 'play', 'soccer?'], '**Does he play soccer?**'),
  ],
}
