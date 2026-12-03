import { match, ord, sc, tf, short, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Food, clothes and the week',
  summary: 'Comida y gustos (I like), ropa y clima, días de la semana, there is / there are y can para habilidades, en inglés para 3.º.',
  description: 'Un curso para **3.º** que habla en inglés de la **comida** que nos gusta, la **ropa** según el **clima**, los **días de la semana**, lo que hay en un lugar (**there is / there are**) y lo que sabemos hacer (**can**).',
  c: 'ING-2',
  objectives: ['Expresar gustos con I like / I don’t like.', 'Nombrar prendas de vestir y describir el clima.', 'Decir los días de la semana.', 'Usar there is / there are.', 'Expresar habilidades con can / can’t.'],
  glossary: [['I like', 'Me gusta.'], ['weather', 'Clima, tiempo atmosférico.'], ['there is', 'Hay (singular).'], ['can', 'Poder, saber hacer algo.']],
  modules: [
    {
      key: 'food-and-likes',
      title: 'Comida y gustos',
      lessons: [
        {
          key: 'food',
          title: 'Food',
          md: `## La comida

- **rice** → arroz 🍚
- **bread** → pan 🍞
- **milk** → leche 🥛
- **eggs** → huevos 🥚
- **chicken** → pollo 🍗
- **apple** → manzana 🍎
- **banana** → banano 🍌
- **water** → agua 💧

En Colombia comemos **arepa**, ¡y en inglés también se dice *arepa*!`,
          items: [
            ...deParejas((f) => `¿Qué significa **${f}**?`, [['bread', 'Pan'], ['milk', 'Leche'], ['eggs', 'Huevos']], (f, e) => `**${f}** = ${e.toLowerCase()}.`),
            short('Escribe en inglés la palabra **agua**.', ['water'], 'Agua = **water**.'),
          ],
        },
        {
          key: 'i-like',
          title: 'I like / I don’t like',
          md: `## Mis gustos

- **I like bananas.** → Me gustan los bananos. 😀
- **I don't like onions.** → No me gustan las cebollas. 😖
- **Do you like rice? — Yes, I do. / No, I don't.**

> **don't** = do not.`,
          items: [
            sc('¿Qué significa **I like apples**?', ['Me gustan las manzanas', 'No me gustan las manzanas', 'Tengo manzanas'], '**I like** = me gusta(n).'),
            sc('¿Cómo dices "No me gusta la leche"?', ['I don\'t like milk.', 'I like milk.', 'I am milk.'], 'Negativo: **I don\'t like**.'),
            sc('**Do you like chicken?** — Respuesta afirmativa:', ['Yes, I do.', 'No, I don\'t.', 'Yes, I am.'], 'Afirmativo: **Yes, I do.**'),
            tf('**don\'t** es la forma corta de **do not**.', true, '**don\'t** = do not.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se dice **arroz** en inglés?', ['rice', 'bread', 'egg'], 'Arroz = **rice**.'),
        sc('Completa: "I ___ like broccoli. It\'s horrible!"', ['don\'t', 'do', 'am'], 'Negativo: **don\'t**.'),
        match('Une cada comida con su significado.', [['chicken', 'pollo'], ['banana', 'banano'], ['apple', 'manzana']], 'Vocabulario de **comida**.'),
      ],
    },
    {
      key: 'clothes-and-weather',
      title: 'Ropa y clima',
      lessons: [
        {
          key: 'clothes',
          title: 'Clothes',
          md: `## La ropa

- **shirt** → camisa · **T-shirt** → camiseta
- **pants** → pantalón
- **dress** → vestido
- **shoes** → zapatos
- **hat** → sombrero
- **jacket** → chaqueta
- **skirt** → falda

**I am wearing a blue T-shirt.** → Tengo puesta una camiseta azul.`,
          items: [
            match('Une cada prenda con su significado.', [['shoes', 'zapatos'], ['hat', 'sombrero'], ['jacket', 'chaqueta']], 'Vocabulario de **ropa**.'),
            sc('¿Qué significa **dress**?', ['Vestido', 'Zapato', 'Camisa'], '**dress** = vestido.'),
            sc('¿Qué significa **I am wearing a red hat**?', ['Tengo puesto un sombrero rojo', 'Me gusta el sombrero', 'Compro un sombrero'], '**wearing** = llevar puesto.'),
            sc('¿Cómo se dice **pantalón** en inglés?', ['pants', 'shirt', 'socks'], 'Pantalón = **pants**.'),
          ],
        },
        {
          key: 'weather',
          title: 'What\'s the weather like?',
          md: `## El clima

- **It's sunny.** → Está soleado. ☀️
- **It's rainy.** → Está lluvioso. 🌧️
- **It's cloudy.** → Está nublado. ☁️
- **It's windy.** → Hace viento. 🌬️
- **It's hot.** → Hace calor. · **It's cold.** → Hace frío.

**It's rainy. I need an umbrella!** → Llueve. ¡Necesito un paraguas!`,
          items: [
            sc('¿Qué significa **It\'s sunny**?', ['Está soleado', 'Está lloviendo', 'Hace frío'], '**sunny** = soleado.'),
            sc('Hace mucho frío. ¿Qué te pones?', ['a jacket', 'a swimsuit', 'sunglasses'], 'Con frío: **a jacket** (chaqueta).'),
            sc('**It\'s rainy.** ¿Qué necesitas?', ['An umbrella', 'A hat for the sun', 'A ball'], 'Con lluvia: **umbrella** (paraguas).'),
            tf('**It\'s cold** significa "hace calor".', false, '**cold** = frío; **hot** = calor.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué significa **It\'s cloudy**?', ['Está nublado', 'Está soleado', 'Hace viento'], '**cloudy** = nublado.'),
        sc('¿Cómo se dice **zapatos** en inglés?', ['shoes', 'socks', 'shirts'], 'Zapatos = **shoes**.'),
        sc('En Cartagena hace mucho calor. **It\'s…**', ['hot', 'cold', 'snowy'], '**hot** = calor.'),
      ],
    },
    {
      key: 'week-there-is-can',
      title: 'La semana, there is y can',
      lessons: [
        {
          key: 'days-of-the-week',
          title: 'Days of the week',
          md: `## Los días

**Monday** (lunes), **Tuesday** (martes), **Wednesday** (miércoles), **Thursday** (jueves), **Friday** (viernes), **Saturday** (sábado), **Sunday** (domingo).

> En inglés, los días se escriben **con mayúscula**.

**There is / There are** (hay):
- **There is** a cat. → Hay un gato. (uno)
- **There are** three cats. → Hay tres gatos. (varios)`,
          items: [
            ord('Ordena los días de la semana.', ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], 'Lunes, martes, miércoles, jueves.'),
            sc('¿Qué día es **Friday**?', ['Viernes', 'Lunes', 'Domingo'], '**Friday** = viernes.'),
            sc('Completa: "There ___ two books on the table."', ['are', 'is', 'am'], 'Varios libros: **There are**.'),
            sc('Completa: "There ___ a dog in the park."', ['is', 'are', 'be'], 'Un perro: **There is**.'),
          ],
        },
        {
          key: 'can-cant',
          title: 'I can / I can’t',
          md: `## Lo que sé hacer

- **I can swim.** → Sé nadar. 🏊
- **I can't fly.** → No puedo volar. (**can't** = cannot)
- **Can you dance? — Yes, I can. / No, I can't.**

Verbos útiles: **run** (correr), **jump** (saltar), **swim** (nadar), **sing** (cantar), **dance** (bailar), **ride a bike** (montar en bicicleta).`,
          items: [
            sc('¿Qué significa **I can swim**?', ['Sé nadar', 'No sé nadar', 'Me gusta nadar'], '**can** = poder / saber.'),
            sc('Un pez no puede caminar. **A fish ___ walk.**', ['can\'t', 'can', 'is'], 'No puede: **can\'t**.'),
            match('Une cada verbo con su significado.', [['jump', 'saltar'], ['sing', 'cantar'], ['run', 'correr']], 'Verbos de **acción**.'),
            sc('**Can you ride a bike?** — Sí:', ['Yes, I can.', 'Yes, I do.', 'Yes, I am.'], 'Con can se responde **Yes, I can.**'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué día viene después de **Saturday**?', ['Sunday', 'Monday', 'Friday'], 'Después del sábado: **Sunday**.'),
        sc('Completa: "There ___ five apples."', ['are', 'is', 'am'], 'Plural: **are**.'),
        sc('Un pájaro sabe volar. **A bird ___ fly.**', ['can', 'can\'t', 'don\'t'], 'Sí puede: **can**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué significa **I don\'t like fish**?', ['No me gusta el pescado', 'Me gusta el pescado', 'Tengo un pez'], '**don\'t like** = no me gusta.'),
    sc('¿Qué significa **eggs**?', ['Huevos', 'Uvas', 'Arroz'], '**eggs** = huevos.'),
    sc('¿Qué te pones para el sol en la playa?', ['a hat', 'a jacket', 'boots for snow'], 'Un **hat** (sombrero).'),
    sc('¿Qué significa **It\'s windy**?', ['Hace viento', 'Está nublado', 'Hace calor'], '**windy** = con viento.'),
    sc('¿Qué día es **Wednesday**?', ['Miércoles', 'Martes', 'Jueves'], '**Wednesday** = miércoles.'),
    sc('Completa: "There ___ a teacher in the classroom."', ['is', 'are', 'am'], 'Uno: **is**.'),
    sc('Completa: "I ___ swim. I don\'t know how."', ['can\'t', 'can', 'do'], 'No sabe: **can\'t**.'),
    mc('¿Cuáles son prendas de vestir? (marca todas)', ['shirt', 'skirt', 'shoes'], ['bread', 'milk'], 'Bread y milk son **comida**.'),
  ],
}
