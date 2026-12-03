import { match, ord, sc, tf, short, mc, deParejas } from '../../dsl.mjs'

const rutina = `> **Sara's day**
>
> Sara lives in Pereira. She gets up at six o'clock. She has breakfast with her family: arepa, eggs and hot chocolate. She goes to school by bus. In the afternoon, she does her homework and plays basketball. She goes to bed at nine o'clock.`

export default {
  tema: 'My day, my town and sports',
  summary: 'Rutinas diarias con presente simple, decir la hora, lugares del pueblo y la ciudad, deportes y frecuencia en inglés para 4.º.',
  description: 'Un curso para **4.º** que describe en inglés la **rutina diaria** con el presente simple, aprende a decir la **hora**, nombra los **lugares** del pueblo o la ciudad y habla de **deportes** y gustos.',
  c: 'ING-2',
  objectives: ['Describir rutinas con el presente simple (I / he / she).', 'Preguntar y decir la hora.', 'Nombrar lugares de la ciudad y dar ubicaciones sencillas.', 'Hablar de deportes y actividades favoritas.'],
  glossary: [['routine', 'Rutina.'], ['o\'clock', 'En punto (para la hora).'], ['hospital', 'Hospital.'], ['play', 'Jugar (deportes o juegos).']],
  modules: [
    {
      key: 'daily-routine',
      title: 'La rutina diaria',
      lessons: [
        {
          key: 'present-simple',
          title: 'Present simple',
          md: `## Lo que hago todos los días

- **I get up** at 6. → Me levanto a las 6.
- **I have breakfast.** → Desayuno.
- **I go to school.** → Voy al colegio.
- **I go to bed** at 9. → Me acuesto a las 9.

Con **he / she / it** el verbo lleva **-s** o **-es**:
- **She gets up** at 6. · **He goes** to school. · **She watches** TV.`,
          items: [
            sc('Completa: "She ___ up at seven."', ['gets', 'get', 'getting'], 'Con **she**, el verbo lleva -s: **gets**.'),
            sc('Completa: "I ___ to school by bike."', ['go', 'goes', 'going'], 'Con **I** no se agrega -s: **go**.'),
            sc('¿Qué significa **I have breakfast**?', ['Desayuno', 'Almuerzo', 'Me acuesto'], '**have breakfast** = desayunar.'),
          ],
        },
        {
          key: 'reading-a-routine',
          title: 'Reading: Sara’s day',
          md: `## Lectura

${rutina}

Fíjate en los verbos con **-s**: *lives, gets, has, goes, does, plays*.`,
          items: [
            sc(`${rutina}\n\nWhere does Sara live?`, ['In Pereira', 'In Bogotá', 'In Cali'], 'She lives **in Pereira**.'),
            sc(`${rutina}\n\nHow does Sara go to school?`, ['By bus', 'By bike', 'On foot'], 'She goes to school **by bus**.'),
            tf(`${rutina}\n\nSara plays basketball in the morning.`, false, 'She plays basketball **in the afternoon**.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "He ___ TV after school."', ['watches', 'watch', 'watching'], 'Verbos terminados en -ch llevan **-es**.'),
        sc(`${rutina}\n\nWhat time does Sara go to bed?`, ['At nine o\'clock', 'At six o\'clock', 'At noon'], '**At nine o\'clock**.'),
        ord('Ordena la rutina de un día normal.', ['get up', 'have breakfast', 'go to school', 'go to bed'], 'Levantarse, desayunar, ir al colegio y acostarse.'),
        tf('En presente simple, con **she** el verbo lleva -s.', true, 'Ejemplo: *she plays*.'),
      ],
    },
    {
      key: 'telling-the-time',
      title: 'La hora',
      lessons: [
        {
          key: 'what-time-is-it',
          title: 'What time is it?',
          md: `## Decir la hora

- 7:00 → **It's seven o'clock.**
- 7:30 → **It's half past seven.**
- 7:15 → **It's quarter past seven.**
- 7:45 → **It's quarter to eight.**

**What time is it?** → ¿Qué hora es?
**At what time…?** → ¿A qué hora…?`,
          items: [
            sc('¿Cómo se dice 3:00?', ['It\'s three o\'clock.', 'It\'s half past three.', 'It\'s quarter to three.'], 'En punto: **o\'clock**.'),
            sc('¿Qué hora es **half past ten**?', ['10:30', '10:15', '9:30'], '**half past** = y media: 10:30.'),
            sc('¿Qué hora es **quarter past four**?', ['4:15', '4:45', '3:45'], '**quarter past** = y cuarto: 4:15.'),
          ],
        },
        {
          key: 'schedule',
          title: 'My schedule',
          md: `## Mi horario

| Time | Activity |
|---|---|
| 6:00 | get up |
| 6:30 | have breakfast |
| 7:00 | go to school |
| 12:30 | have lunch |
| 9:00 p. m. | go to bed |

**I have lunch at half past twelve.** → Almuerzo a las 12:30.`,
          items: [
            sc('Según el horario, ¿a qué hora desayuna? **I have breakfast at…**', ['half past six', 'six o\'clock', 'seven o\'clock'], '6:30 = **half past six**.'),
            sc('¿Qué significa **have lunch**?', ['Almorzar', 'Cenar', 'Desayunar'], '**lunch** = almuerzo.'),
            match('Une cada hora con su forma en inglés.', [['8:00', 'eight o\'clock'], ['8:30', 'half past eight'], ['8:15', 'quarter past eight']], 'Formas de decir la **hora**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo preguntas la hora?', ['What time is it?', 'How old are you?', 'Where are you?'], '**What time is it?**'),
        sc('¿Qué hora es **quarter to nine**?', ['8:45', '9:15', '9:45'], 'Un cuarto para las nueve: **8:45**.'),
        sc('¿Cómo se dice 12:30?', ['half past twelve', 'quarter past twelve', 'twelve o\'clock'], '12:30 = **half past twelve**.'),
        tf('**o\'clock** se usa para las horas en punto.', true, 'Ejemplo: *five o\'clock*.'),
      ],
    },
    {
      key: 'places-in-town',
      title: 'Lugares del pueblo y la ciudad',
      lessons: [
        {
          key: 'places',
          title: 'Places in town',
          md: `## Lugares

- **school** → colegio · **hospital** → hospital
- **park** → parque · **church** → iglesia
- **supermarket** → supermercado · **bakery** → panadería
- **library** → biblioteca · **bank** → banco
- **square** → plaza

**I buy bread at the bakery.** → Compro pan en la panadería.`,
          items: deParejas((p) => `¿Dónde haces esto? **${p}**`, [['I borrow books.', 'library'], ['I buy bread.', 'bakery'], ['I see a doctor.', 'hospital']], (p, l) => `${p} → en la **${l}**.`),
        },
        {
          key: 'prepositions-of-place',
          title: 'Where is it?',
          md: `## ¿Dónde está?

- **next to** → al lado de
- **between** → entre
- **in front of** → frente a
- **behind** → detrás de
- **across from** → al frente de (al otro lado)

**The bank is next to the church.** → El banco está al lado de la iglesia.
**The park is between the school and the library.** → El parque está entre el colegio y la biblioteca.`,
          items: [
            sc('¿Qué significa **next to**?', ['Al lado de', 'Detrás de', 'Encima de'], '**next to** = al lado de.'),
            sc('¿Qué significa **behind**?', ['Detrás de', 'Frente a', 'Entre'], '**behind** = detrás de.'),
            sc('"The bakery is ___ the bank and the park." (entre)', ['between', 'behind', 'next'], '**between** = entre.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se dice **biblioteca** en inglés?', ['library', 'bookstore', 'bakery'], 'Biblioteca = **library**.'),
        sc('¿Qué significa **in front of**?', ['Frente a', 'Detrás de', 'Lejos de'], '**in front of** = frente a.'),
        sc('¿Dónde compras comida? **At the…**', ['supermarket', 'library', 'bank'], 'En el **supermarket**.'),
        tf('**hospital** se escribe igual en inglés y en español.', true, 'Pero se pronuncia **diferente**.'),
      ],
    },
    {
      key: 'sports-and-free-time',
      title: 'Deportes y tiempo libre',
      lessons: [
        {
          key: 'sports',
          title: 'Sports',
          md: `## Deportes

Con **play** (deportes con balón): **play soccer**, **play basketball**, **play volleyball**, **play tennis**.

Con **go** (actividades con -ing): **go swimming**, **go cycling**, **go skating**.

Colombia tiene grandes deportistas: **Mariana Pajón** (BMX), **Egan Bernal** (ciclismo), **Caterine Ibargüen** (atletismo).`,
          items: [
            sc('Completa: "I ___ soccer with my friends."', ['play', 'go', 'do'], 'Deportes con balón: **play**.'),
            sc('Completa: "We ___ swimming on Saturdays."', ['go', 'play', 'have'], 'Actividades con -ing: **go**.'),
            sc('¿Qué deporte practica Egan Bernal?', ['Cycling', 'Swimming', 'Tennis'], 'Egan Bernal es **ciclista**.'),
          ],
        },
        {
          key: 'how-often',
          title: 'How often?',
          md: `## ¿Con qué frecuencia?

- **always** → siempre (100 %)
- **usually** → usualmente
- **sometimes** → a veces
- **never** → nunca (0 %)

Van **antes** del verbo: **I always play soccer on Sundays.** / **She never eats meat.**`,
          items: [
            sc('¿Qué significa **never**?', ['Nunca', 'Siempre', 'A veces'], '**never** = nunca.'),
            ord('Ordena de más frecuente a menos frecuente.', ['always', 'usually', 'sometimes', 'never'], 'De 100 % a 0 %.'),
            sc('¿Cuál oración está bien?', ['I sometimes play tennis.', 'I play sometimes tennis.', 'Sometimes I tennis play.'], 'El adverbio va **antes del verbo**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué significa **always**?', ['Siempre', 'Nunca', 'A veces'], '**always** = siempre.'),
        sc('Completa: "They ___ cycling every weekend."', ['go', 'play', 'are'], '**go cycling**.'),
        sc('¿Qué deportista colombiana es campeona de BMX?', ['Mariana Pajón', 'Shakira', 'Sofía Vergara'], '**Mariana Pajón**.'),
        tf('**sometimes** significa "a veces".', true, '**sometimes** = a veces.'),
      ],
    },
  ],
  final: [
    sc('Completa: "My brother ___ to school at seven."', ['goes', 'go', 'going'], 'Con **he**: **goes**.'),
    sc(`${rutina}\n\nWhat does Sara have for breakfast?`, ['Arepa, eggs and hot chocolate', 'Rice and chicken', 'Bread and milk'], 'She has **arepa, eggs and hot chocolate**.'),
    sc('¿Qué hora es **half past two**?', ['2:30', '2:15', '1:30'], '**half past two** = 2:30.'),
    sc('¿Cómo se dice 6:00?', ['It\'s six o\'clock.', 'It\'s half past six.', 'It\'s quarter to six.'], 'En punto: **o\'clock**.'),
    sc('¿Dónde ves a un médico?', ['At the hospital', 'At the bakery', 'At the park'], 'En el **hospital**.'),
    sc('¿Qué significa **between**?', ['Entre', 'Detrás', 'Debajo'], '**between** = entre.'),
    sc('Completa: "She ___ basketball after school."', ['plays', 'play', 'go'], 'Con **she**: **plays**.'),
    sc('¿Cuál oración está bien escrita?', ['I never eat onions.', 'I eat never onions.', 'Never I onions eat.'], 'El adverbio va **antes del verbo**.'),
    mc('¿Cuáles son lugares de la ciudad? (marca todos)', ['bank', 'library', 'park'], ['breakfast', 'Monday'], 'Breakfast es comida y Monday es un **día**.'),
    short('Escribe en inglés la pregunta "¿Qué hora es?" (sin signos)', ['what time is it', 'What time is it?', 'What time is it'], '**What time is it?**'),
  ],
}
