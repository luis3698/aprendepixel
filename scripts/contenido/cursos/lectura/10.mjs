import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const antigona = `> **Antígona** (Sófocles, siglo V a. C., resumen)
>
> Tras la guerra civil de Tebas, el rey Creonte prohíbe enterrar a Polinices, a quien considera traidor. Su hermana, Antígona, desobedece: afirma que las leyes no escritas de los dioses —que ordenan honrar a los muertos— están por encima de las órdenes del rey. Creonte la condena. Cuando por fin cambia de opinión, ya es tarde: Antígona, su hijo Hemón y su esposa han muerto.`

const quijote = `> En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor. […] Él se enfrascó tanto en su lectura [de libros de caballerías], que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el cerebro, de manera que vino a perder el juicio.
>
> *Miguel de Cervantes, Don Quijote de la Mancha (1605)*`

const filo = `> Platón imaginó a unos prisioneros encadenados desde niños en el fondo de una caverna. Solo ven sombras proyectadas en la pared por objetos que pasan frente a un fuego, y creen que esas sombras son la realidad. Si uno de ellos fuera liberado y saliera al exterior, la luz del sol lo cegaría al principio; luego comprendería que había vivido entre apariencias. Al volver para contarlo, los demás se burlarían de él e incluso querrían matarlo.`

const cientifico = `> **¿Por qué los adolescentes se duermen tarde?**
>
> Durante la adolescencia, el cerebro libera la melatonina —hormona que induce el sueño— unas dos horas más tarde que en la infancia. Por eso, muchos jóvenes no sienten sueño antes de las 11 de la noche. Sin embargo, la mayoría de los colegios empiezan clases antes de las 7 de la mañana. Diversos estudios han encontrado que retrasar la hora de entrada mejora la atención y el rendimiento académico. Aun así, los investigadores advierten que el uso de pantallas por la noche también retrasa el sueño, por lo que no todo se explica por la biología.`

export default {
  tema: 'Clásicos, filosofía y discurso',
  summary: 'Tragedia griega, el Quijote, textos filosóficos, divulgación científica, análisis del discurso y las tres competencias de lectura crítica para 10.º.',
  description: 'Un curso para **10.º** que lee **clásicos universales** (Sófocles, Cervantes), se adentra en **textos filosóficos** y de divulgación científica, analiza cómo los discursos construyen sentido y practica las tres competencias que evalúa la prueba de Lectura Crítica.',
  c: 'LC-2',
  objectives: ['Analizar el conflicto trágico en obras clásicas.', 'Interpretar el Quijote y su crítica a los libros de caballerías.', 'Comprender textos filosóficos y sus problemas.', 'Evaluar textos de divulgación científica.', 'Aplicar las competencias de lectura crítica: contenidos locales, sentido global y reflexión.'],
  glossary: [['tragedia', 'Obra dramática con un conflicto grave que termina en desgracia.'], ['alegoría', 'Relato que representa ideas abstractas por medio de imágenes o personajes.'], ['divulgación científica', 'Texto que explica conocimientos científicos para el público general.'], ['enunciador', 'Quien produce un discurso, con una intención y una perspectiva.']],
  modules: [
    {
      key: 'clasicos-universales',
      title: 'Clásicos universales',
      lessons: [
        {
          key: 'tragedia-griega',
          title: 'La tragedia griega',
          md: `## Conflictos sin salida fácil

La **tragedia** presenta un conflicto entre **valores** igual de importantes, que lleva a la desgracia.

${antigona}

El conflicto: **ley del Estado** (Creonte) frente a **ley moral o divina** (Antígona). La pregunta sigue vigente: ¿se debe obedecer una ley que se considera injusta?`,
          items: [
            sc(`${antigona}\n\n¿Cuál es el conflicto central de la obra?`, ['La ley del rey frente a las leyes no escritas de los dioses.', 'Una pelea por dinero.', 'Un amor no correspondido.'], 'Antígona opone las **leyes divinas** a la orden del rey.'),
            sc(`${antigona}\n\n¿Por qué desobedece Antígona?`, ['Cree que honrar a los muertos está por encima de la orden del rey.', 'Quiere ser reina.', 'Odia a su hermano.'], 'Lo dice el texto: las **leyes no escritas** están por encima.'),
            sc(`${antigona}\n\n¿Qué enseña el final de Creonte?`, ['Que la obstinación puede traer consecuencias irreparables.', 'Que los reyes siempre tienen razón.', 'Que la guerra termina bien.'], 'Cambia de opinión **cuando ya es tarde**.'),
            tf('La tragedia griega pertenece al género dramático.', true, 'Se escribía para ser **representada**.'),
            sc('¿Qué debate actual se relaciona con *Antígona*?', ['La desobediencia civil ante leyes consideradas injustas.', 'El precio de la gasolina.', 'Los resultados deportivos.'], 'La obra plantea la **desobediencia civil**.'),
          ],
        },
        {
          key: 'el-quijote',
          title: 'Don Quijote de la Mancha',
          md: `## La primera novela moderna

${quijote}

Cervantes escribió el *Quijote* como **parodia** de los libros de caballerías. Alonso Quijano lee tanto que se cree caballero andante y confunde molinos con gigantes.

Temas: la **realidad y la ficción**, la locura y la cordura, el idealismo (Quijote) y el sentido práctico (Sancho Panza).`,
          items: [
            sc(`${quijote}\n\n¿Qué le pasó al hidalgo por leer tanto?`, ['Perdió el juicio.', 'Se volvió rico.', 'Se hizo profesor.'], '"Se le secó el cerebro… **vino a perder el juicio**".'),
            sc('¿Qué tipo de libros parodia Cervantes en el *Quijote*?', ['Libros de caballerías', 'Libros de cocina', 'Libros de ciencia'], 'Parodia los **libros de caballerías**.'),
            sc(`${quijote}\n\n"De cuyo nombre no quiero acordarme" muestra que el narrador…`, ['decide no dar el nombre del lugar.', 'olvidó el nombre por accidente.', 'no sabe escribir.'], 'Es una **decisión** del narrador ("no quiero").'),
            match('Une cada personaje con lo que representa.', [['Don Quijote', 'el idealismo'], ['Sancho Panza', 'el sentido práctico']], 'Ambos se complementan.'),
            tf('El *Quijote* es considerado la primera novela moderna.', true, 'Es una de las obras más influyentes de la literatura universal.'),
          ],
        },
      ],
      quiz: [
        sc('¿Quién escribió *Antígona*?', ['Sófocles', 'Cervantes', 'Platón'], '**Sófocles**, trágico griego.'),
        sc('¿Qué caracteriza a la tragedia?', ['Un conflicto grave que termina en desgracia.', 'Un final siempre feliz.', 'Ser un texto instructivo.'], 'Así se define la **tragedia**.'),
        sc('¿Qué confundía Don Quijote con gigantes?', ['Molinos de viento', 'Árboles', 'Barcos'], 'Los **molinos de viento**.'),
        tf('Una parodia imita un tipo de texto para burlarse o criticarlo.', true, 'El *Quijote* **parodia** las novelas de caballerías.'),
      ],
    },
    {
      key: 'textos-filosoficos',
      title: 'Textos filosóficos',
      lessons: [
        {
          key: 'alegoria-de-la-caverna',
          title: 'La alegoría de la caverna',
          md: `## Leer un problema, no solo una historia

${filo}

Es una **alegoría**: cada elemento representa una idea.
- **Caverna y sombras**: el mundo de las apariencias y las opiniones.
- **Salida al sol**: el conocimiento verdadero.
- **Burla de los prisioneros**: la resistencia a cambiar de creencias.

Pregunta filosófica: **¿cómo sabemos que lo que creemos es real?**`,
          items: [
            sc(`${filo}\n\n¿Qué representan las sombras?`, ['Las apariencias que se confunden con la realidad.', 'Los animales de la caverna.', 'La noche.'], 'Las sombras son **apariencias** tomadas por realidad.'),
            sc(`${filo}\n\n¿Qué representa la salida al exterior?`, ['El camino hacia el conocimiento.', 'Un viaje turístico.', 'El fin de la vida.'], 'Salir a la luz es **conocer la verdad**.'),
            sc(`${filo}\n\n¿Por qué los prisioneros se burlarían del liberado?`, ['Porque se resisten a aceptar algo distinto de lo que siempre creyeron.', 'Porque él mintió.', 'Porque estaba ciego para siempre.'], 'Representa la **resistencia a cambiar de creencias**.'),
            tf('Una alegoría representa ideas abstractas por medio de imágenes concretas.', true, 'Así funciona la **alegoría**.'),
            sc(`${filo}\n\n¿Qué problema filosófico plantea el texto?`, ['La diferencia entre apariencia y realidad.', 'Cómo construir cavernas.', 'Cómo hacer fuego.'], 'El problema del **conocimiento**.'),
          ],
        },
        {
          key: 'leer-filosofia',
          title: 'Cómo leer filosofía',
          md: `## Estrategia en cuatro pasos

1. **Problema**: ¿qué pregunta intenta responder el texto?
2. **Tesis**: ¿cuál es la respuesta del autor?
3. **Argumentos**: ¿cómo la defiende? (ejemplos, analogías, deducciones)
4. **Diálogo**: ¿con qué otras posturas discute? ¿estás de acuerdo?

Problemas clásicos: ¿qué es la justicia? (ética y política), ¿qué podemos conocer? (epistemología), ¿qué es lo bello? (estética).`,
          items: [
            ...deParejas((p) => `¿A qué rama de la filosofía pertenece la pregunta "${p}"?`, [['¿Qué acciones son justas?', 'Ética'], ['¿Podemos conocer la realidad tal como es?', 'Epistemología'], ['¿Qué hace que una obra sea bella?', 'Estética']], (p, r) => `"${p}" es una pregunta de **${r.toLowerCase()}**.`),
            ord('Ordena los pasos para leer un texto filosófico.', ['Identificar el problema', 'Identificar la tesis', 'Analizar los argumentos', 'Dialogar con otras posturas'], 'Esa es una estrategia útil.'),
            tf('Leer filosofía implica identificar la pregunta que el autor intenta responder.', true, 'Todo texto filosófico parte de un **problema**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Quién propuso la alegoría de la caverna?', ['Platón', 'Sófocles', 'Cervantes'], '**Platón**, en *La República*.'),
        sc('¿Qué rama estudia el conocimiento?', ['Epistemología', 'Estética', 'Ética'], 'La **epistemología**.'),
        sc('¿Qué es lo primero que hay que identificar en un texto filosófico?', ['El problema que plantea', 'La cantidad de párrafos', 'La editorial'], 'El **problema**.'),
        tf('En la alegoría, el prisionero liberado al principio queda cegado por la luz.', true, 'Así representa Platón la **dificultad** de conocer.'),
      ],
    },
    {
      key: 'divulgacion-cientifica',
      title: 'Divulgación científica',
      lessons: [
        {
          key: 'leer-ciencia',
          title: 'Explicar la ciencia',
          md: `## Ciencia para todos

Los textos de **divulgación** explican hallazgos científicos con lenguaje accesible. Para leerlos críticamente:

- Distingue **hechos** comprobados de **hipótesis**.
- Fíjate en las **fuentes** y en expresiones de cautela (*sugiere, podría, se ha encontrado*).
- Identifica **causas** y **efectos**.

${cientifico}`,
          items: [
            sc(`${cientifico}\n\n¿Qué explica el texto sobre la melatonina en la adolescencia?`, ['Se libera unas dos horas más tarde que en la infancia.', 'Desaparece por completo.', 'Se libera solo en la mañana.'], 'Se libera **unas dos horas más tarde**.'),
            sc(`${cientifico}\n\n¿Qué efecto tendría retrasar la hora de entrada al colegio, según los estudios?`, ['Mejorar la atención y el rendimiento.', 'Empeorar las notas.', 'Eliminar las pantallas.'], 'Los estudios encontraron que **mejora la atención y el rendimiento**.'),
            sc(`${cientifico}\n\n¿Qué matiz introducen los investigadores al final?`, ['Las pantallas también retrasan el sueño; no todo es biología.', 'La melatonina no existe.', 'Los adolescentes duermen demasiado.'], 'Advierten que **no todo se explica por la biología**.'),
            sc(`${cientifico}\n\n¿Qué función cumple "Sin embargo" en el texto?`, ['Contrasta el ritmo biológico con el horario escolar.', 'Da un ejemplo.', 'Concluye el texto.'], 'Opone la necesidad de sueño al **horario de entrada**.'),
            tf(`${cientifico}\n\nEl texto afirma que la única causa del sueño tardío es la melatonina.`, false, 'También menciona **las pantallas**.'),
          ],
        },
        {
          key: 'causalidad-y-evidencia',
          title: 'Causa, correlación y evidencia',
          md: `## ¿Una cosa causa la otra?

Que dos fenómenos ocurran **juntos** (correlación) no prueba que uno **cause** al otro.

Ejemplo: en verano aumentan las ventas de helado y los ahogamientos. ¿El helado causa ahogamientos? No: ambos aumentan por el **calor** (una tercera variable).

Expresiones de cautela en ciencia: *se asocia con, podría, los datos sugieren*. Expresiones exageradas: *prueba definitiva, cura milagrosa, siempre, nunca*.`,
          items: [
            sc('Un estudio encuentra que los estudiantes que desayunan sacan mejores notas. ¿Qué se puede afirmar con cuidado?', ['Desayunar se asocia con mejores notas, pero puede haber otros factores.', 'Desayunar garantiza buenas notas.', 'Las notas causan el desayuno.'], 'Es una **correlación**; puede haber otras variables.'),
            sc('¿Cuál expresión es propia de un texto científico cauteloso?', ['"Los datos sugieren"', '"Prueba definitiva"', '"Cura milagrosa"'], '**"Los datos sugieren"** muestra prudencia.'),
            sc('Helados y ahogamientos aumentan en verano. ¿Qué explica ambos?', ['El calor', 'El helado', 'Los salvavidas'], 'Una **tercera variable**: el calor.'),
            tf('Correlación y causalidad significan lo mismo.', false, 'Que ocurran juntos **no prueba** que uno cause al otro.'),
            mc('¿Qué expresiones deberían generar desconfianza en un texto que habla de ciencia? (marca todas)', ['"Cura milagrosa"', '"Funciona siempre, para todos"'], ['"Los resultados sugieren"', '"Se necesitan más estudios"'], 'Las exageraciones son **señal de alerta**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué busca un texto de divulgación científica?', ['Explicar conocimientos científicos al público general.', 'Vender productos.', 'Narrar una leyenda.'], 'Busca **divulgar** la ciencia.'),
        sc(`${cientifico}\n\n¿A qué hora empiezan muchos colegios, según el texto?`, ['Antes de las 7 de la mañana', 'A las 10 de la mañana', 'Al mediodía'], '**Antes de las 7**.'),
        tf('Una tercera variable puede explicar por qué dos fenómenos ocurren juntos.', true, 'Es un error común confundirlo con causalidad.'),
        sc('¿Qué distingue un hecho de una hipótesis?', ['El hecho está comprobado; la hipótesis es una explicación por probar.', 'No hay diferencia.', 'La hipótesis siempre es falsa.'], 'Así se distinguen.'),
      ],
    },
    {
      key: 'analisis-del-discurso',
      title: 'Análisis del discurso',
      lessons: [
        {
          key: 'enunciador-y-proposito',
          title: 'Quién habla y para qué',
          md: `## La situación comunicativa

Todo discurso tiene:

- **Enunciador**: quién habla (y desde qué rol: médico, político, empresa…).
- **Destinatario**: a quién se dirige.
- **Propósito**: qué busca (informar, persuadir, justificar, criticar).
- **Contexto**: cuándo, dónde y en qué circunstancias.

Un mismo dato puede presentarse de forma distinta según el propósito: "El 30 % reprobó" vs. "El 70 % aprobó".`,
          items: [
            sc('"El 70 % de los usuarios está satisfecho" y "Uno de cada tres usuarios no está satisfecho" presentan datos similares. ¿Qué cambia?', ['El énfasis según el propósito del enunciador.', 'La cantidad de usuarios.', 'La fecha.'], 'Se elige qué **destacar** según el propósito.'),
            sc('Un comunicado de una empresa minera sobre su impacto ambiental debe leerse considerando…', ['los intereses del enunciador.', 'solo su ortografía.', 'el color del logo.'], 'El **enunciador** tiene intereses que influyen en el mensaje.'),
            match('Une cada elemento con su definición.', [['Enunciador', 'quien produce el discurso'], ['Destinatario', 'a quien se dirige'], ['Propósito', 'lo que busca el discurso']], 'Elementos de la situación comunicativa.'),
            sc('Un discurso de campaña política tiene como propósito principal…', ['persuadir a los votantes.', 'narrar un cuento.', 'dar instrucciones técnicas.'], 'Busca **persuadir**.'),
            tf('El contexto en que se produce un discurso afecta su sentido.', true, 'El mismo enunciado puede significar cosas distintas en **contextos distintos**.'),
          ],
        },
        {
          key: 'estrategias-discursivas',
          title: 'Estrategias del discurso',
          md: `## Cómo se construye la persuasión

- **Ethos**: credibilidad del que habla ("Como médico con 20 años de experiencia…").
- **Pathos**: emociones del público ("Piensen en sus hijos…").
- **Logos**: razones y datos ("El 60 % de los casos…").
- **Eufemismos**: suavizar algo negativo ("reajuste de personal" por "despidos").
- **Generalizaciones**: "todos saben que…".

Reconocerlas permite **evaluar** el discurso, no solo dejarse llevar.`,
          items: deParejas((e) => `¿Qué estrategia usa: "${e}"?`, [
            ['Como ingeniera que ha diseñado puentes por 25 años, les aseguro que esta obra es segura', 'Ethos'],
            ['Imaginen el dolor de una madre que pierde su hogar', 'Pathos'],
            ['El 45 % de las vías del departamento no está pavimentado', 'Logos'],
            ['La empresa realizó un "ajuste de su planta laboral"', 'Eufemismo'],
            ['Todo el mundo sabe que esta reforma es mala', 'Generalización'],
          ], (e, t) => `Es una estrategia de **${t.toLowerCase()}**.`),
        },
      ],
      quiz: [
        sc('Apelar a la credibilidad de quien habla es…', ['ethos', 'pathos', 'logos'], 'Es el **ethos**.'),
        sc('"Daños colaterales" en vez de "víctimas civiles" es un…', ['eufemismo', 'dato', 'argumento de autoridad'], 'Suaviza algo grave: **eufemismo**.'),
        tf('Leer críticamente un discurso implica preguntarse por los intereses del enunciador.', true, 'Es clave para **evaluarlo**.'),
        sc('Apelar a las emociones del público es…', ['pathos', 'logos', 'ethos'], 'Es el **pathos**.'),
      ],
    },
    {
      key: 'competencias-lectoras',
      title: 'Las tres competencias de lectura crítica',
      lessons: [
        {
          key: 'local-y-global',
          title: 'Contenidos locales y sentido global',
          md: `## Lo que evalúa Lectura Crítica (Saber 11)

1. **Identificar y entender contenidos locales**: el significado de palabras, frases y expresiones en su contexto. *¿Qué significa "enfrascarse" en este párrafo?*
2. **Comprender cómo se articulan las partes del texto** para darle sentido global: relaciones entre párrafos, estructura, función de cada parte. *¿Qué función cumple el tercer párrafo?*
3. **Reflexionar y evaluar**: validez de argumentos, intención, supuestos, relación con otros textos.

La segunda competencia es la que más peso tiene en la prueba (cerca del **42 %**).`,
          items: [
            sc(`${quijote}\n\nEn el texto, "se enfrascó tanto en su lectura" significa que…`, ['se concentró por completo en leer.', 'guardó los libros en frascos.', 'dejó de leer.'], 'En contexto, **enfrascarse** es concentrarse de lleno.'),
            sc(`${cientifico}\n\n¿Qué función cumple la última oración del texto?`, ['Matizar la explicación biológica con otro factor.', 'Presentar el tema por primera vez.', 'Dar una receta.'], 'Introduce las **pantallas** como otro factor.'),
            sc(`${antigona}\n\n¿Qué relación hay entre la decisión de Creonte y el final?`, ['Causa–consecuencia: su obstinación lleva a la tragedia.', 'Ninguna relación.', 'Comparación entre ciudades.'], 'La decisión **provoca** el desenlace.'),
            sc('¿Qué competencia evalúa la pregunta "¿Qué supuesto tiene el autor al afirmar…?"', ['Reflexionar y evaluar el contenido', 'Identificar contenidos locales', 'Contar palabras'], 'Indagar supuestos es **reflexión y evaluación**.'),
            tf('Para responder preguntas de sentido global hay que relacionar distintas partes del texto.', true, 'No basta con un fragmento aislado.'),
          ],
        },
        {
          key: 'reflexionar-y-evaluar',
          title: 'Reflexionar y evaluar',
          md: `## Ir más allá del texto

Preguntas de reflexión:

- ¿El argumento es **válido**? ¿Las premisas sostienen la conclusión?
- ¿Qué **supuestos** no dichos tiene el autor?
- ¿Qué **perspectiva** representa y cuáles omite?
- ¿Cómo se relaciona con **otros textos** o con el contexto?

Recomendación: cada opción de respuesta debe **contrastarse con el texto**. Las opciones que "suenan bien" pero no se apoyan en él suelen ser distractores.`,
          items: [
            sc(`${filo}\n\n¿Qué supuesto tiene el texto?`, ['Que es posible distinguir apariencia de realidad.', 'Que las cavernas son peligrosas.', 'Que el fuego no existe.'], 'La alegoría supone que **sí se puede** salir de las apariencias.'),
            sc(`${cientifico}\n\nUn lector dice: "Entonces basta con cambiar el horario y todos dormirán bien". ¿Es válida su conclusión?`, ['No, porque el texto menciona también el efecto de las pantallas.', 'Sí, el texto lo afirma.', 'Sí, porque la melatonina lo explica todo.'], 'El texto aclara que **no todo se explica por la biología**.'),
            sc(`${antigona}\n\n¿Qué perspectiva sobre la ley defiende Antígona?`, ['Hay principios morales por encima de las leyes del gobernante.', 'Toda ley del rey debe cumplirse sin discusión.', 'Las leyes no importan.'], 'Defiende las **leyes no escritas**.'),
            sc('Al responder una pregunta de lectura crítica, ¿cuál es la mejor estrategia?', ['Contrastar cada opción con lo que dice el texto.', 'Elegir la opción más larga.', 'Elegir la que coincide con mi opinión.'], 'La respuesta debe **apoyarse en el texto**.'),
            tf('Una opción puede ser cierta en general pero incorrecta si el texto no la sustenta.', true, 'En lectura crítica, **manda el texto**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué competencia tiene más peso en la prueba de Lectura Crítica?', ['Comprender cómo se articulan las partes del texto', 'Identificar contenidos locales', 'Escribir un ensayo'], 'Cerca del **42 %** de las preguntas.'),
        sc('Preguntar por el significado de una palabra en un párrafo evalúa…', ['contenidos locales', 'reflexión', 'escritura'], 'Es **contenido local**.'),
        sc('Preguntar si un argumento es válido evalúa…', ['reflexión y evaluación', 'contenidos locales', 'ortografía'], 'Es **reflexión y evaluación**.'),
        tf('Los distractores suelen ser opciones que suenan bien pero no se apoyan en el texto.', true, 'Por eso hay que **verificar en el texto**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué conflicto plantea *Antígona*?', ['Ley del Estado frente a ley moral', 'Amor frente a dinero', 'Campo frente a ciudad'], 'Es el conflicto central de la tragedia.'),
    sc(`${quijote}\n\n¿Qué causó la locura del hidalgo según el narrador?`, ['El poco dormir y el mucho leer', 'Un golpe', 'Una enfermedad contagiosa'], '"Del poco dormir y **del mucho leer**".'),
    sc('¿Qué representa la caverna en la alegoría de Platón?', ['El mundo de las apariencias', 'Una cárcel real de Atenas', 'Una mina'], 'Representa **las apariencias**.'),
    sc('La pregunta "¿Es correcto mentir para proteger a alguien?" pertenece a…', ['la ética', 'la estética', 'la geometría'], 'Es una pregunta **ética**.'),
    sc(`${cientifico}\n\n¿Qué tipo de relación establece el texto entre melatonina y sueño tardío?`, ['Causal, con matices', 'Ninguna', 'De oposición total'], 'Explica una **causa** y luego la matiza.'),
    sc('Una noticia afirma: "Este suplemento cura el cáncer, comprobado al 100 %". ¿Qué debe hacer un lector crítico?', ['Desconfiar y buscar estudios y fuentes confiables.', 'Comprarlo de inmediato.', 'Compartirlo sin leer.'], 'Las afirmaciones absolutas son **señal de alerta**.'),
    sc('"Como premio Nobel de Medicina, afirmo que…" es una apelación al…', ['ethos', 'pathos', 'logos'], 'Apela a la **credibilidad**.'),
    sc('"Reubicación de comunidades" en lugar de "desplazamiento forzado" es un…', ['eufemismo', 'dato estadístico', 'contraargumento'], 'Suaviza un hecho grave: **eufemismo**.'),
    sc('¿Qué competencia evalúa "¿Qué función cumple el segundo párrafo en el texto?"', ['Articulación de las partes (sentido global)', 'Contenidos locales', 'Ortografía'], 'Relaciona partes: **sentido global**.'),
    sc('Dos fenómenos que ocurren juntos…', ['no necesariamente tienen relación causal.', 'siempre se causan entre sí.', 'son el mismo fenómeno.'], 'Correlación **no es** causalidad.'),
    mc('¿Qué elementos forman la situación comunicativa? (marca todos)', ['Enunciador', 'Destinatario', 'Propósito'], ['Número de páginas'], 'Junto con el **contexto**, son sus elementos.'),
    match('Une cada obra con su autor.', [['Antígona', 'Sófocles'], ['Don Quijote de la Mancha', 'Miguel de Cervantes'], ['La República', 'Platón']], 'Tres clásicos del pensamiento y la literatura.'),
    tf('El *Quijote* parodia los libros de caballerías.', true, 'Esa fue la intención declarada de Cervantes.'),
    tf('En lectura crítica, una respuesta debe apoyarse en lo que dice el texto.', true, 'Es la regla de oro.'),
    ord('Ordena una estrategia para responder preguntas de lectura crítica.', ['Leer la pregunta con atención', 'Volver al texto y ubicar la información', 'Descartar opciones que no se apoyan en el texto', 'Elegir la respuesta mejor sustentada'], 'Una estrategia ordenada mejora los resultados.'),
  ],
}
