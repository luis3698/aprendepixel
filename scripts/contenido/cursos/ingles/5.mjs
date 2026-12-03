import { match, ord, sc, tf, short, mc, deParejas } from '../../dsl.mjs'

const descripcion = `> **My best friend**
>
> My best friend is Tomás. He is eleven years old. He is tall and thin, and he has short black hair and brown eyes. He is very funny and kind. He likes drawing and playing video games. He doesn't like vegetables!`

export default {
  tema: 'People, actions and animals',
  summary: 'Describir personas, presente continuo, animales y sus hábitats, comparativos y la casa con preposiciones, en inglés para 5.º.',
  description: 'Un curso para **5.º** que describe en inglés el **aspecto y la personalidad** de las personas, cuenta lo que pasa **ahora mismo** (presente continuo), compara **animales** y describe la **casa**.',
  c: 'ING-2',
  objectives: ['Describir la apariencia y la personalidad de una persona.', 'Usar el presente continuo para acciones en curso.', 'Comparar animales con adjetivos comparativos.', 'Describir la casa y ubicar objetos con preposiciones.'],
  glossary: [['tall', 'Alto.'], ['kind', 'Amable.'], ['bigger than', 'Más grande que.'], ['kitchen', 'Cocina.']],
  modules: [
    {
      key: 'describing-people',
      title: 'Describir personas',
      lessons: [
        {
          key: 'appearance',
          title: 'Appearance',
          md: `## ¿Cómo es físicamente?

- **tall / short** → alto / bajo
- **thin / strong** → delgado / fuerte
- **long / short hair** → pelo largo / corto
- **curly / straight hair** → pelo crespo / liso
- **brown / blue / green eyes** → ojos cafés / azules / verdes

**She is tall. She has long curly hair.** → Es alta. Tiene el pelo largo y crespo.

> Usamos **is** para el tamaño y **has** para el pelo y los ojos.`,
          items: [
            sc('¿Qué significa **short hair**?', ['Pelo corto', 'Pelo largo', 'Pelo crespo'], '**short hair** = pelo corto.'),
            sc('Completa: "My mom ___ green eyes."', ['has', 'is', 'are'], 'Para ojos y pelo usamos **has**.'),
            sc('Completa: "My dad ___ tall and strong."', ['is', 'has', 'have'], 'Para el tamaño usamos **is**.'),
            match('Une cada adjetivo con su opuesto.', [['tall', 'short'], ['long', 'short (hair)'], ['curly', 'straight']], 'Adjetivos **opuestos**.'),
          ],
        },
        {
          key: 'personality',
          title: 'Personality',
          md: `## ¿Cómo es su forma de ser?

- **kind** → amable · **funny** → chistoso
- **shy** → tímido · **friendly** → amigable
- **lazy** → perezoso · **hardworking** → trabajador
- **smart** → inteligente · **brave** → valiente

${descripcion}`,
          items: [
            sc(`${descripcion}\n\nHow old is Tomás?`, ['Eleven', 'Ten', 'Twelve'], 'He is **eleven** years old.'),
            sc(`${descripcion}\n\nWhat color is his hair?`, ['Black', 'Brown', 'Blond'], 'He has short **black** hair.'),
            sc(`${descripcion}\n\nWhat does Tomás like?`, ['Drawing and video games', 'Vegetables', 'Swimming'], 'He likes **drawing and playing video games**.'),
            tf(`${descripcion}\n\nTomás is funny and kind.`, true, 'He is very **funny and kind**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué significa **shy**?', ['Tímido', 'Valiente', 'Perezoso'], '**shy** = tímido.'),
        sc(`${descripcion}\n\nWhat doesn't Tomás like?`, ['Vegetables', 'Drawing', 'Video games'], 'He **doesn\'t like vegetables**.'),
        sc('¿Cómo se dice "Ella tiene el pelo largo"?', ['She has long hair.', 'She is long hair.', 'She have long hair.'], '**She has long hair.**'),
      ],
    },
    {
      key: 'present-continuous',
      title: 'Presente continuo',
      lessons: [
        {
          key: 'what-are-you-doing',
          title: 'What are you doing?',
          md: `## Lo que pasa ahora mismo

**Sujeto + am / is / are + verbo-ing**

- **I am reading.** → Estoy leyendo.
- **She is cooking.** → Ella está cocinando.
- **They are playing.** → Ellos están jugando.

Negativo: **He isn't sleeping.** Pregunta: **Are you listening?**

Reglas: *run → running*, *swim → swimming*, *dance → dancing*.`,
          items: [
            sc('Completa: "She ___ dancing now."', ['is', 'are', 'am'], 'Con **she**: **is**.'),
            sc('Completa: "We ___ watching a movie."', ['are', 'is', 'am'], 'Con **we**: **are**.'),
            sc('¿Cómo se escribe **swim** con -ing?', ['swimming', 'swiming', 'swimeing'], 'Se dobla la m: **swimming**.'),
            sc('¿Qué significa **I am eating**?', ['Estoy comiendo', 'Como todos los días', 'Comí ayer'], 'Presente continuo: **estoy comiendo**.'),
          ],
        },
        {
          key: 'now-vs-every-day',
          title: 'Now or every day?',
          md: `## Dos presentes

- **Presente simple** (rutinas): **I play** soccer **every Saturday**.
- **Presente continuo** (ahora): **I am playing** soccer **now**.

Palabras clave:
- Simple: *every day, always, usually, on Mondays*.
- Continuo: *now, right now, at the moment, look!*`,
          items: [
            sc('Completa: "Look! The baby ___ ." (sleep, ahora)', ['is sleeping', 'sleeps', 'sleep'], '"Look!" indica ahora: **is sleeping**.'),
            sc('Completa: "My dad ___ coffee every morning."', ['drinks', 'is drinking', 'drink'], '"Every morning" es rutina: **drinks**.'),
            match('Une cada expresión con el tiempo verbal que suele acompañar.', [['every day', 'presente simple'], ['right now', 'presente continuo']], 'Palabras **clave** de cada tiempo.'),
            tf('"I am doing my homework now" está en presente continuo.', true, 'Usa **am + doing**.'),
          ],
        },
      ],
      quiz: [
        sc('Completa: "They ___ playing in the park."', ['are', 'is', 'am'], 'Con **they**: **are**.'),
        sc('¿Cuál está en presente continuo?', ['She is singing.', 'She sings.', 'She sang.'], '**is singing**.'),
        sc('Completa: "Be quiet! I ___ ."', ['am studying', 'study', 'studies'], 'Ahora mismo: **am studying**.'),
      ],
    },
    {
      key: 'animals-and-comparatives',
      title: 'Animales y comparativos',
      lessons: [
        {
          key: 'wild-animals',
          title: 'Wild animals and habitats',
          md: `## Animales y sus hábitats

| Animal | Habitat |
|---|---|
| **jaguar** | rainforest (selva) |
| **dolphin** | ocean (océano) |
| **spectacled bear** (oso de anteojos) | mountains / páramo |
| **camel** | desert (desierto) |
| **pink river dolphin** (delfín rosado) | Amazon River |

**The jaguar lives in the rainforest. It eats meat.**`,
          items: deParejas((a) => `Where does the **${a}** live?`, [['dolphin', 'In the ocean'], ['camel', 'In the desert'], ['jaguar', 'In the rainforest'], ['spectacled bear', 'In the mountains']], (a, h) => `The ${a} lives **${h.toLowerCase()}**.`),
        },
        {
          key: 'comparatives',
          title: 'Bigger, faster, more beautiful',
          md: `## Comparar

- Adjetivos cortos: **+ -er than**. *big → bigger than*, *fast → faster than*, *tall → taller than*.
- Terminados en -y: *happy → happier than*.
- Adjetivos largos: **more … than**. *more beautiful than*, *more dangerous than*.
- Irregulares: *good → better*, *bad → worse*.

**An elephant is bigger than a dog.** → Un elefante es más grande que un perro.`,
          items: [
            sc('Completa: "A cheetah is ___ than a turtle."', ['faster', 'more fast', 'fastest'], 'Adjetivo corto: **faster**.'),
            sc('Completa: "A lion is ___ than a cat."', ['more dangerous', 'dangerouser', 'most dangerous'], 'Adjetivo largo: **more dangerous**.'),
            sc('¿Cuál es el comparativo de **good**?', ['better', 'gooder', 'more good'], 'Es irregular: **better**.'),
            tf('"A mouse is bigger than an elephant" es verdadero.', false, 'El elefante es mucho **más grande**.'),
          ],
        },
      ],
      quiz: [
        sc('Where does the pink river dolphin live?', ['In the Amazon River', 'In the desert', 'In the snow'], 'In the **Amazon River**.'),
        sc('Completa: "My sister is ___ than me." (tall)', ['taller', 'more tall', 'tallest'], '**taller**.'),
        sc('¿Cuál es el comparativo de **happy**?', ['happier', 'more happy', 'happyer'], '-y → -ier: **happier**.'),
      ],
    },
    {
      key: 'my-house',
      title: 'Mi casa',
      lessons: [
        {
          key: 'rooms',
          title: 'Rooms of the house',
          md: `## Las partes de la casa

- **living room** → sala · **kitchen** → cocina
- **bedroom** → habitación · **bathroom** → baño
- **dining room** → comedor · **garden** → jardín · **patio**

**We cook in the kitchen. I sleep in my bedroom.**`,
          items: [
            sc('Where do you cook?', ['In the kitchen', 'In the bedroom', 'In the garden'], 'We cook **in the kitchen**.'),
            sc('¿Qué significa **bedroom**?', ['Habitación', 'Baño', 'Sala'], '**bedroom** = habitación.'),
            match('Une cada lugar con lo que haces allí.', [['bathroom', 'take a shower'], ['dining room', 'have lunch'], ['living room', 'watch TV']], 'Actividades en **la casa**.'),
            short('Escribe en inglés la palabra **cocina** (lugar de la casa).', ['kitchen', 'the kitchen'], 'Cocina = **kitchen**.'),
          ],
        },
        {
          key: 'prepositions',
          title: 'In, on, under',
          md: `## ¿Dónde está?

- **in** → dentro de: *The cat is **in** the box.*
- **on** → encima de: *The book is **on** the table.*
- **under** → debajo de: *The shoes are **under** the bed.*
- **next to** → al lado de · **behind** → detrás de.`,
          items: [
            sc('El libro está encima de la mesa. "The book is ___ the table."', ['on', 'in', 'under'], 'Encima: **on**.'),
            sc('Los zapatos están debajo de la cama. "The shoes are ___ the bed."', ['under', 'on', 'in'], 'Debajo: **under**.'),
            sc('¿Qué significa **The cat is in the box**?', ['El gato está dentro de la caja', 'El gato está encima de la caja', 'El gato está detrás de la caja'], '**in** = dentro de.'),
            tf('**behind** significa "detrás de".', true, '**behind** = detrás de.'),
          ],
        },
      ],
      quiz: [
        sc('Where do you take a shower?', ['In the bathroom', 'In the kitchen', 'In the garden'], '**In the bathroom**.'),
        sc('"The ball is ___ the chair." (debajo)', ['under', 'on', 'in'], '**under**.'),
        sc('¿Qué significa **living room**?', ['Sala', 'Comedor', 'Cocina'], '**living room** = sala.'),
      ],
    },
  ],
  final: [
    sc('Completa: "He ___ short brown hair."', ['has', 'is', 'are'], 'Pelo: **has**.'),
    sc('¿Qué significa **friendly**?', ['Amigable', 'Perezoso', 'Tímido'], '**friendly** = amigable.'),
    sc('Completa: "Listen! My sister ___ the piano."', ['is playing', 'plays', 'play'], 'Ahora: **is playing**.'),
    sc('Completa: "I ___ to school every day."', ['walk', 'am walking', 'walking'], 'Rutina: **walk**.'),
    sc('Where does the camel live?', ['In the desert', 'In the ocean', 'In the rainforest'], 'In the **desert**.'),
    sc('Completa: "A giraffe is ___ than a horse."', ['taller', 'more tall', 'tallest'], '**taller**.'),
    sc('Completa: "Bogotá is ___ than Cartagena." (cold)', ['colder', 'more cold', 'coldest'], '**colder**.'),
    sc('"The keys are ___ the bag." (dentro)', ['in', 'on', 'under'], '**in**.'),
    mc('¿Cuáles son partes de la casa? (marca todas)', ['kitchen', 'bedroom', 'bathroom'], ['jaguar', 'desert'], 'Jaguar es un animal y desert un **hábitat**.'),
    ord('Ordena las palabras para formar una oración.', ['The', 'dog', 'is', 'sleeping'], '**The dog is sleeping.**'),
  ],
}
