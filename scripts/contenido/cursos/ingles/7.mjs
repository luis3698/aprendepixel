import { match, ord, sc, tf, short, mc, deParejas } from '../../dsl.mjs'

const historia = `> **A trip to the Coffee Region**
>
> Last December, my family and I traveled to Salento, in Quindío. We went by bus from Bogotá, and the trip was long but beautiful. On the first day, we visited the Cocora Valley and saw the tallest wax palms in the world. It rained in the afternoon, so we stayed in a small café and drank hot chocolate with cheese. The next day, we visited a coffee farm. A farmer showed us how they grow and process coffee. I didn't want to go back home!`

const mapa = `> You are at the **bus station**. Go straight on Main Street for two blocks. Turn left at the church. The museum is on the right, next to the bank, across from the park.`

export default {
  tema: 'Stories, travel and directions',
  summary: 'Pasado simple (regular, irregular, was/were), viajes y direcciones, comparativos y superlativos, y lectura de relatos en inglés para 7.º (A2).',
  description: 'Un curso para **7.º** (nivel **A2**) que cuenta experiencias en **pasado**, planea **viajes**, da y entiende **direcciones**, compara lugares con **comparativos y superlativos** y lee relatos cortos para entender lo que pasó.',
  c: 'ING-2',
  objectives: ['Narrar hechos pasados con el pasado simple.', 'Usar was / were.', 'Dar y seguir direcciones.', 'Comparar con comparativos y superlativos.', 'Comprender relatos cortos en pasado.'],
  glossary: [['yesterday', 'Ayer.'], ['last week', 'La semana pasada.'], ['turn left', 'Gira a la izquierda.'], ['the tallest', 'El más alto.']],
  modules: [
    {
      key: 'past-simple',
      title: 'Pasado simple',
      lessons: [
        {
          key: 'regular-verbs',
          title: 'Regular verbs and was / were',
          md: `## Lo que pasó

**Verbos regulares**: + **-ed**.
- play → **played** · visit → **visited** · study → **studied** · stop → **stopped**

**was / were** (pasado de *to be*):
- I / he / she / it **was** · you / we / they **were**
- *It **was** sunny yesterday. We **were** at the beach.*

Palabras clave: **yesterday, last week, last year, two days ago, in 2020**.`,
          items: [
            sc('Completa: "Yesterday I ___ soccer with my cousins."', ['played', 'play', 'playing'], 'Pasado regular: **played**.'),
            sc('Completa: "We ___ at home last night."', ['were', 'was', 'are'], 'Con we: **were**.'),
            sc('Completa: "The movie ___ very funny."', ['was', 'were', 'is being'], 'Con it (the movie): **was**.'),
            sc('¿Cómo se escribe el pasado de **study**?', ['studied', 'studyed', 'studed'], '-y → -ied: **studied**.'),
            tf('"Last week" indica una acción en pasado.', true, '**last week** = la semana pasada.'),
          ],
        },
        {
          key: 'irregular-verbs',
          title: 'Irregular verbs',
          md: `## Verbos que cambian

| Infinitivo | Pasado |
|---|---|
| go | **went** |
| see | **saw** |
| eat | **ate** |
| have | **had** |
| buy | **bought** |
| take | **took** |
| make | **made** |
| drink | **drank** |

**Negativo y preguntas** con **did** (el verbo vuelve a su forma base):
- *I **didn't go** to school.* · *Did you **see** the game? — Yes, I did.*`,
          items: [
            ...deParejas((v) => `¿Cuál es el pasado de **${v}**?`, [['go', 'went'], ['eat', 'ate'], ['buy', 'bought']], (v, p) => `El pasado de ${v} es **${p}**.`),
            sc('¿Cuál oración está bien?', ['I didn\'t see the bus.', 'I didn\'t saw the bus.', 'I not saw the bus.'], 'Con didn\'t, el verbo va en **forma base**.'),
            sc('Completa: "___ you go to the party?"', ['Did', 'Do', 'Were'], 'Pregunta en pasado: **Did**.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "She ___ a new phone last month."', ['bought', 'buyed', 'buys'], 'Irregular: **bought**.'),
        sc('Completa: "They ___ tired after the trip."', ['were', 'was', 'did'], 'Con they: **were**.'),
        sc('¿Cuál es el pasado de **take**?', ['took', 'taked', 'takes'], '**took**.'),
        tf('"Did she went?" es correcto.', false, 'Debe ser **Did she go?**'),
      ],
    },
    {
      key: 'travel',
      title: 'Viajes',
      lessons: [
        {
          key: 'reading-a-trip',
          title: 'Reading: a trip',
          md: `## Un viaje por Colombia

${historia}

Verbos en pasado del texto: *traveled, went, was, visited, saw, rained, stayed, drank, showed, didn't want*.`,
          items: [
            sc(`${historia}\n\nWhere did the family go?`, ['To Salento, in Quindío', 'To Cartagena', 'To Leticia'], 'They traveled **to Salento**.'),
            sc(`${historia}\n\nHow did they travel?`, ['By bus', 'By plane', 'By boat'], 'They went **by bus**.'),
            sc(`${historia}\n\nWhat did they see in the Cocora Valley?`, ['The tallest wax palms in the world', 'The sea', 'A volcano'], 'The tallest **wax palms**.'),
            sc(`${historia}\n\nWhy did they stay in a café?`, ['Because it rained', 'Because they were hungry', 'Because it was closed'], 'It **rained** in the afternoon.'),
            tf(`${historia}\n\nThe writer wanted to go back home quickly.`, false, '"I **didn\'t want** to go back home!"'),
          ],
        },
        {
          key: 'travel-vocabulary',
          title: 'Travel vocabulary',
          md: `## Palabras de viaje

- **suitcase** → maleta · **ticket** → tiquete · **passport** → pasaporte
- **airport** → aeropuerto · **bus station** → terminal de buses
- **hotel** · **map** → mapa · **tourist** → turista
- **to book** → reservar · **to pack** → empacar · **to arrive** → llegar

*We **booked** a hotel, **packed** our suitcases and **arrived** at the airport early.*`,
          items: [
            match('Une cada palabra con su significado.', [['suitcase', 'maleta'], ['ticket', 'tiquete'], ['passport', 'pasaporte']], 'Vocabulario de **viajes**.'),
            sc('¿Qué significa **to book a hotel**?', ['Reservar un hotel', 'Leer un libro en el hotel', 'Salir del hotel'], '**book** (verbo) = reservar.'),
            sc('Where do you take a plane?', ['At the airport', 'At the bus station', 'At the bakery'], 'At the **airport**.'),
            sc('Completa: "We ___ at the hotel at 10 p.m." (llegar)', ['arrived', 'packed', 'booked'], '**arrived** = llegamos.'),
            tf('**pack** significa empacar.', true, '*Pack your suitcase* = empaca tu maleta.'),
          ],
        },
      ],
      quiz: [
        sc(`${historia}\n\nWhat did they drink in the café?`, ['Hot chocolate', 'Coffee', 'Juice'], 'They drank **hot chocolate with cheese**.'),
        sc(`${historia}\n\nWho showed them how to grow coffee?`, ['A farmer', 'A teacher', 'A tourist'], '**A farmer** showed them.'),
        sc('¿Qué necesitas para viajar a otro país?', ['A passport', 'A notebook', 'A ruler'], 'Un **passport**.'),
        tf(`${historia}\n\nThe trip happened last December.`, true, '"**Last December**".'),
      ],
    },
    {
      key: 'directions',
      title: 'Direcciones',
      lessons: [
        {
          key: 'giving-directions',
          title: 'How do I get to…?',
          md: `## Dar direcciones

- **Go straight (on)** → sigue derecho
- **Turn left / right** → gira a la izquierda / derecha
- **at the corner** → en la esquina
- **two blocks** → dos cuadras
- **It's on your left / right** → está a tu izquierda / derecha
- **across from** → al frente de

**Excuse me, how do I get to the museum?** → Disculpe, ¿cómo llego al museo?`,
          items: [
            sc('¿Qué significa **Turn right**?', ['Gira a la derecha', 'Gira a la izquierda', 'Sigue derecho'], '**right** = derecha.'),
            sc('¿Qué significa **Go straight for two blocks**?', ['Sigue derecho dos cuadras', 'Gira dos veces', 'Regresa dos cuadras'], '**straight** = derecho; **blocks** = cuadras.'),
            sc('¿Cómo preguntas por un lugar?', ['How do I get to the bank?', 'How old is the bank?', 'What is the bank?'], '**How do I get to…?**'),
            match('Une cada expresión con su significado.', [['at the corner', 'en la esquina'], ['across from', 'al frente de'], ['next to', 'al lado de']], 'Expresiones de **ubicación**.'),
            tf('**Turn left** significa "gira a la izquierda".', true, '**left** = izquierda.'),
          ],
        },
        {
          key: 'following-directions',
          title: 'Following directions',
          md: `## Sigue las instrucciones

${mapa}

Lee con atención cada paso: **hacia dónde**, **cuántas cuadras** y **qué hay cerca** del lugar.`,
          items: [
            sc(`${mapa}\n\nWhere do you start?`, ['At the bus station', 'At the church', 'At the museum'], 'You are at the **bus station**.'),
            sc(`${mapa}\n\nWhere do you turn left?`, ['At the church', 'At the bank', 'At the park'], 'Turn left **at the church**.'),
            sc(`${mapa}\n\nWhat is next to the museum?`, ['The bank', 'The park', 'The bus station'], 'The museum is **next to the bank**.'),
            sc(`${mapa}\n\nWhat is across from the museum?`, ['The park', 'The church', 'The bank'], 'Across from **the park**.'),
            ord(`${mapa}\n\nOrdena los pasos para llegar al museo.`, ['Go straight two blocks', 'Turn left at the church', 'Find the museum on the right'], 'Así llegas al **museo**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué significa **block**?', ['Cuadra', 'Calle cerrada', 'Bloqueo'], '**block** = cuadra.'),
        sc(`${mapa}\n\nIs the museum on the left or on the right?`, ['On the right', 'On the left', 'Behind the church'], '**On the right**.'),
        sc('¿Qué significa **Go past the school**?', ['Pasa el colegio (sigue de largo)', 'Entra al colegio', 'Regresa al colegio'], '**go past** = pasar de largo.'),
        tf('**across from** significa "al frente de".', true, 'Está al otro lado de la calle.'),
      ],
    },
    {
      key: 'comparatives-superlatives',
      title: 'Comparativos y superlativos',
      lessons: [
        {
          key: 'superlatives',
          title: 'The biggest, the most beautiful',
          md: `## El más… de todos

| Adjetivo | Comparativo | Superlativo |
|---|---|---|
| tall | taller than | **the tallest** |
| big | bigger than | **the biggest** |
| happy | happier than | **the happiest** |
| beautiful | more beautiful than | **the most beautiful** |
| good | better than | **the best** |
| bad | worse than | **the worst** |

*The Amazon is **the biggest** rainforest in the world.*`,
          items: [
            sc('Completa: "Bogotá is ___ city in Colombia." (big)', ['the biggest', 'the bigger', 'the most big'], 'Superlativo: **the biggest**.'),
            sc('Completa: "Pico Cristóbal Colón is one of ___ mountains in Colombia." (high)', ['the highest', 'the higher', 'the most high'], '**the highest**.'),
            sc('¿Cuál es el superlativo de **good**?', ['the best', 'the goodest', 'the better'], 'Irregular: **the best**.'),
            sc('Completa: "This is ___ book I have ever read." (interesting)', ['the most interesting', 'the interestingest', 'more interesting'], 'Adjetivo largo: **the most interesting**.'),
            tf('"The worst" es el superlativo de "bad".', true, 'bad → worse → **the worst**.'),
          ],
        },
        {
          key: 'comparing-places',
          title: 'Comparing places',
          md: `## Comparar ciudades

| City | Population | Temperature |
|---|---|---|
| Bogotá | about 8 million | 14 °C |
| Medellín | about 2.6 million | 22 °C |
| Cartagena | about 1 million | 28 °C |

- *Cartagena is **hotter than** Medellín.*
- *Bogotá is **the coldest** of the three.*
- *Bogotá is **bigger than** Medellín.*`,
          items: [
            sc('According to the table, which city is the hottest?', ['Cartagena', 'Bogotá', 'Medellín'], 'Cartagena has **28 °C**.'),
            sc('Completa: "Medellín is ___ than Bogotá." (warm)', ['warmer', 'more warm', 'the warmest'], 'Comparativo: **warmer**.'),
            sc('Which city has the biggest population?', ['Bogotá', 'Medellín', 'Cartagena'], '**Bogotá**, about 8 million.'),
            tf('According to the table, Bogotá is colder than Cartagena.', true, '14 °C < 28 °C.'),
            mc('¿Cuáles son superlativos? (marca todos)', ['the best', 'the coldest', 'the most expensive'], ['colder', 'better'], 'Colder y better son **comparativos**.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "Shakira is one of ___ famous Colombian singers."', ['the most', 'the more', 'most'], '**the most famous**.'),
        sc('Completa: "A car is ___ than a bike." (fast)', ['faster', 'the fastest', 'more fast'], 'Comparativo: **faster**.'),
        sc('¿Cuál es el superlativo de **hot**?', ['the hottest', 'the hotest', 'the most hot'], 'Se dobla la t: **the hottest**.'),
        tf('"More beautiful than" es un comparativo.', true, 'Compara dos cosas.'),
      ],
    },
  ],
  final: [
    sc('Completa: "I ___ my grandparents last weekend."', ['visited', 'visit', 'visiting'], 'Pasado: **visited**.'),
    sc('Completa: "She ___ a delicious cake yesterday."', ['made', 'maked', 'makes'], 'Irregular: **made**.'),
    sc('Completa: "We ___ go to school yesterday. It was a holiday."', ['didn\'t', 'don\'t', 'weren\'t'], 'Negativo pasado: **didn\'t**.'),
    sc('Completa: "Where ___ you last night?"', ['were', 'was', 'did'], 'Con you: **were**.'),
    sc(`${historia}\n\nWhat did they visit on the second day?`, ['A coffee farm', 'A museum', 'A beach'], 'They visited **a coffee farm**.'),
    sc('¿Qué significa **Turn left at the corner**?', ['Gira a la izquierda en la esquina', 'Sigue derecho', 'Gira a la derecha en el parque'], '**left** + **corner**.'),
    sc(`${mapa}\n\nHow many blocks do you walk on Main Street?`, ['Two', 'Three', 'One'], '**Two blocks**.'),
    sc('Completa: "Caño Cristales is ___ river in the world, some people say." (beautiful)', ['the most beautiful', 'more beautiful', 'the beautifulest'], '**the most beautiful**.'),
    sc('Completa: "My brother is ___ than me." (old)', ['older', 'the oldest', 'more old'], 'Comparativo: **older**.'),
    sc('¿Cuál es el pasado de **see**?', ['saw', 'seed', 'seen'], '**saw**.'),
    mc('¿Cuáles verbos son irregulares? (marca todos)', ['go', 'eat', 'buy'], ['play', 'visit'], 'Play y visit son **regulares**.'),
    ord('Ordena las palabras para formar una pregunta en pasado.', ['Did', 'you', 'like', 'the', 'movie?'], '**Did you like the movie?**'),
  ],
}
