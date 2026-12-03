import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const tecnologia = `> **Are smartphones making us smarter?**
>
> Today, more than half of the people in the world have a smartphone. With them, we can find information in seconds, learn languages and talk to people on the other side of the planet. However, some researchers think that we are losing the ability to concentrate. A recent study found that students who kept their phones on the desk during an exam got lower scores than students who left their phones outside the classroom. The researchers suggest that the problem is not the technology itself, but how we use it.`

const cloze = `> Colombia is (1) ___ of the most biodiverse countries in the world. It has more species of birds (2) ___ any other country. Scientists (3) ___ discovered many new species in the last ten years, and they think there are many more (4) ___ to find.`

export default {
  tema: 'Experiences, conditions and technology',
  summary: 'Presente perfecto, primer condicional, tecnología y lectura de textos informativos, phrasal verbs y textos para completar en inglés para 9.º (A2–B1).',
  description: 'Un curso para **9.º** (niveles **A2–B1**) que habla de **experiencias** con el presente perfecto, de **consecuencias posibles** con el primer condicional, lee textos sobre **tecnología**, aprende **phrasal verbs** frecuentes y practica completar textos con la palabra adecuada, como en la prueba de inglés.',
  c: 'ING-2',
  objectives: ['Usar el presente perfecto con ever, never, already, yet, for y since.', 'Formar oraciones con el primer condicional.', 'Comprender textos informativos sobre tecnología.', 'Usar phrasal verbs frecuentes.', 'Completar textos con la palabra gramatical o léxica adecuada.'],
  glossary: [['present perfect', 'Tiempo que relaciona el pasado con el presente: I have visited…'], ['if', 'Si (condición).'], ['phrasal verb', 'Verbo + partícula con significado propio: give up = rendirse.'], ['research', 'Investigación.']],
  modules: [
    {
      key: 'present-perfect',
      title: 'Presente perfecto',
      lessons: [
        {
          key: 'experiences',
          title: 'Have you ever…?',
          md: `## Experiencias

**have / has + participio pasado**

- *I **have visited** Cartagena.* → He visitado Cartagena.
- *She **has never eaten** sushi.* → Ella nunca ha comido sushi.
- ***Have** you **ever been** to the sea? — Yes, I **have**. / No, I **haven't**.*

Participios irregulares: go → **gone/been**, see → **seen**, eat → **eaten**, write → **written**, do → **done**.`,
          items: [
            sc('Completa: "I ___ never seen snow."', ['have', 'has', 'am'], 'Con I: **have**.'),
            sc('Completa: "___ you ever eaten ajiaco?"', ['Have', 'Did', 'Do'], 'Experiencia: **Have you ever…?**'),
            sc('¿Cuál es el participio de **write**?', ['written', 'wrote', 'writed'], '**written**.'),
            tf('"She has visited Medellín twice" habla de una experiencia de vida.', true, 'Presente perfecto para **experiencias**.'),
          ],
        },
        {
          key: 'for-since-already-yet',
          title: 'For, since, already, yet',
          md: `## Palabras clave

- **for** + periodo de tiempo: *I have lived here **for** five years.*
- **since** + punto de inicio: *I have lived here **since** 2020.*
- **already** (ya, afirmativo): *I have **already** finished.*
- **yet** (todavía/ya, negativo y preguntas): *I haven't finished **yet**. Have you finished **yet**?*

Diferencia con el pasado simple: si dices **cuándo** (yesterday, in 2019), usa pasado simple.`,
          items: [
            sc('Completa: "We have studied English ___ six years."', ['for', 'since', 'ago'], 'Periodo: **for**.'),
            sc('Completa: "He has worked here ___ January."', ['since', 'for', 'during'], 'Punto de inicio: **since**.'),
            sc('Completa: "I haven\'t done my homework ___."', ['yet', 'already', 'since'], 'Negativo: **yet**.'),
            sc('¿Cuál oración está bien?', ['I visited Cali last year.', 'I have visited Cali last year.', 'I have visit Cali last year.'], 'Con un momento específico (last year) usamos **pasado simple**.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "She ___ already left."', ['has', 'have', 'is'], 'Con she: **has**.'),
        sc('Completa: "They have known each other ___ they were children."', ['since', 'for', 'yet'], 'Punto de inicio: **since**.'),
        sc('¿Cuál es el participio de **see**?', ['seen', 'saw', 'seed'], '**seen**.'),
        tf('"I have finished already" y "I have already finished" son correctas.', true, 'Ambas posiciones de **already** son posibles.'),
        sc('**Have you ever been to San Andrés?** — No:', ['No, I haven\'t.', 'No, I didn\'t.', 'No, I don\'t.'], 'Respuesta corta: **No, I haven\'t.**'),
      ],
    },
    {
      key: 'first-conditional',
      title: 'Primer condicional',
      lessons: [
        {
          key: 'if-will',
          title: 'If + present, will',
          md: `## Situaciones posibles

**If + presente simple, will + verbo**

- *If it **rains**, we **will stay** at home.*
- *If you **study**, you **will pass** the exam.*
- *We **won't go** if you **don't come**.*

El orden puede invertirse: *We will stay at home **if** it rains.* (sin coma).

**unless** = if not: *You won't pass **unless** you study.*`,
          items: [
            sc('Completa: "If you heat ice, it ___ ."', ['will melt', 'melted', 'melts will'], 'Consecuencia: **will melt**.'),
            sc('Completa: "If she ___ early, she will catch the bus."', ['leaves', 'will leave', 'left'], 'Después de if: **presente simple**.'),
            sc('¿Qué significa **unless**?', ['A menos que (if not)', 'Porque', 'Aunque'], '**unless** = if not.'),
            tf('"If I will see him, I will tell him" es correcto.', false, 'Después de if va **presente**: *If I see him…*'),
          ],
        },
        {
          key: 'consequences',
          title: 'Causes and consequences',
          md: `## Pensar en consecuencias

El primer condicional sirve para hablar de **problemas y soluciones reales**:

- *If we **cut** more trees, there **will be** less oxygen.*
- *If people **use** public transport, the air **will be** cleaner.*
- *If you **don't sleep** enough, you **won't concentrate** in class.*`,
          items: [
            sc('Completa: "If we don\'t save water, there ___ water for the next generations."', ['won\'t be', 'isn\'t', 'wasn\'t'], 'Consecuencia futura: **won\'t be**.'),
            sc('Completa: "If people recycle more, there ___ less garbage."', ['will be', 'is being', 'was'], '**will be**.'),
            match('Une cada condición con su consecuencia lógica.', [['If you eat too much candy,', 'you will have problems with your teeth.'], ['If it is sunny tomorrow,', 'we will go to the beach.'], ['If you don\'t hurry,', 'you will miss the bus.']], 'Condiciones **reales** y sus consecuencias.'),
            sc('¿Cuál oración usa bien el primer condicional?', ['If you practice, you will improve.', 'If you will practice, you improve.', 'If you practiced, you will improve.'], '**If + presente, will + verbo**.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "If I ___ time, I will help you."', ['have', 'will have', 'had'], 'Después de if: **have**.'),
        sc('Completa: "You will get wet ___ you take an umbrella."', ['unless', 'if', 'because'], 'A menos que: **unless**.'),
        sc('¿Qué expresa el primer condicional?', ['Situaciones posibles en el futuro', 'Hechos imposibles', 'Rutinas'], 'Situaciones **reales/posibles**.'),
        tf('En el primer condicional se puede empezar por la consecuencia.', true, '*I will call you if I have time.*'),
        sc('Completa: "If you mix red and white, you ___ pink."', ['will get', 'got', 'getting'], '**will get**.'),
      ],
    },
    {
      key: 'technology',
      title: 'Tecnología',
      lessons: [
        {
          key: 'tech-vocabulary',
          title: 'Technology vocabulary',
          md: `## Palabras de tecnología

- **download / upload** → descargar / subir
- **screen** → pantalla · **device** → dispositivo
- **password** → contraseña · **account** → cuenta
- **app** → aplicación · **charger** → cargador
- **to share** → compartir · **to post** → publicar
- **fake news** → noticias falsas

**Never share your password with anyone!**`,
          items: deParejas((w) => `¿Qué significa **${w}**?`, [['password', 'Contraseña'], ['download', 'Descargar'], ['device', 'Dispositivo'], ['charger', 'Cargador']], (w, e) => `**${w}** = ${e.toLowerCase()}.`),
        },
        {
          key: 'reading-technology',
          title: 'Reading: smartphones',
          md: `## Lectura

${tecnologia}

Estrategia: identifica la **idea principal**, los **datos** que la apoyan y la **conclusión** de los investigadores.`,
          items: [
            sc(`${tecnologia}\n\nWhat is the main idea of the text?`, ['Smartphones have benefits, but how we use them can affect concentration.', 'Smartphones are useless.', 'Everyone in the world has a smartphone.'], 'Presenta ventajas y un **problema de uso**.'),
            sc(`${tecnologia}\n\nWhat did the study find?`, ['Students with phones on the desk got lower scores.', 'Phones improve exam scores.', 'Students don\'t like exams.'], 'Phones on the desk → **lower scores**.'),
            sc(`${tecnologia}\n\nAccording to the researchers, what is the problem?`, ['How we use technology', 'Technology itself', 'The price of phones'], '"Not the technology itself, but **how we use it**".'),
            tf(`${tecnologia}\n\nThe text says that all people in the world have a smartphone.`, false, 'It says **more than half**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué significa **fake news**?', ['Noticias falsas', 'Noticias nuevas', 'Noticias de deportes'], '**fake news** = noticias falsas.'),
        sc(`${tecnologia}\n\nWhich word in the text means "investigadores"?`, ['researchers', 'students', 'people'], '**researchers**.'),
        sc('¿Qué significa **to post a photo**?', ['Publicar una foto', 'Borrar una foto', 'Imprimir una foto'], '**post** = publicar.'),
        tf('"Upload" significa subir un archivo a internet.', true, 'Lo contrario de **download**.'),
        sc(`${tecnologia}\n\nWhat can we do with smartphones, according to the text?`, ['Find information and learn languages', 'Cook food', 'Fly'], 'Find information, learn languages and **talk to people**.'),
      ],
    },
    {
      key: 'phrasal-verbs',
      title: 'Phrasal verbs',
      lessons: [
        {
          key: 'common-phrasal-verbs',
          title: 'Common phrasal verbs',
          md: `## Verbo + partícula

| Phrasal verb | Significado |
|---|---|
| **wake up** | despertarse |
| **get up** | levantarse |
| **turn on / turn off** | encender / apagar |
| **look for** | buscar |
| **look after** | cuidar |
| **give up** | rendirse, dejar (un hábito) |
| **find out** | descubrir, averiguar |
| **put on / take off** | ponerse / quitarse (ropa) |`,
          items: deParejas((p) => `¿Qué significa **${p}**?`, [['give up', 'Rendirse'], ['look after', 'Cuidar'], ['find out', 'Averiguar'], ['turn off', 'Apagar']], (p, e) => `**${p}** = ${e.toLowerCase()}.`),
        },
        {
          key: 'phrasal-verbs-in-context',
          title: 'Phrasal verbs in context',
          md: `## En contexto

- *Please **turn off** your phones during the class.*
- *I'm **looking for** my keys. Have you seen them?*
- *My grandmother **looks after** my little brother.*
- *Don't **give up**! You can do it.*
- *It's cold. **Put on** your jacket.*`,
          items: [
            sc('Completa: "It\'s dark. Can you ___ the light?"', ['turn on', 'give up', 'look after'], 'Encender: **turn on**.'),
            sc('Completa: "I can\'t find my phone. I\'m ___ it."', ['looking for', 'looking after', 'giving up'], 'Buscar: **looking for**.'),
            sc('Completa: "The exam is difficult, but don\'t ___ !"', ['give up', 'turn on', 'take off'], 'No te rindas: **give up**.'),
            sc('Completa: "It\'s hot. ___ your sweater."', ['Take off', 'Put on', 'Look for'], 'Quitarse: **take off**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué significa **wake up**?', ['Despertarse', 'Levantar pesas', 'Caminar'], '**wake up** = despertarse.'),
        sc('Completa: "Who will ___ your dog while you travel?"', ['look after', 'look for', 'find out'], 'Cuidar: **look after**.'),
        sc('Completa: "I want to ___ the truth."', ['find out', 'turn off', 'put on'], 'Averiguar: **find out**.'),
        tf('"Put on" significa ponerse una prenda.', true, '*Put on your shoes.*'),
        sc('¿Qué significa **give up smoking**?', ['Dejar de fumar', 'Empezar a fumar', 'Fumar más'], '**give up** = dejar un hábito.'),
      ],
    },
    {
      key: 'cloze-texts',
      title: 'Completar textos',
      lessons: [
        {
          key: 'grammar-in-context',
          title: 'Grammar in context',
          md: `## Leer y completar (como en la prueba)

En algunas partes de la prueba debes elegir la palabra que completa un texto. Fíjate en:

- **Gramática**: tiempo verbal, preposiciones, artículos, pronombres.
- **Colocaciones**: palabras que suelen ir juntas (*more … than*, *one of the …*).
- **Sentido**: la palabra debe tener lógica en el contexto.

${cloze}`,
          items: [
            sc(`${cloze}\n\nWhich word goes in (1)?`, ['one', 'a', 'some'], '"**one** of the most…" es una colocación.'),
            sc(`${cloze}\n\nWhich word goes in (2)?`, ['than', 'that', 'then'], 'Comparativo: "more … **than**".'),
            sc(`${cloze}\n\nWhich word goes in (3)?`, ['have', 'has', 'are'], '"Scientists **have** discovered" (presente perfecto).'),
            sc(`${cloze}\n\nWhich word goes in (4)?`, ['still', 'already', 'ever'], '"many more **still** to find" = todavía por encontrar.'),
          ],
        },
        {
          key: 'vocabulary-in-context',
          title: 'Vocabulary in context',
          md: `## La palabra precisa

Elige la palabra que encaja por **significado**:

- *I'm very **tired**; I need to sleep.* (no *tiring*)
- *The movie was **boring**; I fell asleep.* (no *bored*)
- *She **made** a mistake.* / *He **did** his homework.* (make vs. do)
- *Can you **borrow** me…?* ✗ → *Can you **lend** me…?* ✓`,
          items: [
            sc('Completa: "The class was so ___ that I almost fell asleep."', ['boring', 'bored', 'bore'], 'Describe la clase: **boring**.'),
            sc('Completa: "I ___ a mistake in the exam."', ['made', 'did', 'took'], 'Colocación: **make a mistake**.'),
            sc('Completa: "Could you ___ me your notes? I\'ll return them tomorrow."', ['lend', 'borrow', 'take'], 'Prestar a alguien: **lend**.'),
            sc('Completa: "I always ___ my homework after lunch."', ['do', 'make', 'have'], 'Colocación: **do homework**.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "Colombia is famous ___ its coffee."', ['for', 'of', 'by'], 'Colocación: **famous for**.'),
        sc('Completa: "I\'m ___ in history. It\'s my favorite subject."', ['interested', 'interesting', 'interest'], 'Cómo me siento: **interested**.'),
        sc('Completa: "She is good ___ math."', ['at', 'in', 'on'], 'Colocación: **good at**.'),
        tf('En los textos para completar hay que fijarse en la gramática y en el sentido.', true, 'Ambos determinan la **respuesta**.'),
        sc('Completa: "I\'m looking forward ___ seeing you."', ['to', 'for', 'at'], 'Colocación: **look forward to**.'),
      ],
    },
  ],
  final: [
    sc('Completa: "I ___ lived in Pasto since 2018."', ['have', 'has', 'am'], '**have lived**.'),
    sc('Completa: "Has he finished his project ___?"', ['yet', 'already', 'since'], 'Pregunta: **yet**.'),
    sc('Completa: "We have been friends ___ ten years."', ['for', 'since', 'ago'], 'Periodo: **for**.'),
    sc('Completa: "If you ___ the bus, you will be late."', ['miss', 'will miss', 'missed'], 'Después de if: **presente**.'),
    sc('Completa: "If it rains tomorrow, the match ___ cancelled."', ['will be', 'is', 'was'], '**will be**.'),
    sc(`${tecnologia}\n\nWhat do the researchers suggest?`, ['The problem is how we use technology.', 'We must ban all phones.', 'Technology is always bad.'], 'The problem is **how we use it**.'),
    sc('¿Qué significa **account**?', ['Cuenta (usuario)', 'Cargador', 'Pantalla'], '**account** = cuenta.'),
    sc('Completa: "Please ___ the TV. Nobody is watching it."', ['turn off', 'turn on', 'look for'], 'Apagar: **turn off**.'),
    sc('Completa: "Who is going to ___ the baby tonight?"', ['look after', 'look for', 'give up'], 'Cuidar: **look after**.'),
    sc(`${cloze}\n\nWhat is the text about?`, ['Colombia\'s biodiversity', 'Colombian music', 'Technology'], 'It is about **biodiversity**.'),
    sc('Completa: "I was ___ because the movie was very long."', ['bored', 'boring', 'bore'], 'Cómo me sentí: **bored**.'),
    mc('¿Cuáles son phrasal verbs? (marca todos)', ['give up', 'find out', 'wake up'], ['beautiful', 'quickly'], 'Los otros son adjetivo y **adverbio**.'),
    match('Une cada palabra con su uso en el presente perfecto.', [['for', 'periodo de tiempo'], ['since', 'punto de inicio'], ['yet', 'negativo y preguntas']], 'Palabras clave del **presente perfecto**.'),
    ord('Ordena las palabras para formar una oración.', ['If', 'you', 'study,', 'you', 'will', 'pass'], '**If you study, you will pass.**'),
  ],
}
