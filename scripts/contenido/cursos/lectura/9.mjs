import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const poema = `> **Nocturno** (fragmento adaptado, José Asunción Silva, 1892)
>
> Una noche,
> una noche toda llena de perfumes, de murmullos y de música de alas,
> una noche
> en que ardían en la sombra nupcial y húmeda las luciérnagas fantásticas,
> a mi lado, lentamente, contra mí ceñida toda,
> muda y pálida,
> […] caminabas.`

const resena = `> **Reseña: *El olvido que seremos*, de Héctor Abad Faciolince (2006)**
>
> En este libro, el autor reconstruye la vida de su padre, el médico Héctor Abad Gómez, asesinado en Medellín en 1987 por defender los derechos humanos. Lejos de ser solo una denuncia, el libro es sobre todo un retrato del amor entre un padre y un hijo. Su mayor acierto es el tono: Abad no grita, recuerda; no busca venganza, sino comprensión. Quizá algunos capítulos sobre la vida familiar se extienden demasiado, pero incluso ellos construyen la intimidad que hace tan dolorosa la pérdida. Un libro necesario para entender la violencia colombiana desde la ternura.`

const editorial = `> El Gobierno anunció que pavimentará la vía entre los dos municipios. La noticia es buena, pero llega tarde: durante diez años, los campesinos han perdido parte de sus cosechas por no poder sacarlas a tiempo. Celebrar el anuncio sin exigir un cronograma sería ingenuo; la experiencia enseña que muchas promesas se quedan en el papel.`

export default {
  tema: 'Literatura colombiana y argumentación',
  summary: 'Literatura colombiana (modernismo y novela del siglo XX), reseña crítica, tipos de argumentos, intertextualidad, textos periodísticos de opinión y escritura académica para 9.º.',
  description: 'Un curso para **9.º** que recorre obras clave de la **literatura colombiana**, escribe y evalúa **reseñas**, profundiza en la argumentación y en las relaciones entre textos (intertextualidad), y lee editoriales con mirada crítica.',
  c: 'LC-3',
  objectives: ['Reconocer obras y autores de la literatura colombiana.', 'Analizar la estructura y la valoración de una reseña.', 'Evaluar argumentos y su solidez.', 'Identificar relaciones intertextuales.', 'Leer críticamente textos de opinión periodística.'],
  glossary: [['modernismo', 'Movimiento literario de finales del siglo XIX que buscó la musicalidad y la belleza del lenguaje.'], ['reseña', 'Texto que describe y valora una obra.'], ['intertextualidad', 'Relación de un texto con otros textos que cita, imita o transforma.'], ['editorial', 'Texto de opinión que expresa la postura de un medio de comunicación.']],
  modules: [
    {
      key: 'literatura-colombiana',
      title: 'Literatura colombiana',
      lessons: [
        {
          key: 'modernismo',
          title: 'José Asunción Silva y el modernismo',
          md: `## La música de las palabras

El **modernismo** (finales del siglo XIX) buscó la **musicalidad**, los símbolos y la belleza del lenguaje. En Colombia, su gran poeta fue **José Asunción Silva**.

${poema}

Rasgos: repetición ("una noche… una noche"), versos de distinta longitud que crean ritmo, imágenes sensoriales (perfumes, murmullos, música de alas) y un tono melancólico.`,
          items: [
            sc(`${poema}\n\n¿Qué recurso se repite al inicio de los versos?`, ['La anáfora ("una noche")', 'La onomatopeya', 'La enumeración de números'], 'Repetir "una noche" al inicio de los versos es **anáfora**.'),
            mc(`${poema}\n\n¿Qué sentidos evoca el poema? (marca todos)`, ['El olfato (perfumes)', 'El oído (murmullos, música)'], ['El gusto (sabor dulce)'], 'Hay **perfumes**, **murmullos** y **música de alas**.'),
            sc(`${poema}\n\n¿Qué tono predomina?`, ['Melancólico e íntimo', 'Humorístico', 'Informativo'], 'La noche, la sombra y la palidez crean un tono **melancólico**.'),
            tf('El modernismo buscó la musicalidad y la belleza del lenguaje.', true, 'Es su rasgo central.'),
          ],
        },
        {
          key: 'novela-colombiana',
          title: 'Novela colombiana del siglo XX',
          md: `## Obras para conocer

| Obra | Autor | Tema |
|---|---|---|
| *María* (1867) | Jorge Isaacs | Amor romántico en el Valle del Cauca |
| *La vorágine* (1924) | José Eustasio Rivera | Explotación en la selva |
| *Cien años de soledad* (1967) | Gabriel García Márquez | Historia mítica de Macondo |
| *El olvido que seremos* (2006) | Héctor Abad Faciolince | Memoria y violencia |

La literatura colombiana dialoga con la **historia del país**: guerras, violencia, desplazamiento, pero también amor, humor y memoria.`,
          items: [
            match('Une cada obra con su autor.', [['María', 'Jorge Isaacs'], ['La vorágine', 'José Eustasio Rivera'], ['El olvido que seremos', 'Héctor Abad Faciolince']], 'Obras fundamentales de la literatura colombiana.'),
            sc('¿En qué región transcurre *María*, de Jorge Isaacs?', ['El Valle del Cauca', 'La Guajira', 'El Amazonas'], 'Transcurre en una hacienda del **Valle del Cauca**.'),
            sc('¿Qué movimiento literario se asocia con *María*?', ['Romanticismo', 'Realismo mágico', 'Vanguardia'], '*María* es la gran novela del **romanticismo** hispanoamericano.'),
            tf('La literatura colombiana del siglo XX refleja con frecuencia la historia del país.', true, 'Muchas obras dialogan con **la violencia y la memoria**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Quién es el principal poeta del modernismo colombiano?', ['José Asunción Silva', 'Jorge Isaacs', 'Gabriel García Márquez'], '**José Asunción Silva**, autor de *Nocturno*.'),
        sc('¿Qué recurso consiste en repetir palabras al inicio de versos?', ['Anáfora', 'Hipérbole', 'Onomatopeya'], 'Es la **anáfora**.'),
        sc('¿Qué novela narra la historia de Macondo?', ['Cien años de soledad', 'María', 'La vorágine'], '*Cien años de soledad*.'),
        tf('*La vorágine* se desarrolla en la selva.', true, 'Transcurre en la **selva amazónica**.'),
        sc('¿Qué tienen en común *La vorágine* y *El olvido que seremos*?', ['Abordan la violencia y la injusticia en Colombia.', 'Son poemas.', 'Ocurren en Macondo.'], 'Ambas denuncian **formas de violencia**.'),
      ],
    },
    {
      key: 'la-resena',
      title: 'La reseña crítica',
      lessons: [
        {
          key: 'partes-de-la-resena',
          title: 'Describir y valorar',
          md: `## Una reseña tiene dos movimientos

1. **Describir**: datos de la obra (autor, año), de qué trata.
2. **Valorar**: aciertos, debilidades y recomendación, **con razones**.

${resena}`,
          items: [
            sc(`${resena}\n\n¿Cuál es el mayor acierto del libro según la reseña?`, ['El tono: recuerda sin gritar.', 'La cantidad de páginas.', 'Las ilustraciones.'], 'La reseña dice: "Su mayor acierto es **el tono**".'),
            sc(`${resena}\n\n¿Qué debilidad señala?`, ['Algunos capítulos familiares se extienden demasiado.', 'El libro es muy corto.', 'Tiene errores de ortografía.'], 'Señala que **algunos capítulos se extienden demasiado**.'),
            sc(`${resena}\n\n¿Cuál es la valoración general?`, ['Positiva: es un libro necesario.', 'Negativa: no vale la pena.', 'Neutral: no opina.'], 'Lo llama "**un libro necesario**".'),
            tf(`${resena}\n\nLa reseña solo describe el libro sin opinar.`, false, 'También **valora**: aciertos, debilidades y recomendación.'),
          ],
        },
        {
          key: 'lenguaje-valorativo',
          title: 'El lenguaje de la valoración',
          md: `## Palabras que juzgan

En una reseña aparecen expresiones **valorativas**: *acierto, logrado, necesario, débil, previsible, conmovedor*.

Una valoración sólida:
- Se **apoya en ejemplos** de la obra.
- **Reconoce matices** (aciertos y debilidades).
- Distingue el **gusto personal** de la **calidad** de la obra.

Compara: "No me gustó" (gusto) vs. "El final es previsible porque desde el capítulo dos se anticipa" (valoración argumentada).`,
          items: [
            sc('¿Cuál es una valoración argumentada?', ['El final es previsible porque desde el inicio se anticipa la traición.', 'No me gustó.', 'Es el peor libro del mundo.'], 'Da una **razón** apoyada en la obra.'),
            mc(`${resena}\n\n¿Cuáles expresiones son valorativas? (marca todas)`, ['"mayor acierto"', '"un libro necesario"'], ['"asesinado en Medellín en 1987"', '"publicado en 2006"'], 'Las otras son **datos**, no valoraciones.'),
            sc(`${resena}\n\n¿Qué conector introduce la crítica al libro?`, ['"pero"', '"además"', '"por eso"'], '"Quizá algunos capítulos se extienden… **pero** incluso ellos…".'),
            tf('Una buena reseña reconoce aciertos y debilidades.', true, 'Así ofrece una **valoración equilibrada**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué dos acciones combina una reseña?', ['Describir y valorar', 'Narrar y rimar', 'Instruir y vender'], '**Describir y valorar**.'),
        sc(`${resena}\n\n¿Quién era Héctor Abad Gómez?`, ['Un médico defensor de los derechos humanos', 'Un novelista romántico', 'Un periodista deportivo'], 'Era **médico y defensor de derechos humanos**.'),
        sc('¿Cuál es una expresión valorativa?', ['conmovedor', 'publicado en 2006', '300 páginas'], '**Conmovedor** expresa un juicio.'),
        tf('Decir "no me gustó" es suficiente para una reseña crítica.', false, 'Hay que **argumentar** la valoración.'),
        sc(`${resena}\n\n¿Qué propone la reseña sobre el libro?`, ['Que es necesario para entender la violencia desde la ternura.', 'Que es un manual de medicina.', 'Que no tiene relación con Colombia.'], 'Así cierra la reseña.'),
      ],
    },
    {
      key: 'argumentacion',
      title: 'Argumentación avanzada',
      lessons: [
        {
          key: 'conclusion-implicita',
          title: 'Premisas y conclusiones',
          md: `## La estructura de un argumento

**Premisas** (razones) → **conclusión**.

- Premisa 1: Todos los mamíferos tienen pulmones.
- Premisa 2: La ballena es un mamífero.
- Conclusión: **La ballena tiene pulmones.**

A veces una premisa está **implícita**: *"No traigas a Bruno al parque: muerde."* (Premisa oculta: *no se debe llevar perros que muerden a lugares públicos*.)

Identificar premisas ocultas ayuda a **evaluar** si un argumento es razonable.`,
          items: [
            sc('"Debes llevar paraguas: el cielo está muy nublado." ¿Cuál es la premisa implícita?', ['Cuando el cielo está muy nublado, es probable que llueva.', 'Los paraguas son caros.', 'Siempre llueve en la tarde.'], 'La conclusión se apoya en esa **premisa oculta**.'),
            sc('Premisas: "Todos los estudiantes de 9.º presentan la prueba" y "Laura es estudiante de 9.º". ¿Qué se concluye?', ['Laura presenta la prueba.', 'Laura aprobará.', 'Todos aprobarán.'], 'Se sigue necesariamente: **Laura presenta la prueba**.'),
            sc('En "Ese restaurante es bueno, porque siempre está lleno", ¿cuál es la conclusión?', ['Ese restaurante es bueno.', 'Siempre está lleno.', 'Los restaurantes llenos son baratos.'], 'La **conclusión** es lo que se quiere demostrar.'),
            tf('Una premisa implícita es una razón que no se dice, pero que el argumento necesita.', true, 'Por eso hay que **reconstruirla** para evaluar el argumento.'),
          ],
        },
        {
          key: 'refutar',
          title: 'Refutar con respeto',
          md: `## Responder a una idea, no a la persona

Para **refutar**:

1. Resume con justicia la idea contraria.
2. Muestra su debilidad: datos falsos, razones insuficientes, conclusión que no se sigue.
3. Ofrece una alternativa mejor argumentada.

Conectores útiles: *si bien…, no obstante…; aunque…, lo cierto es que…; contrario a lo que se cree…*

> Refutar no es atacar: es **dialogar** con argumentos.`,
          items: [
            sc('¿Qué conector sirve para conceder y luego refutar?', ['Si bien…, no obstante…', 'Por ejemplo', 'En primer lugar'], '**Si bien** concede y **no obstante** refuta.'),
            sc('¿Cuál es una refutación adecuada a "Los videojuegos solo hacen perder el tiempo"?', ['Si bien su abuso es dañino, algunos estudios muestran que ciertos juegos mejoran la atención y la resolución de problemas.', 'Quien dice eso es un anticuado.', 'Todos juegan, así que está bien.'], 'Concede, aporta **evidencia** y no ataca a la persona.'),
            ord('Ordena los pasos para refutar.', ['Resumir la idea contraria', 'Mostrar su debilidad', 'Proponer una alternativa'], 'Así se refuta con argumentos.'),
            tf('Refutar es lo mismo que insultar al que piensa distinto.', false, 'Refutar es **responder a la idea** con argumentos.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se llaman las razones de un argumento?', ['Premisas', 'Conclusiones', 'Acotaciones'], 'Son las **premisas**.'),
        sc('"Hay que cerrar las ventanas: viene un aguacero." ¿Cuál es la conclusión?', ['Hay que cerrar las ventanas.', 'Viene un aguacero.', 'Las ventanas están abiertas.'], 'Es lo que se propone hacer.'),
        sc('¿Qué expresión introduce una concesión?', ['Aunque', 'Por lo tanto', 'Finalmente'], '**Aunque** concede algo a la posición contraria.'),
        tf('Una buena refutación resume con justicia la idea contraria.', true, 'Sin eso, se refuta una **caricatura**.'),
        sc('Atacar a quien opina en lugar de su idea es…', ['una falacia ad hominem', 'una buena refutación', 'una premisa implícita'], 'Es la falacia **ad hominem**.'),
      ],
    },
    {
      key: 'intertextualidad',
      title: 'Intertextualidad',
      lessons: [
        {
          key: 'textos-que-dialogan',
          title: 'Textos que dialogan',
          md: `## Ningún texto está solo

La **intertextualidad** es la relación de un texto con otros. Formas:

- **Cita**: reproduce palabras de otro texto ("Como dijo Silva…").
- **Alusión**: menciona otro texto sin citarlo ("un amor de Romeo y Julieta").
- **Parodia**: imita otro texto con humor o crítica.
- **Reescritura**: cuenta de nuevo una historia conocida con cambios.

Para reconocerla hay que tener **lecturas previas**: entre más se lee, más se entiende.`,
          items: deParejas((e) => `¿Qué relación intertextual hay en: ${e}?`, [
            ['un poema que copia entre comillas un verso de José Asunción Silva', 'Cita'],
            ['un meme que imita la portada de *Cien años de soledad* para burlarse de los trancones', 'Parodia'],
            ['una novela que cuenta *Caperucita Roja* desde el punto de vista del lobo', 'Reescritura'],
            ['una canción que habla de "un amor como el de Romeo y Julieta"', 'Alusión'],
          ], (e, t) => `Es una **${t.toLowerCase()}**.`),
        },
        {
          key: 'leer-con-otros-textos',
          title: 'Leer con otros textos',
          md: `## Comparar textos

Comparar dos textos sobre un mismo tema permite ver:

- **Coincidencias**: ¿qué ideas comparten?
- **Diferencias**: ¿qué cambia (género, propósito, postura, época)?
- **Diálogo**: ¿uno responde o critica al otro?

Ejemplo: *La vorágine* (novela) y un informe actual sobre deforestación hablan de la selva. La novela **denuncia con emoción**; el informe **presenta datos**. Juntos amplían la comprensión del tema.`,
          items: [
            sc('Una novela y un informe científico tratan la deforestación. ¿Cuál es una diferencia probable?', ['La novela conmueve con una historia; el informe presenta datos.', 'Ambos usan rima.', 'Ninguno habla de la selva.'], 'Cambian el **género** y el **propósito**.'),
            sc('¿Qué se necesita para reconocer una alusión?', ['Haber leído o conocer el texto al que alude.', 'Saber matemáticas.', 'Tener el libro en la mano.'], 'Las **lecturas previas** permiten reconocer alusiones.'),
            sc('Al comparar dos textos, ¿qué se busca?', ['Coincidencias, diferencias y diálogos entre ellos.', 'Cuál tiene más páginas.', 'Cuál tiene la letra más grande.'], 'Esa es la **lectura comparada**.'),
            tf('La parodia siempre busca honrar seriamente al texto original.', false, 'La parodia imita con **humor o crítica**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué es la intertextualidad?', ['La relación de un texto con otros textos.', 'La cantidad de capítulos de un libro.', 'La biografía del autor.'], 'Es el **diálogo entre textos**.'),
        sc('Imitar un texto famoso con humor para criticar algo es una…', ['parodia', 'cita', 'reseña'], 'Es una **parodia**.'),
        tf('Una cita reproduce textualmente palabras de otro texto.', true, 'Por eso va **entre comillas**.'),
        sc('Contar una historia conocida desde otra perspectiva es una…', ['reescritura', 'alusión', 'noticia'], 'Es una **reescritura**.'),
        sc('¿Qué amplía la capacidad de reconocer relaciones entre textos?', ['Leer mucho y variado', 'Leer solo un género', 'No leer'], 'Entre más lecturas previas, **más relaciones** se reconocen.'),
      ],
    },
    {
      key: 'opinion-periodistica',
      title: 'Opinión periodística',
      lessons: [
        {
          key: 'editorial-y-columna',
          title: 'Editorial y columna',
          md: `## Las voces de opinión de un periódico

- **Editorial**: expresa la **postura del medio**; normalmente sin firma.
- **Columna de opinión**: expresa la postura de un **autor**, con su firma.
- **Caricatura**: opina con humor gráfico.

${editorial}

Estrategia de lectura: identifica el **hecho** que comenta, la **postura** y los **argumentos**.`,
          items: [
            sc(`${editorial}\n\n¿Qué hecho comenta el texto?`, ['El anuncio de pavimentar una vía.', 'La cosecha récord de los campesinos.', 'La construcción de un aeropuerto.'], 'Comenta el anuncio de **pavimentar la vía**.'),
            sc(`${editorial}\n\n¿Cuál es la postura del texto?`, ['La noticia es buena pero tardía; hay que exigir un cronograma.', 'La obra es innecesaria.', 'El Gobierno siempre cumple.'], 'Celebra con reservas y **exige un cronograma**.'),
            sc(`${editorial}\n\n¿Qué argumento usa?`, ['La experiencia muestra que muchas promesas no se cumplen.', 'La vía es muy bonita.', 'Los campesinos no necesitan la vía.'], 'Apela a la **experiencia previa**.'),
            tf('El editorial expresa la postura del medio de comunicación.', true, 'Por eso suele ir **sin firma**.'),
          ],
        },
        {
          key: 'leer-la-ironia',
          title: 'Ironía y tono',
          md: `## Decir lo contrario de lo que se dice

La **ironía** dice algo para dar a entender lo contrario: *"¡Qué puntualidad!"* (a alguien que llega una hora tarde).

En columnas y caricaturas, la ironía sirve para **criticar**. Para detectarla:

1. Compara lo que se dice con el **contexto**.
2. Busca **exageraciones** o elogios fuera de lugar.
3. Pregúntate qué **crítica** se esconde.

El **tono** (serio, irónico, indignado, esperanzador) también comunica una postura.`,
          items: [
            sc('Una columna dice: "¡Felicitaciones a la alcaldía por el hermoso hueco que lleva un año en la avenida!" ¿Qué recurso usa?', ['Ironía', 'Dato estadístico', 'Cita de autoridad'], 'Felicita para **criticar**: ironía.'),
            sc(`${editorial}\n\n¿Qué tono predomina en el texto?`, ['Crítico y prudente', 'Humorístico', 'Romántico'], 'Celebra con cautela y **exige**: tono crítico.'),
            sc('¿Qué ayuda a detectar la ironía?', ['Comparar lo que se dice con el contexto.', 'Contar las palabras.', 'Buscar rimas.'], 'La ironía se revela al contrastar con **la situación real**.'),
            tf('La caricatura es una forma de opinión.', true, 'Opina mediante el **humor gráfico**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué texto expresa la postura de un periódico, generalmente sin firma?', ['El editorial', 'La columna', 'La noticia'], 'El **editorial**.'),
        sc('"¡Qué buen servicio! Solo esperé tres horas." Esta frase es…', ['irónica', 'informativa', 'instructiva'], 'Elogia para criticar: **ironía**.'),
        sc('¿Qué diferencia a la columna del editorial?', ['La columna lleva la firma de un autor.', 'La columna no da opinión.', 'El editorial es una caricatura.'], 'La columna expresa la opinión **de su autor**.'),
        tf('El tono de un texto también comunica la postura del autor.', true, 'El tono es parte del **mensaje**.'),
        sc(`${editorial}\n\n¿Qué sería "ingenuo" según el texto?`, ['Celebrar el anuncio sin exigir un cronograma.', 'Pavimentar la vía.', 'Cultivar.'], 'Lo dice explícitamente.'),
      ],
    },
  ],
  final: [
    sc('¿Qué movimiento literario buscó la musicalidad del lenguaje a finales del siglo XIX?', ['Modernismo', 'Realismo mágico', 'Romanticismo'], 'El **modernismo**.'),
    sc(`${poema}\n\n¿Qué imagen sensorial aparece en el poema?`, ['Luciérnagas en la sombra', 'Un tren en movimiento', 'Un mercado lleno de gente'], 'Habla de **luciérnagas fantásticas** en la sombra.'),
    sc('¿Qué obra es representativa del romanticismo colombiano?', ['María', 'Cien años de soledad', 'El olvido que seremos'], '*María*, de Jorge Isaacs.'),
    sc(`${resena}\n\n¿Qué tipo de texto es?`, ['Una reseña crítica', 'Una noticia', 'Un poema'], 'Describe y valora un libro: **reseña**.'),
    sc('¿Qué distingue a una valoración argumentada?', ['Se apoya en ejemplos de la obra.', 'Usa muchos adjetivos.', 'Es muy corta.'], 'Debe apoyarse en **evidencia**.'),
    sc('"Hay que estudiar para el examen: es mañana." ¿Cuál es la premisa implícita?', ['Antes de un examen conviene estudiar.', 'Los exámenes son fáciles.', 'Mañana es festivo.'], 'Esa idea **no dicha** sostiene la conclusión.'),
    sc('¿Qué expresión sirve para refutar?', ['No obstante', 'Por ejemplo', 'Había una vez'], '**No obstante** introduce una objeción.'),
    sc('Una película que retoma *La Odisea* en un barrio de Bogotá es un ejemplo de…', ['reescritura', 'editorial', 'reseña'], 'Cuenta de nuevo una historia conocida: **reescritura**.'),
    sc('Mencionar "un viaje digno de Ulises" sin citar la obra es una…', ['alusión', 'cita textual', 'parodia'], 'Menciona sin citar: **alusión**.'),
    sc(`${editorial}\n\n¿Por qué dice que la noticia "llega tarde"?`, ['Porque los campesinos llevan diez años perdiendo cosechas.', 'Porque se publicó de noche.', 'Porque la vía ya existe.'], 'Lo explica con los **diez años de pérdidas**.'),
    sc('"¡Gran idea cerrar la biblioteca justo en época de exámenes!" usa…', ['ironía', 'onomatopeya', 'anáfora'], 'Elogia algo para **criticarlo**.'),
    mc('¿Cuáles son textos de opinión? (marca todos)', ['Editorial', 'Columna', 'Caricatura'], ['Noticia breve'], 'La noticia **informa**; los otros **opinan**.'),
    tf('La intertextualidad requiere lecturas previas para ser reconocida.', true, 'Por eso leer mucho **enriquece** la comprensión.'),
    match('Une cada término con su definición.', [['Premisa', 'razón que apoya una conclusión'], ['Ironía', 'decir lo contrario de lo que se piensa'], ['Reseña', 'texto que describe y valora una obra']], 'Conceptos clave del curso.'),
  ],
}
