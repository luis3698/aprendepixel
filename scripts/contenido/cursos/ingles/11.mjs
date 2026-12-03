import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const lectura = `> **Volunteering abroad: is it always helpful?**
>
> Every year, thousands of young people travel to other countries to volunteer. They build schools, teach English or work in hospitals. Many of them come back with unforgettable memories and a new view of the world. However, some experts warn that short-term volunteering can sometimes do more harm than good. When volunteers without training take jobs that local workers could do, they may reduce employment opportunities in the community. Moreover, children in orphanages may suffer when volunteers form close relationships with them and then leave after a few weeks. The experts do not say that people should stop volunteering. Instead, they recommend choosing organizations that work with local communities and that ask volunteers for specific skills.`

const cloze = `> Learning a second language has many advantages. (1) ___ example, bilingual people often find it easier to concentrate. Studies (2) ___ that they also switch between tasks more quickly. In addition, speaking another language (3) ___ more job opportunities. (4) ___, learning a language takes time and effort, so it is important to practice every day.`

export default {
  tema: 'Inglés para Saber 11',
  summary: 'Las siete partes de la prueba de inglés de Saber 11: avisos, definiciones, conversaciones, textos para completar y comprensión de lectura literal, inferencial y crítica (A2–B1).',
  description: 'Un curso para **11.º** que entrena cada parte de la prueba de **Inglés** de Saber 11 (55 preguntas): significado de **avisos**, relación de **palabras con definiciones**, **conversaciones** cortas, textos para **completar** (gramática y léxico) y **comprensión de lectura** literal, inferencial y de la intención del autor.',
  c: 'ING-1',
  objectives: ['Reconocer el propósito y el lugar de un aviso.', 'Relacionar palabras con sus definiciones.', 'Elegir la intervención adecuada en una conversación.', 'Completar textos con la forma gramatical y la palabra adecuadas.', 'Comprender textos de forma literal, inferencial y crítica.'],
  glossary: [['notice', 'Aviso corto con un propósito.'], ['cloze', 'Texto con espacios para completar.'], ['purpose', 'Propósito o intención.'], ['skim / scan', 'Leer rápido para la idea general / buscar un dato específico.']],
  modules: [
    {
      key: 'notices-and-definitions',
      title: 'Partes 1 y 2: definiciones y avisos',
      lessons: [
        {
          key: 'word-definitions',
          title: 'Words and definitions',
          md: `## Parte 1: relacionar palabras y descripciones

Lees una **descripción** y eliges la palabra que corresponde. Pistas:

- ¿Es una **persona**, un **lugar**, un **objeto**?
- Palabras clave: *"You can find it…"*, *"A person who…"*, *"You use it to…"*.

Ejemplo: *"A person who flies planes."* → **pilot**.`,
          items: deParejas((d) => `Which word matches this description? **"${d}"**`, [['A person who designs buildings.', 'architect'], ['You use it to see things that are very small.', 'microscope'], ['A place where you can borrow books.', 'library'], ['A person who takes care of animals\' health.', 'vet'], ['You need it to enter another country.', 'passport']], (d, w) => `"${d}" → **${w}**.`),
        },
        {
          key: 'notices',
          title: 'Where can you see these notices?',
          md: `## Parte 2: avisos

Lees un **aviso** y eliges **dónde** podrías verlo (o qué significa).

Estrategia: identifica las **palabras clave** del aviso (*passengers, platform, check-in, prescription, lifeguard*).

| Palabra clave | Lugar probable |
|---|---|
| passengers, platform | train or bus station |
| check-in, boarding | airport |
| prescription | pharmacy |
| lifeguard | swimming pool or beach |`,
          items: [
            sc('**"Passengers must show their tickets before boarding."** Where can you see this?', ['At a bus or train station', 'In a library', 'In a classroom'], '*Passengers, tickets, boarding* → **station**.'),
            sc('**"Medicines only with a doctor\'s prescription."** Where can you see this?', ['In a pharmacy', 'In a supermarket', 'In a cinema'], '*Prescription* → **pharmacy**.'),
            sc('**"Do not swim when the lifeguard is not present."** Where can you see this?', ['At a swimming pool', 'In a museum', 'At a restaurant'], '*Lifeguard* → **swimming pool**.'),
            sc('**"Please do not feed the animals."** Where can you see this?', ['At a zoo', 'At a bank', 'In a hospital'], 'Animales → **zoo**.'),
            sc('**"Out of order. Please use the stairs."** What does it mean?', ['The elevator is not working.', 'The stairs are closed.', 'The building is new.'], '*Out of order* = **no funciona**.'),
          ],
        },
      ],
      quiz: [
        sc('"A person who serves food in a restaurant." Which word?', ['waiter', 'chef', 'farmer'], '**waiter** (mesero).'),
        sc('**"Silence, please. Exam in progress."** Where can you see this?', ['In a school', 'At a party', 'At a market'], 'Examen → **school**.'),
        sc('**"Check-in closes 40 minutes before departure."** Where can you see this?', ['At an airport', 'In a park', 'At a bakery'], '*Check-in, departure* → **airport**.'),
        tf('En la parte 2 de la prueba hay que reconocer el propósito y el lugar de un aviso.', true, 'Es la estrategia de **avisos**.'),
        sc('"You use it to cut paper." Which word?', ['scissors', 'glue', 'ruler'], '**scissors** (tijeras).'),
      ],
    },
    {
      key: 'conversations',
      title: 'Parte 3: conversaciones',
      lessons: [
        {
          key: 'everyday-exchanges',
          title: 'Everyday exchanges',
          md: `## Elegir la respuesta adecuada

Lees lo que dice una persona y eliges la **respuesta más natural**. Cuidado con las opciones que repiten palabras pero no tienen sentido.

| A dice… | B responde… |
|---|---|
| *Do you mind if I open the window?* | *Not at all. Go ahead.* |
| *I've lost my keys!* | *Oh no! Where did you last see them?* |
| *Shall we meet at six?* | *Six is perfect for me.* |
| *How long have you lived here?* | *For about three years.* |`,
          items: [
            sc('**"Do you mind if I sit here?"**', ['No, not at all. Go ahead.', 'Yes, I sit here every day.', 'I mind my business.'], '*Do you mind…?* → **Not at all** (no me molesta).'),
            sc('**"I failed my driving test."**', ['Oh, I\'m sorry. You\'ll pass next time.', 'Congratulations!', 'Yes, I drive a car.'], 'Ante una mala noticia: **empatía**.'),
            sc('**"How long does the trip take?"**', ['About two hours.', 'Two times.', 'By bus.'], '*How long* pregunta **duración**.'),
            sc('**"Could you tell me the way to the station?"**', ['Sure. Go straight and turn left.', 'Yes, I could.', 'The station is old.'], 'Pide indicaciones: **da la dirección**.'),
            sc('**"Shall we go to the cinema tonight?"**', ['Sounds great!', 'Yes, I shall cinema.', 'Last night.'], 'Invitación: **Sounds great!**'),
          ],
        },
        {
          key: 'functions-of-language',
          title: 'Functions of language',
          md: `## Funciones comunicativas

- **Pedir permiso**: *May I…? / Can I…? / Do you mind if…?*
- **Ofrecer**: *Would you like…? / Shall I help you?*
- **Sugerir**: *Why don't we…? / How about…? / Let's…*
- **Opinar**: *In my opinion… / I think…*
- **Estar de acuerdo / en desacuerdo**: *I agree. / I'm not sure about that.*
- **Disculparse y responder**: *I apologize. — Never mind.*`,
          items: [
            match('Une cada expresión con su función.', [['Why don\'t we go to the park?', 'sugerir'], ['May I use your computer?', 'pedir permiso'], ['Shall I carry your bag?', 'ofrecer ayuda']], 'Funciones del **lenguaje**.'),
            sc('**"I think homework should be banned."** — Respond with polite disagreement:', ['I\'m not sure about that. It helps us practice.', 'Never mind.', 'You\'re welcome.'], 'Desacuerdo cortés: **I\'m not sure about that**.'),
            sc('**"Would you like me to help you?"**', ['That\'s very kind of you, thanks.', 'Yes, I would like me.', 'No, I don\'t like you.'], 'Aceptar ayuda: **That\'s very kind of you**.'),
            sc('**"I\'m sorry I forgot your birthday."**', ['Never mind. It doesn\'t matter.', 'Happy birthday!', 'I forgot it too.'], 'A una disculpa: **Never mind**.'),
            tf('"How about…?" sirve para hacer una sugerencia.', true, '*How about going to the beach?*'),
          ],
        },
      ],
      quiz: [
        sc('**"Can you lend me some money?"**', ['Sorry, I don\'t have any.', 'Yes, I can money.', 'I lent it yesterday you.'], 'Respuesta **natural**.'),
        sc('**"What do you do?"**', ['I\'m a nurse.', 'I\'m doing my homework.', 'I do it.'], '*What do you do?* pregunta por la **profesión**.'),
        sc('**"Let\'s order a pizza."**', ['Good idea! I\'m hungry.', 'Yes, I order.', 'Pizza is Italy.'], 'Acepta la **sugerencia**.'),
        tf('"Do you mind if I…?" se responde "Not at all" para dar permiso.', true, 'Significa **no me molesta**.'),
        sc('**"I passed all my exams!"**', ['Well done!', 'What a pity!', 'Never mind.'], 'Felicitación: **Well done!**'),
      ],
    },
    {
      key: 'cloze',
      title: 'Partes 4 y 7: completar textos',
      lessons: [
        {
          key: 'grammar-cloze',
          title: 'Grammar in context',
          md: `## Completar con gramática

${cloze}

Analiza qué **tipo de palabra** falta:
- Preposición o colocación: *For example*.
- Verbo en el tiempo correcto: *Studies **show***.
- Concordancia sujeto–verbo: *speaking another language **gives***.
- Conector según la relación: contraste → ***However***.`,
          items: [
            sc(`${cloze}\n\nWhich word goes in (1)?`, ['For', 'By', 'In'], 'Colocación: **For example**.'),
            sc(`${cloze}\n\nWhich word goes in (2)?`, ['show', 'shows', 'showing'], 'Sujeto plural (studies): **show**.'),
            sc(`${cloze}\n\nWhich word goes in (3)?`, ['gives', 'give', 'giving'], '*Speaking another language* es singular: **gives**.'),
            sc(`${cloze}\n\nWhich word goes in (4)?`, ['However', 'Because', 'For instance'], 'Contrasta ventajas con esfuerzo: **However**.'),
            tf(`${cloze}\n\nThe text says that learning a language is quick and easy.`, false, 'Dice que **takes time and effort**.'),
          ],
        },
        {
          key: 'lexical-cloze',
          title: 'Choosing the right word',
          md: `## Completar con vocabulario

Elige la palabra que encaja en **significado y forma**:

- *make / do*: make a decision, do an exercise.
- *say / tell*: say something, tell someone something.
- *rise / raise*: prices rise; raise your hand.
- *lose / miss*: lose your keys; miss the bus.
- *-ed / -ing*: I'm interested / It's interesting.`,
          items: [
            sc('Completa: "Hurry up or we\'ll ___ the bus!"', ['miss', 'lose', 'loose'], '*Miss the bus* = perder el bus.'),
            sc('Completa: "Can you ___ me the truth?"', ['tell', 'say', 'speak'], '*Tell someone something*.'),
            sc('Completa: "It\'s hard to ___ a decision when you\'re tired."', ['make', 'do', 'take part'], '*Make a decision*.'),
            sc('Completa: "Please ___ your hand if you have a question."', ['raise', 'rise', 'grow'], '*Raise your hand*.'),
            sc('Completa: "The documentary was really ___ ."', ['interesting', 'interested', 'interest'], 'Describe el documental: **interesting**.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "She has lived in Manizales ___ 2015."', ['since', 'for', 'during'], 'Punto de inicio: **since**.'),
        sc('Completa: "If I ___ you, I would accept the job."', ['were', 'am', 'will be'], 'Segundo condicional: **were**.'),
        sc('Completa: "The new hospital ___ next year."', ['will be built', 'builds', 'is building'], 'Pasiva futura: **will be built**.'),
        tf('En los textos para completar importan la forma gramatical y el significado.', true, 'Ambos **deciden** la respuesta.'),
        sc('Completa: "I didn\'t go to the party ___ I was sick."', ['because', 'although', 'so'], 'Causa: **because**.'),
      ],
    },
    {
      key: 'reading-comprehension',
      title: 'Partes 5 y 6: comprensión de lectura',
      lessons: [
        {
          key: 'literal-reading',
          title: 'Literal comprehension',
          md: `## Parte 5: lectura literal

${lectura}

Estrategias:
- **Scan**: busca rápido el dato que pide la pregunta.
- Compara la opción con el texto: a menudo la respuesta correcta es una **paráfrasis** (lo mismo con otras palabras).`,
          items: [
            sc(`${lectura}\n\nWhat do volunteers usually do abroad, according to the text?`, ['Build schools, teach English or work in hospitals', 'Only travel as tourists', 'Sell products'], 'Lo dice la segunda oración.'),
            sc(`${lectura}\n\nWhat happens when untrained volunteers take local jobs?`, ['They may reduce employment opportunities in the community.', 'They create more jobs.', 'They improve the hospitals immediately.'], 'Pueden **reducir oportunidades de empleo**.'),
            sc(`${lectura}\n\nWhy may children in orphanages suffer?`, ['Volunteers form close relationships and then leave.', 'Volunteers don\'t speak to them.', 'They don\'t like English.'], 'Se encariñan y **los voluntarios se van**.'),
            sc(`${lectura}\n\nWhat do the experts recommend?`, ['Choosing organizations that work with local communities', 'Stopping all volunteering', 'Volunteering for one day only'], 'Recomiendan **elegir bien las organizaciones**.'),
            tf(`${lectura}\n\nThe experts say people should stop volunteering.`, false, '"The experts **do not say** that people should stop volunteering."'),
          ],
        },
        {
          key: 'inferential-reading',
          title: 'Inference and author’s purpose',
          md: `## Parte 6: inferencia e intención

Preguntas típicas:
- *What is the main purpose of the text?* (informar, advertir, persuadir, comparar…)
- *What does the author imply…?*
- *What does the word "harm" mean in the text?*
- *Which title is the best for the text?*

La respuesta correcta **integra todo el texto**, no solo una frase.`,
          items: [
            sc(`${lectura}\n\nWhat is the main purpose of the text?`, ['To show that volunteering can have negative effects if it is not done well', 'To convince everyone to stop traveling', 'To advertise a specific organization'], 'Presenta riesgos y una **recomendación equilibrada**.'),
            sc(`${lectura}\n\nWhat does "harm" mean in "do more harm than good"?`, ['Damage', 'Money', 'Happiness'], '**harm** = daño.'),
            sc(`${lectura}\n\nWhat is the best title for the text?`, ['Volunteering abroad: helpful, but with risks', 'The best hospitals in the world', 'How to learn English fast'], 'Resume la **idea global**.'),
            sc(`${lectura}\n\nWhat can we infer about "specific skills"?`, ['Volunteers are more useful when they have training related to the job.', 'Skills are not important.', 'Only doctors can travel.'], 'Las habilidades específicas **evitan los problemas** mencionados.'),
            sc(`${lectura}\n\nWhat is the function of "Moreover" in the text?`, ['It adds another problem.', 'It introduces a solution.', 'It contrasts two ideas.'], 'Agrega **otro problema**.'),
          ],
        },
      ],
      quiz: [
        sc(`${lectura}\n\nHow do many volunteers feel when they come back?`, ['They have unforgettable memories.', 'They feel bored.', 'They regret everything.'], '"Unforgettable memories and a new view of the world".'),
        sc(`${lectura}\n\nWhat word introduces the experts' warning?`, ['However', 'Moreover', 'Instead'], '**However** introduce la advertencia.'),
        sc('¿Qué estrategia sirve para encontrar un dato específico en un texto?', ['Scan', 'Translate every word', 'Read only the title'], '**Scan**: buscar el dato.'),
        tf('La respuesta correcta en comprensión de lectura suele ser una paráfrasis del texto.', true, 'Dice lo mismo **con otras palabras**.'),
        sc(`${lectura}\n\nWhat does "Instead" introduce?`, ['An alternative recommendation', 'A new problem', 'An example of a school'], 'Introduce una **alternativa**.'),
      ],
    },
    {
      key: 'exam-strategies',
      title: 'Estrategias para la prueba',
      lessons: [
        {
          key: 'test-structure',
          title: 'Structure of the test',
          md: `## La prueba de inglés de Saber 11

- **55 preguntas** de selección múltiple, en la segunda sesión.
- **7 partes**: definiciones (1), avisos (2), conversaciones (3), texto para completar léxico/gramatical (4), comprensión literal (5), comprensión inferencial (6) y texto para completar (7).
- Resultados por niveles del MCER: **A−, A1, A2, B1 y B+**.

La meta del Programa Nacional de Bilingüismo es que los estudiantes de 11.º lleguen a **B1**.`,
          items: [
            sc('¿Cuántas preguntas tiene la prueba de inglés de Saber 11?', ['55', '41', '100'], '**55** preguntas.'),
            sc('¿Qué nivel es la meta para los estudiantes de 11.º según el Programa Nacional de Bilingüismo?', ['B1', 'C2', 'A−'], 'La meta es **B1**.'),
            ord('Ordena los niveles del MCER que reporta la prueba, de menor a mayor.', ['A−', 'A1', 'A2', 'B1', 'B+'], 'De **A−** a **B+**.'),
            sc('¿Qué evalúa la parte 3 de la prueba?', ['Conversaciones cortas', 'Definiciones', 'Ensayos escritos'], 'La parte 3 son **conversaciones**.'),
            tf('La prueba de inglés se presenta en la segunda sesión del examen.', true, 'Junto con Matemáticas, Sociales y Ciencias.'),
          ],
        },
        {
          key: 'time-and-strategies',
          title: 'Time management and strategies',
          md: `## Consejos

1. **Lee la pregunta antes del texto** largo: sabrás qué buscar.
2. **Descarta** las opciones claramente incorrectas.
3. No te quedes bloqueado: **marca y sigue**; regresa al final.
4. En textos para completar, **lee la oración completa** antes de elegir.
5. Desconfía de opciones que **solo repiten palabras** del texto sin el mismo sentido.
6. **Practica todos los días**: series, canciones y lecturas cortas en inglés.`,
          items: [
            sc('¿Qué conviene hacer antes de leer un texto largo?', ['Leer primero las preguntas', 'Traducir todo el texto', 'Saltarlo'], 'Así sabes **qué buscar**.'),
            sc('Si una pregunta te bloquea, ¿qué haces?', ['La marco y sigo; regreso al final', 'Me quedo hasta resolverla', 'Dejo la prueba'], '**Administra el tiempo**.'),
            sc('Una opción repite muchas palabras del texto, pero cambia el sentido. ¿Qué haces?', ['Desconfío y verifico con el texto', 'La elijo sin pensar', 'La ignoro siempre'], 'Puede ser un **distractor**.'),
            mc('¿Cuáles son buenas estrategias para la prueba? (marca todas)', ['Descartar opciones incorrectas', 'Leer la oración completa en los textos para completar', 'Practicar a diario'], ['Responder al azar sin leer'], 'Las demás son estrategias **útiles**.'),
            tf('Practicar con series, canciones y lecturas ayuda a mejorar en inglés.', true, 'La **exposición diaria** al idioma ayuda.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cuántas partes tiene la prueba de inglés?', ['7', '3', '10'], '**7 partes**.'),
        sc('¿Qué parte evalúa la comprensión inferencial?', ['Parte 6', 'Parte 1', 'Parte 2'], 'La **parte 6**.'),
        tf('Leer primero las preguntas ayuda a enfocar la lectura.', true, 'Es una estrategia **eficaz**.'),
        sc('¿Qué nivel del MCER está por encima de B1 en la prueba?', ['B+', 'A2', 'A1'], '**B+**.'),
        sc('¿Qué parte evalúa la relación entre palabras y definiciones?', ['Parte 1', 'Parte 5', 'Parte 7'], 'La **parte 1**.'),
      ],
    },
  ],
  final: [
    sc('"A person who repairs cars." Which word?', ['mechanic', 'pilot', 'lawyer'], '**mechanic**.'),
    sc('"You use it to protect yourself from the rain." Which word?', ['umbrella', 'sunglasses', 'scarf'], '**umbrella**.'),
    sc('**"Mind the gap between the train and the platform."** Where can you see this?', ['At a train station', 'In a bakery', 'At a beach'], '*Train, platform* → **train station**.'),
    sc('**"Keep refrigerated after opening."** Where can you see this?', ['On a food product', 'On a bus', 'On a door'], 'Instrucción de **un alimento**.'),
    sc('**"Would you mind closing the door?"**', ['Of course not.', 'Yes, I close.', 'The door is brown.'], '*Would you mind…?* → **Of course not** (con gusto).'),
    sc('**"I\'ve got a terrible headache."**', ['Why don\'t you take a rest?', 'Congratulations!', 'Me too, I love it.'], 'Ofrece un **consejo**.'),
    sc('Completa: "By the time we arrived, the movie ___ ."', ['had started', 'has started', 'starts'], 'Acción anterior a otra en pasado: **had started**.'),
    sc('Completa: "She asked me where I ___ ."', ['lived', 'live', 'did live'], 'Estilo indirecto: **lived**.'),
    sc('Completa: "Despite ___ tired, he kept working."', ['being', 'be', 'was'], '*Despite* + -ing: **being**.'),
    sc(`${lectura}\n\nWhat is the author's attitude toward volunteering?`, ['Balanced: it can help but must be done carefully', 'Completely negative', 'Completely positive with no risks'], 'Actitud **equilibrada**.'),
    sc(`${lectura}\n\nWhich sentence best summarizes the text?`, ['Volunteering abroad should be done through responsible organizations to avoid harm.', 'Volunteering is a waste of time.', 'All volunteers are doctors.'], 'Resume la **idea global**.'),
    sc(`${cloze}\n\nWhat is the main idea of the text?`, ['Learning a second language has advantages but requires effort.', 'Languages are useless.', 'Only children can learn languages.'], 'Ventajas y **esfuerzo**.'),
    sc('Completa: "Prices usually ___ during the holidays."', ['rise', 'raise', 'arise up'], '*Prices rise* (suben solos).'),
    tf('La prueba de inglés de Saber 11 tiene 55 preguntas.', true, 'Según la **Guía de orientación** del ICFES.'),
    mc('¿Qué evalúa la prueba de inglés? (marca todo)', ['Comprensión de lectura', 'Uso del lenguaje en conversaciones', 'Gramática y vocabulario en contexto'], ['Producción oral grabada'], 'La prueba es de **selección múltiple**: no evalúa habla.'),
    match('Une cada parte de la prueba con lo que evalúa.', [['Parte 2', 'avisos'], ['Parte 3', 'conversaciones'], ['Parte 5', 'comprensión literal']], 'Estructura de la **prueba de inglés**.'),
  ],
}
