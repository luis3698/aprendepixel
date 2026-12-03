import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const relato = `> Esa mañana me desperté antes que el gallo. Mi abuelo ya estaba en la cocina, soplando el fogón. "Hoy vamos al río", me dijo, y yo sentí que el corazón se me salía. Nunca había pescado. Caminamos una hora entre cafetales hasta que el ruido del agua nos envolvió. Al final no pescamos nada, pero aprendí que la paciencia también es una forma de esperar algo bueno.`

const relato3 = `> Martín abrió el sobre con manos temblorosas. Llevaba meses esperando la respuesta de la beca. Afuera, su madre fingía barrer el patio, pero no dejaba de mirar por la ventana. Martín leyó la primera línea, cerró los ojos y sonrió.`

const expositivo = `> **Los páramos, fábricas de agua**
>
> Los páramos son ecosistemas de alta montaña, ubicados por lo general entre los 3.000 y los 4.000 metros sobre el nivel del mar. Colombia tiene cerca de la mitad de los páramos del mundo.
>
> Su planta más conocida es el frailejón, que capta la humedad de la neblina y la libera lentamente al suelo. Por eso, de los páramos nacen muchos ríos que abastecen de agua a ciudades como Bogotá.
>
> Sin embargo, la ganadería, los cultivos y la minería amenazan estos ecosistemas. Cuando un páramo se daña, puede tardar décadas en recuperarse.`

export default {
  tema: 'Narradores, textos expositivos y mitos',
  summary: 'Tipos de narrador, estructura de textos expositivos, mitos universales, intención comunicativa, figuras literarias y uso de la coma para 6.º.',
  description: 'Un curso para **6.º** que analiza **quién cuenta** una historia, cómo se organizan los textos que explican, qué buscan los textos (informar, convencer, entretener) y cómo se usan los signos de puntuación.',
  c: 'LC-2',
  objectives: ['Identificar el tipo de narrador de un relato.', 'Reconocer la estructura de un texto expositivo.', 'Comparar mitos de distintas culturas.', 'Identificar la intención comunicativa de un texto.', 'Usar correctamente la coma.'],
  glossary: [['narrador', 'La voz que cuenta la historia.'], ['texto expositivo', 'Texto que explica un tema de forma objetiva.'], ['intención comunicativa', 'Propósito con el que se escribe un texto: informar, convencer, entretener, dar instrucciones.'], ['hipérbole', 'Exageración con fines expresivos.']],
  modules: [
    {
      key: 'el-narrador',
      title: '¿Quién cuenta la historia?',
      lessons: [
        {
          key: 'tipos-de-narrador',
          title: 'Tipos de narrador',
          md: `## La voz que cuenta

- **Narrador protagonista** (1.ª persona): cuenta su propia historia. *"Me desperté antes que el gallo."*
- **Narrador testigo** (1.ª persona): cuenta lo que vio, pero no es el protagonista. *"Vi a Juan salir corriendo."*
- **Narrador omnisciente** (3.ª persona): lo sabe todo, incluso lo que piensan los personajes. *"Martín sentía miedo, aunque nadie lo notaba."*
- **Narrador observador** (3.ª persona): cuenta solo lo que se ve, como una cámara.

${relato}`,
          items: [
            sc(`${relato}\n\n¿Qué tipo de narrador tiene este relato?`, ['Protagonista', 'Omnisciente', 'Observador'], 'Cuenta su propia experiencia en primera persona: **protagonista**.'),
            sc(`${relato3}\n\n¿Qué tipo de narrador tiene este fragmento?`, ['Observador', 'Protagonista', 'Testigo en primera persona'], 'Narra en tercera persona solo lo que se ve (no dice qué piensan): **observador**.'),
            sc('"Laura sonreía, pero por dentro sentía que todo iba a salir mal." ¿Qué narrador puede saber esto?', ['Omnisciente', 'Observador', 'Testigo'], 'Solo el **omnisciente** conoce los pensamientos de los personajes.'),
            tf(`${relato}\n\nEl narrador sabe lo que piensa el abuelo.`, false, 'Solo cuenta lo que el abuelo **dice y hace**; habla de sus propios sentimientos.'),
          ],
        },
        {
          key: 'tiempo-y-espacio',
          title: 'Tiempo, espacio y conflicto',
          md: `## Los elementos del relato

- **Espacio**: dónde ocurre (un río, una ciudad, un barco).
- **Tiempo**: cuándo y cuánto dura (una mañana, varios años).
- **Conflicto**: el problema que mueve la historia.
- **Personajes**: principales y secundarios.

En el relato del abuelo: espacio → la cocina, los cafetales y el río; tiempo → una mañana; conflicto → el deseo de pescar por primera vez.`,
          items: [
            sc(`${relato}\n\n¿Por dónde caminaron el abuelo y el narrador?`, ['Entre cafetales', 'Por una playa', 'Por una ciudad'], 'Caminaron una hora **entre cafetales**.'),
            sc(`${relato}\n\n¿Qué aprendió el narrador?`, ['Que la paciencia es una forma de esperar algo bueno.', 'A pescar muy rápido.', 'Que el río es peligroso.'], 'Lo dice al final: **la paciencia también es una forma de esperar algo bueno**.'),
            sc(`${relato3}\n\n¿Qué esperaba Martín?`, ['La respuesta de una beca', 'Una carta de un amigo', 'Un regalo de cumpleaños'], 'Llevaba meses esperando **la respuesta de la beca**.'),
            sc(`${relato3}\n\n¿Qué se puede inferir del final?`, ['Recibió una buena noticia.', 'Le negaron la beca.', 'No entendió la carta.'], 'Cierra los ojos y **sonríe**: todo indica una buena noticia.'),
          ],
        },
      ],
      quiz: [
        match('Une cada fragmento con su narrador.', [['"Yo nunca había visto el mar."', 'protagonista'], ['"Ana pensaba en su padre mientras cocinaba."', 'omnisciente'], ['"Vi cómo mi vecino escondía la caja."', 'testigo']], 'Primera persona propia → protagonista; sabe pensamientos → omnisciente; cuenta lo que vio → testigo.'),
        sc('¿Qué elemento del relato es "el problema que mueve la historia"?', ['El conflicto', 'El espacio', 'El narrador'], 'Es el **conflicto**.'),
        sc('¿En qué persona narra un narrador protagonista?', ['Primera persona', 'Tercera persona', 'Segunda persona'], 'Usa **yo**: primera persona.'),
        tf('El narrador omnisciente conoce los pensamientos de los personajes.', true, 'Por eso se llama **omnisciente** (que todo lo sabe).'),
      ],
    },
    {
      key: 'textos-expositivos',
      title: 'Textos expositivos',
      lessons: [
        {
          key: 'estructura-expositiva',
          title: 'Introducción, desarrollo y conclusión',
          md: `## Cómo se organiza

${expositivo}

1. **Introducción**: presenta el tema (qué son los páramos, dónde están).
2. **Desarrollo**: explica con datos (el frailejón, los ríos).
3. **Conclusión** o cierre: problema o síntesis (las amenazas).

Los textos expositivos usan lenguaje **objetivo**, datos, ejemplos y a veces **comparaciones** o relaciones de **causa y efecto**.`,
          items: [
            sc(`${expositivo}\n\n¿Qué función cumple el frailejón según el texto?`, ['Capta la humedad de la neblina y la libera al suelo.', 'Da frutos para el ganado.', 'Impide que llueva.'], 'El texto dice que **capta la humedad y la libera lentamente**.'),
            sc(`${expositivo}\n\n¿Qué relación explica el segundo párrafo?`, ['Causa y efecto: el frailejón retiene agua, por eso nacen ríos.', 'Una comparación entre ciudades.', 'Una secuencia de pasos de una receta.'], 'El conector **"por eso"** marca la relación causa–efecto.'),
            sc(`${expositivo}\n\n¿Qué palabra introduce el problema en el último párrafo?`, ['Sin embargo', 'Por eso', 'Además'], '**Sin embargo** introduce una idea que contrasta.'),
            tf(`${expositivo}\n\nEl texto expresa sobre todo la opinión del autor.`, false, 'Es **expositivo**: presenta información con datos de forma objetiva.'),
          ],
        },
        {
          key: 'resumir',
          title: 'Resumir un texto',
          md: `## Lo esencial en pocas palabras

Para resumir:

1. Lee todo el texto.
2. Subraya la **idea principal** de cada párrafo.
3. Elimina ejemplos y detalles repetidos.
4. Escribe con tus palabras, uniendo las ideas con conectores.

**Resumen del texto de los páramos**: *Los páramos son ecosistemas de alta montaña abundantes en Colombia; el frailejón retiene agua y por eso allí nacen ríos que abastecen ciudades, pero están amenazados por la ganadería, los cultivos y la minería.*`,
          items: [
            sc(`${expositivo}\n\n¿Cuál es el mejor resumen?`, ['Los páramos producen agua gracias al frailejón y hoy están amenazados.', 'El frailejón es una planta.', 'Bogotá es una ciudad grande.'], 'Recoge las **ideas principales** de los tres párrafos.'),
            mc('¿Qué se debe eliminar al hacer un resumen? (marca todas)', ['Detalles repetidos', 'Ejemplos secundarios'], ['La idea principal', 'El tema'], 'Un resumen conserva lo esencial y **quita lo secundario**.'),
            ord('Ordena los pasos para resumir.', ['Leer todo el texto', 'Subrayar las ideas principales', 'Eliminar detalles', 'Escribir con tus palabras'], 'Ese es el proceso para resumir.'),
            tf('Un buen resumen copia todas las frases del texto original.', false, 'Se escribe **con tus palabras** y es más corto.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué parte de un texto expositivo presenta el tema?', ['La introducción', 'La conclusión', 'El título del autor'], 'La **introducción**.'),
        sc(`${expositivo}\n\n¿Qué porción de los páramos del mundo tiene Colombia?`, ['Cerca de la mitad', 'Una décima parte', 'Todos'], 'El texto dice **cerca de la mitad**.'),
        sc('¿Qué lenguaje usan los textos expositivos?', ['Objetivo, con datos', 'Rimado', 'Lleno de opiniones'], 'Usan lenguaje **objetivo**.'),
        tf('Un resumen debe conservar las ideas principales.', true, 'Las **ideas principales** son el corazón del resumen.'),
      ],
    },
    {
      key: 'mitos-del-mundo',
      title: 'Mitos del mundo',
      lessons: [
        {
          key: 'mitos-universales',
          title: 'Mitos griegos e indígenas',
          md: `## Explicar el mundo con relatos

Todas las culturas crearon **mitos** para explicar el origen del mundo y de la naturaleza:

- **Griego**: Prometeo robó el fuego a los dioses para dárselo a los humanos y fue castigado por Zeus.
- **Muisca**: Bochica enseñó a tejer y abrió el Salto del Tequendama para salvar a su pueblo de una inundación.
- **Wayuu**: Juyá (la lluvia) y Pulowi (la sequía) explican los ciclos del clima en La Guajira.

Los mitos tienen **dioses o héroes**, ocurren en un **tiempo antiguo** y transmiten **valores** de una cultura.`,
          items: [
            sc('¿Qué hizo Prometeo según el mito griego?', ['Robó el fuego para dárselo a los humanos.', 'Creó el mar.', 'Construyó Troya.'], 'Prometeo **robó el fuego** a los dioses.'),
            sc('Según el mito muisca, ¿qué hizo Bochica?', ['Abrió el Salto del Tequendama para salvar a su pueblo de una inundación.', 'Robó el fuego.', 'Creó los páramos.'], 'Bochica **abrió el Salto del Tequendama**.'),
            sc('¿Qué tienen en común los mitos de distintas culturas?', ['Explican el origen del mundo o de la naturaleza.', 'Todos ocurren en Grecia.', 'Son noticias recientes.'], 'Todos buscan **explicar orígenes** y transmitir valores.'),
            tf('Los mitos ocurren en un tiempo antiguo o "fuera del tiempo".', true, 'Los mitos se sitúan en un **tiempo remoto**, antes del mundo actual.'),
          ],
        },
        {
          key: 'figuras-literarias',
          title: 'Más figuras literarias',
          md: `## Recursos expresivos

- **Hipérbole** (exageración): *"Te lo dije un millón de veces."*
- **Anáfora** (repetición al inicio de versos): *"Verde que te quiero verde, / verde viento, verdes ramas."*
- **Onomatopeya** (imita sonidos): *"El tic-tac del reloj."*
- **Metáfora** y **comparación**, que ya conoces.

Estas figuras hacen el lenguaje más expresivo y ayudan a **crear imágenes** en la mente de quien lee.`,
          items: [
            ...deParejas((f) => `¿Qué figura hay en: "${f}"?`, [['Tengo tanta hambre que me comería un elefante', 'Hipérbole'], ['El guau guau del perro me despertó', 'Onomatopeya'], ['Tu sonrisa es un amanecer', 'Metáfora']], (f, t) => `"${f}" es una **${t.toLowerCase()}**.`),
            tf('La hipérbole es una exageración con fines expresivos.', true, 'Exagera para **enfatizar**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué tipo de texto es el relato de Bochica?', ['Mito', 'Noticia', 'Instructivo'], 'Explica un origen con un héroe sobrenatural: **mito**.'),
        sc('"Hace un calor que derrite las piedras" es una…', ['hipérbole', 'onomatopeya', 'comparación'], 'Es una **exageración**.'),
        sc('"¡Pum! cayó la puerta" contiene una…', ['onomatopeya', 'metáfora', 'hipérbole'], '"Pum" imita un sonido: **onomatopeya**.'),
        tf('Los mitos transmiten valores de una cultura.', true, 'Por eso siguen contándose.'),
      ],
    },
    {
      key: 'intencion-y-puntuacion',
      title: 'Intención comunicativa y puntuación',
      lessons: [
        {
          key: 'intencion-comunicativa',
          title: '¿Para qué se escribió?',
          md: `## Propósitos de los textos

| Intención | Ejemplos |
|---|---|
| **Informar** | noticia, enciclopedia |
| **Convencer** | publicidad, columna de opinión |
| **Entretener o expresar** | cuento, poema, chiste |
| **Instruir** | receta, manual, reglamento |

Para descubrir la intención pregúntate: ¿qué quiere el autor que yo **sepa, piense, sienta o haga**?`,
          items: [
            ...deParejas((t) => `¿Cuál es la intención principal de ${t}?`, [['un afiche que dice "¡Compra ya el nuevo jugo Frutix!"', 'Convencer'], ['un manual para armar una bicicleta', 'Instruir'], ['un artículo de enciclopedia sobre los volcanes', 'Informar']], (t, i) => `La intención de ${t} es **${i.toLowerCase()}**.`),
            sc(`${expositivo}\n\n¿Cuál es la intención principal del texto?`, ['Informar sobre los páramos', 'Vender frailejones', 'Contar una historia de miedo'], 'Explica qué son y por qué importan: **informar**.'),
          ],
        },
        {
          key: 'la-coma',
          title: 'Usos de la coma',
          md: `## La coma organiza

1. **Enumeraciones**: *Compré papa, yuca, plátano y arroz.* (Antes de "y" no va coma.)
2. **Vocativo** (cuando se llama a alguien): *Juan, ven aquí.* / *Ven aquí, Juan.*
3. **Explicaciones**: *Bogotá, la capital, está en los Andes.*
4. **Después de conectores** al inicio: *Sin embargo, no llovió.*

Una coma mal puesta puede cambiar el sentido: *"No, quiero ir"* ≠ *"No quiero ir"*.`,
          items: [
            sc('¿Cuál oración usa bien la coma?', ['María, cierra la puerta.', 'María cierra, la puerta.', 'María cierra la, puerta.'], 'Cuando se llama a alguien (vocativo), va **coma**: "María, cierra…".'),
            sc('¿Dónde falta coma? "Necesito lápiz borrador regla y cuaderno."', ['Entre lápiz, borrador y regla', 'Después de cuaderno', 'Antes de "y"'], 'En una **enumeración** se separan los elementos con coma: lápiz, borrador, regla y cuaderno.'),
            sc('¿Qué uso de la coma hay en "Medellín, la ciudad de la eterna primavera, es muy visitada"?', ['Explicación', 'Enumeración', 'Vocativo'], 'La frase entre comas **explica** qué es Medellín.'),
            tf('Antes de "y" en una enumeración simple se pone coma.', false, 'En una enumeración simple **no** va coma antes de "y".'),
          ],
        },
      ],
      quiz: [
        sc('¿Cuál es la intención de un reglamento de convivencia?', ['Instruir sobre normas', 'Entretener', 'Contar un mito'], 'Indica cómo actuar: **instruir**.'),
        sc('¿Qué uso de la coma hay en "Pedro, ayúdame"?', ['Vocativo', 'Enumeración', 'Explicación'], 'Se llama a Pedro: **vocativo**.'),
        sc('¿Qué texto tiene la intención de convencer?', ['Una publicidad', 'Una receta', 'Una enciclopedia'], 'La **publicidad** busca convencer.'),
        tf('Cambiar una coma de lugar puede cambiar el sentido de una oración.', true, '"No, quiero ir" y "No quiero ir" dicen cosas **opuestas**.'),
      ],
    },
  ],
  final: [
    sc('"Desde mi ventana vi cómo el ladrón saltaba la reja." ¿Qué narrador es?', ['Testigo', 'Omnisciente', 'Protagonista'], 'Cuenta lo que **vio**, sin ser el protagonista: testigo.'),
    sc(`${relato}\n\n¿Quién es el protagonista del relato?`, ['El narrador', 'El gallo', 'El río'], 'El narrador cuenta **su propia** experiencia.'),
    sc(`${expositivo}\n\n¿Qué amenaza a los páramos según el texto?`, ['La ganadería, los cultivos y la minería', 'El exceso de frailejones', 'La neblina'], 'El texto menciona **ganadería, cultivos y minería**.'),
    sc(`${expositivo}\n\n¿Por qué se llama a los páramos "fábricas de agua"?`, ['Porque retienen agua y de ellos nacen ríos.', 'Porque allí hay fábricas.', 'Porque llueve todos los días.'], 'Retienen humedad y **de ellos nacen ríos**.'),
    sc('¿Qué tienen en común Prometeo y Bochica?', ['Son personajes de mitos que ayudan a los humanos.', 'Son personajes de noticias.', 'Son autores de poemas.'], 'Ambos son figuras míticas que **benefician a los humanos**.'),
    sc('"Esperé siglos en la fila del banco" es una…', ['hipérbole', 'metáfora', 'onomatopeya'], 'Es una **exageración**.'),
    sc('¿Qué intención tiene una carta para pedir permiso al rector?', ['Solicitar algo', 'Entretener', 'Informar una noticia'], 'Busca **solicitar** (convencer de dar un permiso).'),
    sc('¿Cuál oración está bien puntuada?', ['Sin embargo, el partido continuó.', 'Sin embargo el, partido continuó.', 'Sin, embargo el partido continuó.'], 'Después de un conector inicial va **coma**.'),
    match('Une cada texto con su intención.', [['Receta', 'instruir'], ['Poema', 'expresar'], ['Noticia', 'informar']], 'Cada tipo de texto tiene un propósito principal.'),
    tf('En un texto expositivo predominan los datos y las explicaciones.', true, 'Así se reconoce un texto **expositivo**.'),
    ord('Ordena la estructura de un texto expositivo.', ['Introducción', 'Desarrollo', 'Conclusión'], 'Presenta, explica y cierra.'),
    mc('¿Cuáles son características de los mitos? (marca todas)', ['Tienen dioses o héroes', 'Explican orígenes'], ['Ocurren la semana pasada', 'Dan instrucciones de cocina'], 'Los mitos tienen seres sobrenaturales y **explican orígenes**.'),
  ],
}
