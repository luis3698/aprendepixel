import { match, ord, sc, short, tf, mc } from '../../dsl.mjs'

const tortuga = `> **La tortuga que quería volar**
>
> En la orilla de una laguna vivía Lola, una tortuga muy curiosa. Todos los días miraba a las garzas volar y suspiraba. Un día, dos garzas le ofrecieron ayuda: Lola mordería un palo y ellas lo llevarían en el pico. Así volaron sobre los árboles. Lola estaba tan feliz que quiso gritar "¡Estoy volando!", pero al abrir la boca soltó el palo y cayó en el agua. Desde entonces, Lola aprendió que hay momentos para hablar y momentos para guardar silencio.`

const receta = `> **Limonada de panela**
>
> Necesitas: 1 litro de agua, 1 pedazo de panela, 2 limones.
>
> 1. Disuelve la panela en el agua.
> 2. Exprime los limones.
> 3. Mezcla y sirve con hielo.`

export default {
  tema: 'Cuentos, recetas y palabras',
  summary: 'Partes del cuento, textos que dan instrucciones, sustantivos y adjetivos, y uso de mayúsculas para 2.º.',
  description: 'Un curso para **2.º** que lee cuentos con inicio, nudo y desenlace, sigue instrucciones de recetas y avisos, y empieza a reconocer las clases de palabras: **sustantivos** (nombres) y **adjetivos** (cualidades).',
  c: 'LC-1',
  objectives: ['Identificar inicio, nudo y desenlace en un cuento.', 'Seguir los pasos de un texto instructivo.', 'Reconocer sustantivos y adjetivos.', 'Usar mayúscula en nombres propios y al inicio de una oración.'],
  glossary: [['nudo', 'Parte del cuento donde aparece el problema.'], ['sustantivo', 'Palabra que nombra personas, animales, cosas o lugares.'], ['adjetivo', 'Palabra que dice cómo es algo: grande, rojo, alegre.']],
  modules: [
    {
      key: 'partes-del-cuento',
      title: 'Partes del cuento',
      lessons: [
        {
          key: 'inicio-nudo-desenlace',
          title: 'Inicio, nudo y desenlace',
          md: `## La estructura del cuento

${tortuga}

- **Inicio**: presenta a Lola, una tortuga curiosa que quería volar.
- **Nudo**: las garzas la llevan volando… ¡y ella abre la boca!
- **Desenlace**: cae al agua y aprende una lección.`,
          items: [
            sc(`${tortuga}\n\n¿Qué quería Lola?`, ['Volar', 'Nadar más rápido', 'Comer pescado'], 'Lola miraba a las garzas y quería **volar**.'),
            ord(`${tortuga}\n\nOrdena lo que pasó.`, ['Lola miraba volar a las garzas.', 'Las garzas la llevaron con un palo.', 'Lola abrió la boca y cayó al agua.'], 'Ese es el orden del cuento: deseo, vuelo y caída.'),
            sc(`${tortuga}\n\n¿Qué pasa en el **nudo** del cuento?`, ['Lola vuela y abre la boca para gritar.', 'Lola vive en la laguna.', 'Lola aprende una lección.'], 'El **nudo** es el momento del problema: vuela y suelta el palo.'),
          ],
        },
        {
          key: 'lo-que-aprendemos',
          title: '¿Qué nos enseña?',
          md: `## Más allá de lo que se dice

Algunos cuentos dejan una **enseñanza**. Para encontrarla, pregúntate: ¿qué hizo mal o bien el personaje? ¿qué le pasó por eso?

Lola habló en el momento equivocado y cayó. La enseñanza: **hay que pensar antes de hablar**.

También podemos imaginar **cómo se sienten** los personajes por lo que hacen o dicen.`,
          items: [
            sc(`${tortuga}\n\n¿Qué aprendió Lola?`, ['Que hay momentos para hablar y para guardar silencio.', 'Que las garzas son malas.', 'Que volar es aburrido.'], 'El final lo dice: **hay momentos para hablar y momentos para guardar silencio**.'),
            sc(`${tortuga}\n\n¿Cómo se sentía Lola mientras volaba?`, ['Feliz', 'Asustada', 'Aburrida'], 'El cuento dice que "estaba **tan feliz** que quiso gritar".'),
            tf(`${tortuga}\n\nLas garzas querían hacerle daño a Lola.`, false, 'Las garzas le **ofrecieron ayuda**; Lola cayó porque abrió la boca.'),
          ],
        },
      ],
      quiz: [
        sc('¿En qué parte del cuento se presenta a los personajes?', ['Inicio', 'Nudo', 'Desenlace'], 'Los personajes se presentan en el **inicio**.'),
        sc('¿En qué parte del cuento se resuelve el problema?', ['Desenlace', 'Inicio', 'Título'], 'El problema se resuelve en el **desenlace**.'),
        sc(`${tortuga}\n\n¿Dónde vivía Lola?`, ['En la orilla de una laguna', 'En el mar', 'En una casa'], 'Vivía **en la orilla de una laguna**.'),
      ],
    },
    {
      key: 'textos-que-ensenan',
      title: 'Textos que enseñan a hacer',
      lessons: [
        {
          key: 'recetas',
          title: 'Leemos una receta',
          md: `## Los textos instructivos

Una **receta** dice cómo preparar algo. Tiene:

1. **Título**: qué vamos a hacer.
2. **Materiales o ingredientes**: lo que necesitamos.
3. **Pasos** numerados, en orden.

${receta}

> Si cambias el orden de los pasos, ¡la receta puede salir mal!`,
          items: [
            sc(`${receta}\n\n¿Cuántos limones se necesitan?`, ['2', '1', '3'], 'Los ingredientes dicen **2 limones**.'),
            ord(`${receta}\n\nOrdena los pasos.`, ['Disolver la panela en el agua.', 'Exprimir los limones.', 'Mezclar y servir con hielo.'], 'Los pasos van en ese orden: 1, 2 y 3.'),
            sc(`${receta}\n\n¿Para qué sirve este texto?`, ['Para enseñar a preparar algo.', 'Para contar una historia.', 'Para vender limones.'], 'Es un **texto instructivo**: enseña a preparar limonada de panela.'),
          ],
        },
        {
          key: 'avisos',
          title: 'Avisos y carteles',
          md: `## Mensajes cortos

En la calle y en el colegio hay **avisos**: textos cortos que informan o piden algo.

- "**Silencio, biblioteca**" → pide no hacer ruido.
- "**Prohibido arrojar basura**" → pide no botar basura.
- "**Salida**" → indica por dónde salir.

Los avisos usan pocas palabras, letras grandes y a veces dibujos.`,
          items: [
            sc('Un aviso dice: "**Lávate las manos antes de comer**". ¿Dónde es más probable verlo?', ['En el comedor del colegio', 'En la cancha de fútbol', 'En un bus'], 'El aviso habla de comer: es útil en el **comedor**.'),
            match('Une cada aviso con lo que pide.', [['Silencio', 'no hacer ruido'], ['No pisar el césped', 'caminar por el sendero'], ['Cierre la llave', 'cuidar el agua']], 'Cada aviso pide algo distinto con pocas palabras.'),
            tf('Los avisos suelen ser textos muy largos.', false, 'Los avisos usan **pocas palabras** para que se lean rápido.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué parte de una receta dice lo que se necesita?', ['Los ingredientes', 'El título', 'El final'], 'Los **ingredientes** dicen lo que se necesita.'),
        sc('Un cartel dice "**Cuidado: piso mojado**". ¿Qué debes hacer?', ['Caminar con cuidado', 'Correr', 'Mojar el piso'], 'El aviso advierte que puedes resbalar: **camina con cuidado**.'),
        tf('Los pasos de una receta van en orden.', true, 'Sí: los pasos se siguen **en orden**.'),
      ],
    },
    {
      key: 'clases-de-palabras',
      title: 'Clases de palabras',
      lessons: [
        {
          key: 'sustantivos-y-adjetivos',
          title: 'Nombres y cualidades',
          md: `## Sustantivos

Nombran personas, animales, cosas o lugares: **niña, perro, lápiz, parque**.

## Adjetivos

Dicen **cómo es** algo: **alta, pequeño, rojo, alegre**.

En "**El perro pequeño ladra**": *perro* es sustantivo y *pequeño* es adjetivo.

> Truco: si puedes poner "el" o "la" antes, suele ser sustantivo. Si responde "¿cómo es?", es adjetivo.`,
          items: [
            sc('En la oración "La flor amarilla huele rico", ¿cuál palabra es un **adjetivo**?', ['amarilla', 'flor', 'huele'], '**Amarilla** dice cómo es la flor: es un adjetivo.'),
            mc('¿Cuáles palabras son **sustantivos**? (marca todas)', ['mesa', 'gato', 'escuela'], ['bonito', 'rápido'], 'Mesa, gato y escuela **nombran** cosas, animales y lugares.'),
            match('Une cada sustantivo con un adjetivo que lo describa.', [['el sol', 'brillante'], ['el hielo', 'frío'], ['el elefante', 'grande']], 'Los adjetivos dicen cómo son los sustantivos.'),
          ],
        },
        {
          key: 'mayusculas',
          title: '¿Cuándo uso mayúscula?',
          md: `## Reglas de mayúscula

Se escribe con **mayúscula inicial**:

1. La **primera palabra** de una oración: **H**oy llueve.
2. Los **nombres propios** de personas: **C**amila, **J**uan.
3. Los nombres de **lugares**: **B**ogotá, **C**olombia, el río **M**agdalena.
4. Los nombres de **mascotas**: **T**oby.

Los nombres comunes van en minúscula: perro, ciudad, río.`,
          items: [
            sc('¿Cuál está bien escrita?', ['Mi prima vive en Cali.', 'mi prima vive en cali.', 'Mi Prima vive en cali.'], '"Mi" va con mayúscula por ser el inicio, y **Cali** por ser un nombre de lugar.'),
            short('Escribe correctamente el nombre de nuestro país: colombia', ['Colombia'], 'Es un nombre propio: **Colombia**, con mayúscula.'),
            tf('La palabra "perro" siempre se escribe con mayúscula.', false, '"Perro" es un nombre común: va en **minúscula**, salvo al inicio de una oración.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cuál palabra es un adjetivo?', ['feliz', 'casa', 'Pedro'], '**Feliz** dice cómo es alguien: es un adjetivo.'),
        sc('¿Cuál nombre necesita mayúscula?', ['medellín', 'árbol', 'silla'], '**Medellín** es el nombre de una ciudad: Medellín.'),
        match('Une cada palabra con su clase.', [['montaña', 'sustantivo'], ['alta', 'adjetivo']], '**Montaña** nombra un lugar; **alta** dice cómo es.'),
      ],
    },
  ],
  final: [
    sc('¿Qué parte del cuento tiene el problema?', ['El nudo', 'El inicio', 'El desenlace'], 'El problema aparece en el **nudo**.'),
    sc(`${tortuga}\n\n¿Por qué cayó Lola al agua?`, ['Porque abrió la boca para gritar.', 'Porque las garzas la soltaron.', 'Porque se rompió el palo.'], 'Al abrir la boca **soltó el palo**.'),
    sc(`${receta}\n\n¿Qué se hace después de disolver la panela?`, ['Exprimir los limones', 'Servir con hielo', 'Comprar panela'], 'El paso 2 es **exprimir los limones**.'),
    sc('¿Qué tipo de texto da pasos para hacer algo?', ['Instructivo', 'Cuento', 'Poema'], 'Los textos que dan pasos son **instructivos**.'),
    sc('En "El niño alegre canta", ¿cuál es el sustantivo?', ['niño', 'alegre', 'canta'], '**Niño** nombra a una persona.'),
    tf('"Barranquilla" se escribe con mayúscula porque es el nombre de una ciudad.', true, 'Los nombres de lugares van con **mayúscula**.'),
    ord('Ordena para formar la oración.', ['Las', 'garzas', 'vuelan', 'alto.'], '**Las garzas vuelan alto.**'),
    short('Escribe un adjetivo que describa al sol (por ejemplo: brillante, caliente, amarillo).', ['brillante', 'caliente', 'amarillo', 'grande', 'radiante', 'luminoso', 'redondo', 'fuerte'], 'Cualquier palabra que diga **cómo es** el sol es un adjetivo.'),
  ],
}
