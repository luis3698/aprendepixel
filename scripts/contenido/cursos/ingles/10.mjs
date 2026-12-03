import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const articulo = `> **The silletas of Medellín**
>
> Every August, during the Flower Festival in Medellín, farmers from Santa Elena carry huge wooden structures full of flowers on their backs. These structures, called *silletas*, can weigh more than 70 kilograms. Originally, silletas were used to carry people and goods along the steep mountain paths. Today, the Parade of the Silleteros is considered a cultural heritage of the nation, and it attracts thousands of tourists every year. For many families, making a silleta is a tradition that has been passed down from grandparents to grandchildren.`

const opinion = `> Many teenagers believe that social media helps them stay connected with friends. Although this is partly true, spending too much time online can increase feelings of anxiety and loneliness. Instead of banning social media, schools should teach students how to use it responsibly.`

export default {
  tema: 'Hypotheses, processes and culture',
  summary: 'Segundo condicional, voz pasiva, estilo indirecto, conectores, lectura inferencial y cultura en inglés para 10.º (B1).',
  description: 'Un curso para **10.º** (nivel **B1**) que imagina situaciones hipotéticas con el **segundo condicional**, describe procesos con la **voz pasiva**, reporta lo que otros dijeron, usa **conectores** para argumentar y lee textos más largos para hacer **inferencias** sobre cultura y sociedad.',
  c: 'ING-1',
  objectives: ['Usar el segundo condicional para situaciones hipotéticas.', 'Describir procesos y hechos con la voz pasiva.', 'Reportar afirmaciones y preguntas en estilo indirecto.', 'Usar conectores de contraste, causa y consecuencia.', 'Hacer inferencias y reconocer la intención del autor.'],
  glossary: [['would', 'Auxiliar del condicional: haría.'], ['passive voice', 'Voz pasiva: el objeto se vuelve sujeto (The cake was made…).'], ['although', 'Aunque.'], ['heritage', 'Patrimonio.']],
  modules: [
    {
      key: 'second-conditional',
      title: 'Segundo condicional',
      lessons: [
        {
          key: 'if-i-were',
          title: 'If I were…',
          md: `## Situaciones imaginarias

**If + pasado simple, would + verbo**

- *If I **had** a lot of money, I **would travel** around the world.*
- *If I **were** you, I **would study** more.* (con *be* se usa **were** para todas las personas)
- *What **would** you **do** if you **found** a wallet?*

Diferencia:
- 1.ª condicional (posible): *If it rains, I will stay home.*
- 2.ª condicional (improbable/imaginario): *If it snowed in Cartagena, I would be surprised.*`,
          items: [
            sc('Completa: "If I ___ a superpower, I would fly."', ['had', 'have', 'will have'], 'Segundo condicional: **had**.'),
            sc('Completa: "If I were you, I ___ apologize."', ['would', 'will', 'am'], '**would** + verbo.'),
            sc('¿Cuál expresa una situación imaginaria?', ['If I lived on the Moon, I would see the Earth.', 'If it rains, I will take an umbrella.', 'I live in Cali.'], 'Situación improbable: **segundo condicional**.'),
            sc('Completa: "If she ___ more time, she would learn to play the guitar."', ['had', 'has', 'would have'], 'Después de if: **pasado**.'),
            tf('"If I were you" es correcto aunque el sujeto sea I.', true, 'En el condicional se usa **were** para todas las personas.'),
          ],
        },
        {
          key: 'giving-advice-hypotheses',
          title: 'Advice and dilemmas',
          md: `## Consejos y dilemas

- Dar consejo: ***If I were you, I would** talk to the teacher.*
- Dilemas: *What **would** you **do if** you **saw** someone cheating in an exam?*
- Deseos: *I **wish** I **had** a dog.* (me gustaría tener…)

Formas cortas: **I'd** = I would · **wouldn't** = would not.`,
          items: [
            sc('Tu amigo no entiende una tarea. ¿Qué consejo le das?', ['If I were you, I would ask the teacher.', 'If I am you, I will ask.', 'I were you ask the teacher.'], '**If I were you, I would…**'),
            sc('¿Qué significa **I\'d travel**?', ['Yo viajaría', 'Yo viajé', 'Yo viajo'], '**I\'d** = I would: viajaría.'),
            sc('Completa: "I wish I ___ taller."', ['were', 'am', 'will be'], 'Deseo irreal: **were**.'),
            match('Une cada inicio con el final más lógico.', [['If I won the lottery,', 'I would buy a house for my parents.'], ['If I were the president,', 'I would improve public schools.'], ['If I could speak to animals,', 'I would ask my dog what he thinks.']], 'Situaciones **hipotéticas**.'),
            tf('"Wouldn\'t" es la forma corta de "would not".', true, 'wouldn\'t = would not.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "If I ___ in Bogotá, I would visit the Gold Museum every week."', ['lived', 'live', 'will live'], 'Segundo condicional: **lived**.'),
        sc('Completa: "What ___ you do if you met your favorite singer?"', ['would', 'will', 'did'], '**would**.'),
        sc('¿Qué tipo de condicional es "If it rains, we will cancel the trip"?', ['Primero (posible)', 'Segundo (imaginario)', 'Ninguno'], 'Situación **posible**: primer condicional.'),
        tf('El segundo condicional habla de situaciones reales y muy probables.', false, 'Habla de situaciones **imaginarias o improbables**.'),
      ],
    },
    {
      key: 'passive-voice',
      title: 'Voz pasiva',
      lessons: [
        {
          key: 'passive-present-past',
          title: 'Is made / was built',
          md: `## Lo importante es la acción, no quién la hace

**be + participio pasado**

- Presente: *Coffee **is grown** in Colombia.* → El café se cultiva en Colombia.
- Pasado: *Bogotá **was founded** in 1538.* → Bogotá fue fundada en 1538.
- *by* indica quién lo hizo: *"One Hundred Years of Solitude" **was written by** García Márquez.*

Activa: *Farmers **grow** coffee.* → Pasiva: *Coffee **is grown** by farmers.*`,
          items: [
            sc('Completa: "Coffee ___ in many regions of Colombia."', ['is grown', 'grows by', 'is grow'], 'Pasiva presente: **is grown**.'),
            sc('Completa: "Cartagena ___ in 1533."', ['was founded', 'is founded', 'founded'], 'Pasiva pasado: **was founded**.'),
            sc('Completa: "The telephone was invented ___ Alexander Graham Bell."', ['by', 'for', 'of'], 'Quién lo hizo: **by**.'),
            sc('¿Cuál es la pasiva de "People speak Spanish in Colombia"?', ['Spanish is spoken in Colombia.', 'Spanish speaks in Colombia.', 'Spanish was speaking in Colombia.'], '**is spoken**.'),
            tf('En la voz pasiva se usa el verbo be + participio.', true, 'Ejemplo: *was built*.'),
          ],
        },
        {
          key: 'describing-processes',
          title: 'Describing a process',
          md: `## ¿Cómo se hace?

La voz pasiva es ideal para describir **procesos**:

**How chocolate is made**
1. Cocoa beans **are harvested**.
2. They **are fermented** and **dried** in the sun.
3. The beans **are roasted**.
4. They **are ground** into a paste.
5. Sugar and milk **are added**.

Conectores de secuencia: **first, then, after that, finally**.`,
          items: [
            ord('Ordena el proceso del chocolate.', ['The beans are harvested', 'They are fermented and dried', 'They are roasted', 'Sugar and milk are added'], 'Así se hace el **chocolate**.'),
            sc('Completa: "After that, the beans ___ in big ovens."', ['are roasted', 'roast', 'is roasting'], 'Pasiva: **are roasted**.'),
            sc('¿Por qué se usa la voz pasiva para describir procesos?', ['Porque importa la acción más que quién la hace', 'Porque es más corta', 'Porque es más antigua'], 'El foco está en **la acción**.'),
            sc('Completa: "Paper ___ from trees."', ['is made', 'makes', 'is make'], '**is made**.'),
            tf('"First, then, finally" son conectores de secuencia.', true, 'Ordenan los **pasos** de un proceso.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "The Gold Museum ___ by thousands of tourists every year."', ['is visited', 'visits', 'is visit'], '**is visited**.'),
        sc('Completa: "These photos ___ last summer."', ['were taken', 'was taken', 'took'], 'Plural pasado: **were taken**.'),
        sc('¿Quién escribió *Cien años de soledad*? "It was written ___ García Márquez."', ['by', 'from', 'with'], '**by**.'),
        tf('"The house built in 1990" es una oración pasiva correcta.', false, 'Falta el verbo be: *The house **was** built in 1990.*'),
      ],
    },
    {
      key: 'reported-speech',
      title: 'Estilo indirecto',
      lessons: [
        {
          key: 'reporting-statements',
          title: 'He said that…',
          md: `## Contar lo que otro dijo

Al reportar, el verbo suele **retroceder** un tiempo:

| Directo | Indirecto |
|---|---|
| "I **am** tired." | She said (that) she **was** tired. |
| "I **like** pizza." | He said he **liked** pizza. |
| "I **will** call you." | She said she **would** call me. |
| "I **can** swim." | He said he **could** swim. |

También cambian pronombres y expresiones de tiempo: *today → that day*, *tomorrow → the next day*.`,
          items: [
            sc('"I am happy," said Ana. → Ana said she ___ happy.', ['was', 'is', 'were'], 'am → **was**.'),
            sc('"I will help you," said Juan. → Juan said he ___ help me.', ['would', 'will', 'can'], 'will → **would**.'),
            sc('"I can dance," said Luis. → Luis said he ___ dance.', ['could', 'can', 'would can'], 'can → **could**.'),
            sc('"I live in Cúcuta," she said. → She said she ___ in Cúcuta.', ['lived', 'lives', 'is living'], 'live → **lived**.'),
            tf('En estilo indirecto, "tomorrow" suele cambiar a "the next day".', true, 'Cambian las **expresiones de tiempo**.'),
          ],
        },
        {
          key: 'reporting-questions',
          title: 'She asked if…',
          md: `## Reportar preguntas

- Preguntas sí/no → **if / whether**: "Are you ready?" → *She asked **if** I **was** ready.*
- Preguntas wh- → la palabra wh- + orden de afirmación: "Where do you live?" → *He asked me **where I lived**.* (no "where did I live")
- Órdenes → **told + to**: "Close the door." → *She **told** me **to close** the door.*`,
          items: [
            sc('"Do you like music?" → She asked me ___ I liked music.', ['if', 'that', 'what'], 'Pregunta sí/no: **if**.'),
            sc('"Where do you study?" → He asked me where ___ .', ['I studied', 'did I study', 'do I study'], 'Orden de afirmación: **I studied**.'),
            sc('"Sit down." → The teacher told us ___ down.', ['to sit', 'sit', 'sitting'], 'Órdenes: **told + to**.'),
            sc('"What time is it?" → She asked what time ___ .', ['it was', 'was it', 'is it'], 'Orden de afirmación: **it was**.'),
            tf('Al reportar una pregunta, no se usa signo de interrogación.', true, 'Se vuelve una **oración afirmativa**.'),
          ],
        },
      ],
      quiz: [
        sc('"I don\'t know," he said. → He said he ___ know.', ['didn\'t', 'doesn\'t', 'don\'t'], 'don\'t → **didn\'t**.'),
        sc('"Are you hungry?" → She asked ___ I was hungry.', ['whether', 'that', 'what'], '**whether** (= if).'),
        sc('"Don\'t be late." → My mom told me ___ late.', ['not to be', 'don\'t be', 'not be'], 'Orden negativa: **not to be**.'),
        tf('En estilo indirecto, "will" cambia a "would".', true, 'Retrocede un **tiempo**.'),
      ],
    },
    {
      key: 'linking-words',
      title: 'Conectores',
      lessons: [
        {
          key: 'contrast-cause-effect',
          title: 'Although, because, so, however',
          md: `## Conectar ideas

| Relación | Conectores |
|---|---|
| **Contraste** | but, although, however, even though, on the other hand |
| **Causa** | because, because of, since, as |
| **Consecuencia** | so, therefore, as a result |
| **Adición** | and, also, in addition, moreover |
| **Ejemplo** | for example, such as |

*It was raining; **however**, we went out.*
*She studied hard, **so** she passed.*`,
          items: deParejas((c) => `¿Qué relación expresa **${c}**?`, [['however', 'Contraste'], ['therefore', 'Consecuencia'], ['because', 'Causa'], ['moreover', 'Adición'], ['for example', 'Ejemplo']], (c, r) => `**${c}** expresa ${r.toLowerCase()}.`),
        },
        {
          key: 'reading-opinion',
          title: 'Reading: an opinion',
          md: `## Conectores en un texto de opinión

${opinion}

- **Although** introduce una concesión (reconoce algo de la postura contraria).
- **Instead of** presenta una alternativa.
- **should** expresa la propuesta del autor.`,
          items: [
            sc(`${opinion}\n\nWhat is the author's opinion?`, ['Schools should teach responsible use of social media.', 'Social media should be banned.', 'Social media has no risks.'], 'Propone **enseñar a usarla responsablemente**.'),
            sc(`${opinion}\n\nWhat does "Although this is partly true" do?`, ['It accepts part of the other view before disagreeing.', 'It gives an example.', 'It ends the text.'], 'Es una **concesión**.'),
            sc(`${opinion}\n\nAccording to the text, what can too much time online cause?`, ['Anxiety and loneliness', 'Better grades', 'More sleep'], '**Anxiety and loneliness**.'),
            sc('Completa: "I was tired; ___, I finished my homework."', ['however', 'so', 'because'], 'Contraste: **however**.'),
            tf(`${opinion}\n\nThe author wants to ban social media in schools.`, false, 'Dice "**instead of banning**".'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "___ it was cold, we went swimming."', ['Although', 'Because', 'So'], 'Contraste: **Although**.'),
        sc('Completa: "He didn\'t study, ___ he failed the test."', ['so', 'although', 'however'], 'Consecuencia: **so**.'),
        sc('Completa: "The game was cancelled ___ the rain."', ['because of', 'because', 'so'], '+ sustantivo: **because of**.'),
        tf('"In addition" sirve para agregar una idea.', true, 'Expresa **adición**.'),
      ],
    },
    {
      key: 'reading-inference',
      title: 'Lectura inferencial',
      lessons: [
        {
          key: 'literal-and-inferential',
          title: 'Reading between the lines',
          md: `## Literal e inferencial

${articulo}

- **Literal**: lo que el texto dice (*silletas can weigh more than 70 kg*).
- **Inferencial**: lo que se deduce (*carrying a silleta requires a lot of strength and practice*).
- **Intención**: ¿por qué lo escribió el autor? (informar, persuadir, entretener).`,
          items: [
            sc(`${articulo}\n\nWhen is the Flower Festival?`, ['In August', 'In December', 'In April'], '**Every August**.'),
            sc(`${articulo}\n\nWhat were silletas originally used for?`, ['To carry people and goods', 'To decorate churches', 'To sell flowers abroad'], 'To carry **people and goods**.'),
            sc(`${articulo}\n\nWhat can we infer about the silleteros?`, ['They need great strength and practice.', 'They are all young tourists.', 'They live in Bogotá.'], 'Cargar más de 70 kg exige **fuerza y práctica** (inferencia).'),
            sc(`${articulo}\n\nWhat is the main purpose of the text?`, ['To inform about a cultural tradition', 'To sell flowers', 'To criticize the festival'], 'Su intención es **informar**.'),
            tf(`${articulo}\n\nThe tradition is passed down from generation to generation.`, true, '"Passed down from grandparents to grandchildren".'),
          ],
        },
        {
          key: 'vocabulary-from-context',
          title: 'Guessing words from context',
          md: `## Adivinar el significado

Cuando no conoces una palabra:

1. Mira las **palabras cercanas**.
2. Piensa qué **tipo de palabra** es (verbo, sustantivo, adjetivo).
3. Busca **pistas**: ejemplos, sinónimos, contrastes.

En el texto, *steep mountain paths*: si los caminos son de montaña y se necesitaban silletas para cargar, **steep** debe significar **empinado**.`,
          items: [
            sc(`${articulo}\n\nWhat does "steep" mean in "steep mountain paths"?`, ['Empinado', 'Plano', 'Mojado'], 'Caminos de montaña difíciles: **empinados**.'),
            sc(`${articulo}\n\nWhat does "heritage" mean?`, ['Patrimonio', 'Problema', 'Mercado'], '"Cultural **heritage** of the nation" = patrimonio.'),
            sc(`${articulo}\n\nIn the text, "huge" is closest in meaning to…`, ['very big', 'very small', 'very old'], '**huge** = muy grande.'),
            sc('"The road was so narrow that two cars couldn\'t pass." What does "narrow" mean?', ['Estrecho', 'Ancho', 'Largo'], 'Si dos carros no caben, es **estrecho**.'),
            tf('El contexto puede ayudar a entender palabras desconocidas.', true, 'Es una estrategia clave de **lectura**.'),
          ],
        },
      ],
      quiz: [
        sc(`${articulo}\n\nWhere do the farmers who make silletas come from?`, ['Santa Elena', 'Cartagena', 'Pasto'], 'From **Santa Elena**.'),
        sc(`${articulo}\n\nWhy does the parade attract tourists?`, ['It is an important cultural tradition.', 'It is free food.', 'It is a sports event.'], 'Es un **patrimonio cultural**.'),
        sc('¿Qué tipo de pregunta es "What can we infer…?"', ['Inferencial', 'Literal', 'Gramatical'], 'Pide **deducir**.'),
        tf('Una inferencia debe apoyarse en información del texto.', true, 'No es una **suposición** sin base.'),
      ],
    },
  ],
  final: [
    sc('Completa: "If I ___ rich, I would build a library in my town."', ['were', 'am', 'will be'], 'Segundo condicional: **were**.'),
    sc('Completa: "What would you do if you ___ a million pesos on the street?"', ['found', 'find', 'will find'], 'Después de if: **found**.'),
    sc('Completa: "Emeralds ___ in Boyacá."', ['are mined', 'mine', 'are mine'], 'Pasiva: **are mined**.'),
    sc('Completa: "___ in the 18th century?" (this church / build)', ['Was this church built', 'Did this church built', 'This church built'], 'Pregunta en voz pasiva: **Was this church built…?**'),
    sc('"I am studying," she said. → She said she ___ studying.', ['was', 'is', 'were'], 'am → **was**.'),
    sc('"Can you help me?" he asked. → He asked if I ___ help him.', ['could', 'can', 'will'], 'can → **could**.'),
    sc('Completa: "She is very smart; ___, she is very humble."', ['moreover', 'because', 'so'], 'Adición: **moreover**.'),
    sc('Completa: "We stayed at home ___ it was raining."', ['because', 'although', 'however'], 'Causa: **because**.'),
    sc(`${articulo}\n\nHow heavy can a silleta be?`, ['More than 70 kilograms', 'Less than 5 kilograms', 'Exactly 20 kilograms'], '**More than 70 kg**.'),
    sc(`${opinion}\n\nWhich word introduces the author's proposal?`, ['should', 'although', 'many'], '"Schools **should** teach…"'),
    sc('¿Qué expresa "If I were you, I wouldn\'t do that"?', ['Un consejo', 'Una orden militar', 'Un hecho pasado'], 'Es un **consejo**.'),
    sc('¿Cuál es la voz pasiva de "They built this bridge in 1950"?', ['This bridge was built in 1950.', 'This bridge built in 1950.', 'This bridge is building in 1950.'], '**was built**.'),
    mc('¿Cuáles son conectores de contraste? (marca todos)', ['however', 'although', 'but'], ['therefore', 'because'], 'Therefore es consecuencia y because, **causa**.'),
    match('Une cada estructura con su uso.', [['If + past, would', 'situación imaginaria'], ['be + participle', 'voz pasiva'], ['said that + past', 'estilo indirecto']], 'Estructuras clave del **curso**.'),
    ord('Ordena las palabras para formar una oración pasiva.', ['The', 'cake', 'was', 'made', 'by', 'my', 'grandmother'], '**The cake was made by my grandmother.**'),
  ],
}
