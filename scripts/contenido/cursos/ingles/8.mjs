import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const ambiente = `> **Save the Magdalena River**
>
> The Magdalena is the most important river in Colombia. About 80 % of Colombians live in its basin. However, it is in danger. Factories and cities throw waste into it, and deforestation causes erosion. Last year, a group of students from Honda started a project: every month they clean the riverbank and teach people to recycle. "We are going to plant 1,000 trees next year," says Andrés, one of the leaders. "If everyone helps, the river will be cleaner."`

export default {
  tema: 'Future plans, health and the planet',
  summary: 'Futuro (going to / will), salud y consejos (should, must), el medio ambiente, el pasado continuo y conversaciones cortas en inglés para 8.º (A2).',
  description: 'Un curso para **8.º** (nivel **A2**) que habla de **planes y predicciones**, da **consejos de salud**, lee y opina sobre el **medio ambiente**, narra con el **pasado continuo** y entrena la elección de respuestas adecuadas en **conversaciones**, como en la prueba de inglés.',
  c: 'ING-3',
  objectives: ['Hablar de planes con going to y de predicciones con will.', 'Dar consejos con should y expresar obligación con must.', 'Comprender textos sobre problemas ambientales.', 'Usar el pasado continuo con when y while.', 'Elegir respuestas adecuadas en conversaciones.'],
  glossary: [['going to', 'Ir a (planes).'], ['should', 'Debería (consejo).'], ['recycle', 'Reciclar.'], ['was / were + -ing', 'Pasado continuo: estaba haciendo algo.']],
  modules: [
    {
      key: 'future',
      title: 'El futuro',
      lessons: [
        {
          key: 'going-to',
          title: 'Plans: going to',
          md: `## Planes

**am / is / are + going to + verbo**

- *I **am going to** study medicine.* → Voy a estudiar medicina.
- *She **is going to** visit her aunt next week.*
- *Are you **going to** play tomorrow? — Yes, I am.*

También para predicciones con evidencia: *Look at the clouds! It's **going to** rain.*`,
          items: [
            sc('Completa: "We ___ going to travel to Leticia in July."', ['are', 'is', 'am'], 'Con we: **are**.'),
            sc('Mira las nubes negras. ¿Qué dices?', ['It\'s going to rain.', 'It rained.', 'It rains every day.'], 'Evidencia presente: **going to**.'),
            sc('¿Qué significa **I\'m going to buy a bike**?', ['Voy a comprar una bicicleta', 'Compré una bicicleta', 'Estoy comprando una bicicleta'], 'Plan futuro: **voy a comprar**.'),
            tf('"Going to" se usa para planes ya decididos.', true, 'Ejemplo: *I\'m going to visit my grandma.*'),
          ],
        },
        {
          key: 'will',
          title: 'Predictions and decisions: will',
          md: `## Will

- **Predicciones** (opinión): *I think it **will** be a great game.*
- **Decisiones en el momento**: *The phone is ringing. — I'**ll** answer it!*
- **Promesas**: *I **will** help you.*

Negativo: **won't** (will not). *Don't worry, I **won't** tell anyone.*`,
          items: [
            sc('Suena el teléfono. ¿Qué dices?', ['I\'ll answer it!', 'I\'m going to answer it next year.', 'I answered it.'], 'Decisión en el momento: **I\'ll**.'),
            sc('¿Qué significa **won\'t**?', ['will not', 'want not', 'was not'], '**won\'t** = will not.'),
            sc('Completa: "I think robots ___ do many jobs in the future."', ['will', 'are', 'did'], 'Predicción: **will**.'),
            match('Une cada oración con su uso.', [['I\'m going to study tonight. I planned it.', 'plan'], ['I promise I\'ll call you.', 'promesa'], ['It\'s cold. I\'ll close the window.', 'decisión espontánea']], 'Usos de **going to** y **will**.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "My parents ___ going to paint the house."', ['are', 'is', 'will'], 'Con they: **are going to**.'),
        sc('Completa: "Don\'t worry. I ___ forget your birthday."', ['won\'t', 'don\'t', 'didn\'t'], 'Promesa negativa: **won\'t**.'),
        sc('¿Qué expresa "I think Colombia will win"?', ['Una predicción', 'Un hecho pasado', 'Una rutina'], 'Es una **predicción**.'),
        tf('"I\'ll" es la forma corta de "I will".', true, 'I\'ll = I will.'),
      ],
    },
    {
      key: 'health',
      title: 'Salud y consejos',
      lessons: [
        {
          key: 'illnesses',
          title: 'What’s the matter?',
          md: `## ¿Qué te pasa?

- **I have a headache.** → Me duele la cabeza.
- **I have a stomachache.** → Me duele el estómago.
- **I have a sore throat.** → Me duele la garganta.
- **I have a cold / a fever / a cough.** → Tengo gripa / fiebre / tos.
- **I hurt my leg.** → Me lastimé la pierna.

**What's the matter? / What's wrong?** → ¿Qué te pasa?`,
          items: deParejas((p) => `¿Qué significa **${p}**?`, [['I have a headache.', 'Me duele la cabeza.'], ['I have a sore throat.', 'Me duele la garganta.'], ['I have a fever.', 'Tengo fiebre.'], ['I have a stomachache.', 'Me duele el estómago.']], (p, e) => `"${p}" = **${e}**`),
        },
        {
          key: 'should-must',
          title: 'Should and must',
          md: `## Consejos y obligaciones

- **should / shouldn't** → consejo: *You **should** drink water. You **shouldn't** eat so much candy.*
- **must / mustn't** → obligación o prohibición fuerte: *You **must** wear a helmet. You **mustn't** smoke here.*

Después de should y must, el verbo va en **forma base** (sin to, sin -s).`,
          items: [
            sc('Tu amigo tiene fiebre. ¿Qué consejo le das?', ['You should see a doctor.', 'You should run a marathon.', 'You must eat candy.'], 'Consejo: **should see a doctor**.'),
            sc('Completa: "You ___ use your phone while driving. It\'s dangerous and illegal."', ['mustn\'t', 'should', 'must'], 'Prohibición: **mustn\'t**.'),
            sc('¿Cuál oración está bien?', ['She should rest.', 'She should to rest.', 'She shoulds rest.'], 'Forma base después de should: **should rest**.'),
            tf('"Should" se usa para dar consejos.', true, 'You **should** sleep 8 hours.'),
          ],
        },
      ],
      quiz: [
        sc('"I have a cough." ¿Qué tiene?', ['Tos', 'Fiebre', 'Dolor de pie'], '**cough** = tos.'),
        sc('Completa: "You ___ wear a seatbelt in the car." (obligación)', ['must', 'mustn\'t', 'shouldn\'t'], 'Obligación: **must**.'),
        sc('¿Cómo preguntas qué le pasa a alguien?', ['What\'s the matter?', 'What time is it?', 'Where are you from?'], '**What\'s the matter?**'),
        tf('"You shouldn\'t eat junk food" es un consejo.', true, 'Usa **shouldn\'t**.'),
      ],
    },
    {
      key: 'environment',
      title: 'El medio ambiente',
      lessons: [
        {
          key: 'environment-vocabulary',
          title: 'Environmental problems',
          md: `## Problemas y soluciones

| Problem | Solution |
|---|---|
| **pollution** (contaminación) | use public transport |
| **deforestation** (deforestación) | plant trees |
| **waste / garbage** (basura) | **reduce, reuse, recycle** |
| **climate change** | save energy |
| **water shortage** (escasez de agua) | take short showers |`,
          items: [
            match('Une cada palabra con su significado.', [['pollution', 'contaminación'], ['garbage', 'basura'], ['deforestation', 'deforestación']], 'Vocabulario **ambiental**.'),
            sc('What can you do to reduce waste?', ['Recycle and reuse', 'Throw garbage in the river', 'Buy more plastic'], '**Reduce, reuse, recycle**.'),
            ord('Ordena las 3 R (de la más a la menos importante).', ['Reduce', 'Reuse', 'Recycle'], 'Primero **reducir**, luego reutilizar y al final reciclar.'),
            sc('¿Qué significa **save energy**?', ['Ahorrar energía', 'Gastar energía', 'Vender energía'], '**save** = ahorrar.'),
          ],
        },
        {
          key: 'reading-environment',
          title: 'Reading: the Magdalena River',
          md: `## Lectura

${ambiente}`,
          items: [
            sc(`${ambiente}\n\nWhy is the Magdalena in danger?`, ['Because of waste and deforestation', 'Because it has too much water', 'Because of tourists only'], 'Factories, cities and **deforestation**.'),
            sc(`${ambiente}\n\nWhat do the students do every month?`, ['Clean the riverbank', 'Swim in the river', 'Sell fish'], 'They **clean the riverbank**.'),
            sc(`${ambiente}\n\nWhat are they going to do next year?`, ['Plant 1,000 trees', 'Build a factory', 'Move to Bogotá'], 'They are going to **plant 1,000 trees**.'),
            tf(`${ambiente}\n\nAbout 80 % of Colombians live in the Magdalena basin.`, true, 'The text says **about 80 %**.'),
          ],
        },
      ],
      quiz: [
        sc(`${ambiente}\n\nWhere are the students from?`, ['Honda', 'Bogotá', 'Barranquilla'], 'From **Honda**.'),
        sc('¿Qué significa **climate change**?', ['Cambio climático', 'Clima frío', 'Cambio de ropa'], '**climate change** = cambio climático.'),
        sc(`${ambiente}\n\n"If everyone helps, the river will be cleaner." This sentence expresses…`, ['a prediction with a condition', 'a past action', 'a daily routine'], 'Es una **predicción** con condición (*if*).'),
        tf('"Reuse" significa reutilizar.', true, '**reuse** = reutilizar.'),
      ],
    },
    {
      key: 'past-continuous',
      title: 'Pasado continuo',
      lessons: [
        {
          key: 'was-doing',
          title: 'What were you doing?',
          md: `## Acciones en progreso en el pasado

**was / were + verbo-ing**

- *At 8 p.m. I **was watching** TV.*
- *They **were playing** soccer when it started to rain.*

- **when** + pasado simple (acción corta que interrumpe): *I was cooking **when** the lights went out.*
- **while** + pasado continuo (acción larga): ***While** I was walking, I saw a friend.*`,
          items: [
            sc('Completa: "At 7 p.m. we ___ dinner."', ['were having', 'was having', 'had having'], 'Con we: **were having**.'),
            sc('Completa: "She ___ reading when the phone rang."', ['was', 'were', 'is'], 'Con she: **was**.'),
            sc('Completa: "I was sleeping ___ the alarm rang."', ['when', 'while', 'during'], 'Acción corta que interrumpe: **when**.'),
            tf('"While I was studying, my brother was playing" usa el pasado continuo.', true, '**was studying / was playing**.'),
          ],
        },
        {
          key: 'telling-a-story',
          title: 'Telling a story',
          md: `## Narrar una historia

En una historia combinamos:
- **Pasado continuo** para el **fondo** (lo que estaba pasando).
- **Pasado simple** para los **hechos** principales.

*It **was raining** and the wind **was blowing**. Suddenly, someone **knocked** on the door. I **opened** it and **saw**… my cat, completely wet!*

Conectores: **suddenly** (de repente), **then** (luego), **finally** (finalmente).`,
          items: [
            sc('"It was raining. Suddenly, the lights went out." ¿Qué acción interrumpe?', ['The lights went out', 'It was raining', 'Ninguna'], 'La acción corta en pasado simple: **the lights went out**.'),
            sc('¿Qué significa **suddenly**?', ['De repente', 'Finalmente', 'Lentamente'], '**suddenly** = de repente.'),
            ord('Ordena los conectores de una historia.', ['First', 'Then', 'Suddenly', 'Finally'], 'Así se organiza un **relato**.'),
            sc('Completa: "While they ___ , the teacher came in."', ['were talking', 'talked', 'are talking'], 'Acción larga con while: **were talking**.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "What ___ you doing at 10 o\'clock last night?"', ['were', 'was', 'did'], 'Con you: **were**.'),
        sc('Completa: "He ___ when he fell." (run)', ['was running', 'were running', 'runs'], 'Con he: **was running**.'),
        sc('¿Qué tiempo describe el fondo de una historia?', ['El pasado continuo', 'El futuro', 'El presente simple'], 'El **pasado continuo**.'),
        tf('"When" suele ir con la acción corta en pasado simple.', true, '*…when the phone **rang**.*'),
      ],
    },
    {
      key: 'conversations',
      title: 'Conversaciones',
      lessons: [
        {
          key: 'appropriate-responses',
          title: 'Choosing the right answer',
          md: `## Responder de forma adecuada

En la prueba de inglés hay conversaciones cortas: lees lo que dice una persona y eliges la **respuesta más adecuada**.

| Si te dicen… | Respuesta adecuada |
|---|---|
| *Thank you very much!* | *You're welcome.* |
| *I'm sorry I'm late.* | *That's OK. / Don't worry.* |
| *Can I borrow your pen?* | *Sure, here you are.* |
| *How about going to the cinema?* | *Good idea! / Sorry, I can't.* |
| *Nice to meet you.* | *Nice to meet you too.* |`,
          items: [
            sc('**"Thank you for your help!"** — ¿Qué respondes?', ['You\'re welcome.', 'Yes, I am.', 'See you yesterday.'], 'A un agradecimiento: **You\'re welcome.**'),
            sc('**"Can I use your phone?"** — ¿Qué respondes?', ['Sure, here you are.', 'I\'m fine, thanks.', 'It\'s Tuesday.'], 'Para prestar algo: **Sure, here you are.**'),
            sc('**"I\'m sorry, I broke your pencil."** — ¿Qué respondes?', ['Don\'t worry, it\'s OK.', 'Congratulations!', 'Nice to meet you.'], 'A una disculpa: **Don\'t worry**.'),
            sc('**"How about playing basketball after school?"** — ¿Qué respondes?', ['Great idea!', 'I\'m 14.', 'Yes, it is.'], 'A una invitación: **Great idea!**'),
          ],
        },
        {
          key: 'social-situations',
          title: 'Social situations',
          md: `## Expresiones útiles

- **Felicitar**: *Congratulations! / Happy birthday!*
- **Ofrecer**: *Would you like some juice? — Yes, please. / No, thank you.*
- **Pedir algo**: *Could you help me, please?*
- **Disculparse**: *Excuse me* (para llamar la atención) / *Sorry* (para disculparse).
- **Despedirse**: *See you later! / Have a nice day!*`,
          items: [
            sc('**"I passed my English exam!"** — ¿Qué respondes?', ['Congratulations!', 'Excuse me.', 'Never mind.'], 'Ante una buena noticia: **Congratulations!**'),
            sc('**"Would you like some coffee?"** — ¿Qué respondes?', ['Yes, please.', 'Yes, I would like coffee yesterday.', 'You\'re welcome.'], 'A un ofrecimiento: **Yes, please.**'),
            sc('Quieres preguntarle algo a un desconocido en la calle. ¿Cómo empiezas?', ['Excuse me…', 'Congratulations…', 'Goodbye…'], 'Para llamar la atención: **Excuse me**.'),
            match('Une cada situación con la expresión adecuada.', [['Es el cumpleaños de tu amigo', 'Happy birthday!'], ['Te despides en la tarde', 'See you later!'], ['Pides ayuda con cortesía', 'Could you help me, please?']], 'Expresiones **sociales**.'),
          ],
        },
      ],
      quiz: [
        sc('**"Nice to meet you."** — ¿Qué respondes?', ['Nice to meet you too.', 'You\'re welcome.', 'I\'m sorry.'], '**Nice to meet you too.**'),
        sc('**"Sorry, I\'m late."** — ¿Qué respondes?', ['That\'s OK.', 'Thank you.', 'Congratulations.'], '**That\'s OK.**'),
        sc('**"Could you close the window, please?"** — ¿Qué respondes?', ['Of course.', 'I\'m from Cali.', 'It\'s my birthday.'], '**Of course.**'),
        tf('"You\'re welcome" es la respuesta a "Thank you".', true, 'Significa **de nada**.'),
      ],
    },
  ],
  final: [
    sc('Completa: "Next year I ___ going to learn French."', ['am', 'will', 'was'], '**am going to**.'),
    sc('Completa: "I\'m hungry. — OK, I ___ make you a sandwich."', ['\'ll', '\'m going', 'did'], 'Decisión en el momento: **I\'ll**.'),
    sc('"I have a toothache." ¿Qué le duele?', ['Un diente', 'La espalda', 'El ojo'], '**toothache** = dolor de muela.'),
    sc('Completa: "You look tired. You ___ go to bed early."', ['should', 'mustn\'t', 'won\'t'], 'Consejo: **should**.'),
    sc('Completa: "Students ___ bring weapons to school." (prohibición)', ['mustn\'t', 'should', 'must'], 'Prohibición: **mustn\'t**.'),
    sc(`${ambiente}\n\nWhat does Andrés think?`, ['The river will be cleaner if everyone helps.', 'The river is clean now.', 'Nobody can help.'], '"If everyone helps, the river **will be cleaner**."'),
    sc('¿Qué significa **recycle**?', ['Reciclar', 'Reducir', 'Romper'], '**recycle** = reciclar.'),
    sc('Completa: "I ___ my homework when my friend called."', ['was doing', 'were doing', 'do'], 'Con I: **was doing**.'),
    sc('Completa: "While we were eating, the cat ___ on the table."', ['jumped', 'was jump', 'jumps'], 'Acción corta: **jumped**.'),
    sc('**"Let\'s go to the park!"** — ¿Qué respondes?', ['Good idea!', 'I\'m sorry to hear that.', 'You\'re welcome.'], 'A una propuesta: **Good idea!**'),
    sc('**"My grandmother is sick."** — ¿Qué respondes?', ['I\'m sorry to hear that.', 'Congratulations!', 'Great idea!'], 'Ante una mala noticia: **I\'m sorry to hear that.**'),
    mc('¿Cuáles son problemas ambientales? (marca todos)', ['pollution', 'deforestation', 'climate change'], ['homework', 'birthday'], 'Los otros no son **problemas ambientales**.'),
    match('Une cada verbo modal con su uso.', [['should', 'consejo'], ['must', 'obligación'], ['will', 'predicción o promesa']], 'Usos de los **modales**.'),
    ord('Ordena las palabras para formar una oración.', ['They', 'are', 'going', 'to', 'travel', 'tomorrow'], '**They are going to travel tomorrow.**'),
  ],
}
