import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const realismo = `> Cuando el abuelo Anselmo murió, empezó a llover flores amarillas sobre el pueblo. Llovieron durante tres días, sin escándalo, como si fuera la cosa más natural del mundo. Las vecinas barrían las aceras cada mañana y comentaban el precio de la panela. Nadie se sorprendió demasiado: en ese pueblo, los muertos siempre se despedían a su manera.`

const ensayo = `> **¿Para qué sirve leer literatura?**
>
> Suele decirse que la literatura no sirve para nada práctico: no enseña a cambiar una llanta ni a declarar impuestos. Sin embargo, esa idea confunde lo útil con lo inmediato. Leer una novela nos obliga a ponernos en el lugar de otros, a entender decisiones que no tomaríamos y a convivir con preguntas sin respuesta. Esa capacidad, la empatía, no se aprende en un manual. Además, la literatura conserva la memoria de los pueblos: sin *Cien años de soledad* o *La vorágine*, entenderíamos peor a Colombia. Quizá la literatura no sirva para algo concreto; sirve, más bien, para casi todo.`

const grafica = `> **Horas diarias frente a pantallas, estudiantes de 8.º (encuesta, 40 estudiantes)**
>
> | Horas | Estudiantes |
> |---|---|
> | Menos de 2 | 6 |
> | 2 a 4 | 14 |
> | 4 a 6 | 12 |
> | Más de 6 | 8 |`

export default {
  tema: 'Literatura latinoamericana y pensamiento crítico',
  summary: 'Realismo mágico, el ensayo, falacias argumentativas, gráficas y textos discontinuos, punto de vista y coherencia para 8.º.',
  description: 'Un curso para **8.º** que se acerca a la literatura latinoamericana, lee y escribe **ensayos**, detecta **falacias** en los argumentos, interpreta gráficas y tablas, y analiza desde qué **punto de vista** se cuenta una historia o se presenta un hecho.',
  c: 'LC-3',
  objectives: ['Reconocer rasgos del realismo mágico.', 'Identificar la estructura y la tesis de un ensayo.', 'Detectar falacias comunes.', 'Interpretar textos discontinuos.', 'Analizar el punto de vista y la coherencia de un texto.'],
  glossary: [['realismo mágico', 'Corriente literaria que presenta hechos fantásticos como si fueran parte normal de la realidad.'], ['ensayo', 'Texto en prosa en el que el autor reflexiona y argumenta sobre un tema con estilo personal.'], ['falacia', 'Razonamiento que parece válido pero es engañoso.'], ['coherencia', 'Relación lógica de las ideas de un texto alrededor de un tema.']],
  modules: [
    {
      key: 'literatura-latinoamericana',
      title: 'Literatura latinoamericana',
      lessons: [
        {
          key: 'realismo-magico',
          title: 'El realismo mágico',
          md: `## Lo extraordinario como cotidiano

En el **realismo mágico** ocurren hechos fantásticos, pero los personajes los viven **con naturalidad**, sin sorprenderse. Sus grandes autores: **Gabriel García Márquez** (Colombia), Juan Rulfo (México), Isabel Allende (Chile).

${realismo}

Observa: llueven flores durante tres días… y las vecinas hablan del **precio de la panela**.`,
          items: [
            sc(`${realismo}\n\n¿Qué rasgo del realismo mágico aparece en el texto?`, ['Un hecho fantástico se presenta como algo normal.', 'Una explicación científica de la lluvia.', 'Un diálogo teatral.'], 'La lluvia de flores ocurre **sin escándalo**, como algo natural.'),
            sc(`${realismo}\n\n¿Cómo reaccionan los habitantes del pueblo?`, ['Con naturalidad', 'Con terror', 'Huyen del pueblo'], 'Barren las aceras y hablan de la panela: **con naturalidad**.'),
            sc('¿Qué autor colombiano es el principal representante del realismo mágico?', ['Gabriel García Márquez', 'Rafael Pombo', 'José Asunción Silva'], '**García Márquez**, autor de *Cien años de soledad*.'),
            tf(`${realismo}\n\nEl narrador explica por qué llovieron flores.`, false, 'No hay explicación lógica: así funciona el **realismo mágico**.'),
          ],
        },
        {
          key: 'contexto-de-la-obra',
          title: 'Obra y contexto',
          md: `## Leer con el mundo alrededor

Una obra se entiende mejor si conocemos su **contexto**: la época, el lugar y los problemas sociales de su tiempo.

- *La vorágine* (1924), de **José Eustasio Rivera**, denuncia la explotación de los caucheros en la selva amazónica.
- *Cien años de soledad* (1967) recrea la historia de un pueblo, Macondo, que refleja guerras civiles, bananeras y soledades de América Latina.

Preguntas útiles: ¿qué problemas de su época muestra la obra? ¿qué critica?`,
          items: [
            sc('¿Qué denuncia *La vorágine* de José Eustasio Rivera?', ['La explotación de los caucheros en la selva', 'La vida en las ciudades modernas', 'Los viajes espaciales'], 'Denuncia la **explotación cauchera** en la Amazonía.'),
            sc('¿Cómo se llama el pueblo de *Cien años de soledad*?', ['Macondo', 'Comala', 'Aracataca'], 'El pueblo ficticio es **Macondo**.'),
            sc('¿Para qué sirve conocer el contexto de una obra?', ['Para entender mejor lo que muestra y critica.', 'Para no tener que leerla.', 'Para saber cuántas páginas tiene.'], 'El contexto ayuda a **interpretar** la obra.'),
            tf('Una novela puede reflejar problemas sociales de su época aunque sea ficción.', true, 'La ficción también **habla de la realidad**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué caracteriza al realismo mágico?', ['Mezcla lo fantástico con lo cotidiano sin asombro.', 'Solo cuenta hechos científicos.', 'Está escrito en verso.'], 'Lo fantástico se vive **con naturalidad**.'),
        match('Une cada obra con su autor.', [['Cien años de soledad', 'Gabriel García Márquez'], ['La vorágine', 'José Eustasio Rivera']], 'Dos obras fundamentales de la literatura colombiana.'),
        sc(`${realismo}\n\n¿Cuánto tiempo llovieron flores?`, ['Tres días', 'Un año', 'Una hora'], 'Llovieron **durante tres días**.'),
        tf('El contexto histórico puede ayudar a interpretar una novela.', true, 'Permite entender **qué muestra y qué critica**.'),
      ],
    },
    {
      key: 'el-ensayo',
      title: 'El ensayo',
      lessons: [
        {
          key: 'estructura-del-ensayo',
          title: 'Estructura del ensayo',
          md: `## Pensar por escrito

El **ensayo** es un texto en prosa donde el autor **reflexiona y argumenta** con estilo personal.

1. **Introducción**: presenta el tema y la tesis.
2. **Desarrollo**: argumentos, ejemplos, contraargumentos.
3. **Conclusión**: retoma la tesis y cierra con una reflexión.

${ensayo}`,
          items: [
            sc(`${ensayo}\n\n¿Cuál es la tesis del ensayo?`, ['La literatura sirve para casi todo, aunque no sea algo práctico inmediato.', 'La literatura no sirve para nada.', 'Hay que aprender a cambiar llantas.'], 'La última frase la resume: **sirve para casi todo**.'),
            sc(`${ensayo}\n\n¿Qué idea refuta el autor?`, ['Que la literatura no sirve para nada práctico.', 'Que las novelas desarrollan empatía.', 'Que la literatura guarda la memoria.'], 'Empieza con lo que "**suele decirse**" y luego lo refuta.'),
            mc(`${ensayo}\n\n¿Qué argumentos da el autor? (marca todos)`, ['La literatura desarrolla la empatía.', 'La literatura conserva la memoria de los pueblos.'], ['Las novelas son baratas.', 'Leer mejora la vista.'], 'Esos dos argumentos aparecen en el texto.'),
            tf(`${ensayo}\n\nEl autor menciona obras colombianas como ejemplo.`, true, 'Cita *Cien años de soledad* y *La vorágine*.'),
          ],
        },
        {
          key: 'voz-del-ensayista',
          title: 'La voz del autor',
          md: `## Subjetivo, pero argumentado

El ensayo permite la **primera persona** y un estilo propio, pero no es solo opinión: debe **argumentar**.

Marcas de la voz del autor:
- Expresiones de duda o matiz: *quizá, tal vez, más bien*.
- Preguntas retóricas: *¿Qué sería de nosotros sin…?*
- Ironía o humor.

Diferencia con el texto expositivo: el expositivo **informa** de forma objetiva; el ensayo **interpreta** y toma posición.`,
          items: [
            sc(`${ensayo}\n\n¿Qué expresión muestra un matiz en la voz del autor?`, ['"Quizá la literatura no sirva para algo concreto"', '"Leer una novela nos obliga"', '"Suele decirse"'], '**Quizá** introduce un matiz o una duda.'),
            sc('¿En qué se diferencia el ensayo del texto expositivo?', ['El ensayo interpreta y toma posición; el expositivo informa objetivamente.', 'No hay diferencia.', 'El ensayo siempre está en verso.'], 'El ensayo **argumenta y opina**; el expositivo **informa**.'),
            sc('¿Qué es una pregunta retórica?', ['Una pregunta que no espera respuesta y busca hacer reflexionar.', 'Una pregunta de examen.', 'Una pregunta de entrevista.'], 'Busca **provocar reflexión**, no una respuesta.'),
            tf('En un ensayo no se puede usar la primera persona.', false, 'El ensayo **permite** la primera persona.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué parte del ensayo retoma la tesis y cierra la reflexión?', ['La conclusión', 'La introducción', 'El título'], 'La **conclusión**.'),
        sc('¿Qué tipo de texto es un ensayo?', ['Argumentativo y reflexivo', 'Instructivo', 'Dramático'], 'Es **argumentativo y reflexivo**.'),
        sc(`${ensayo}\n\n¿Qué capacidad dice el autor que no se aprende en un manual?`, ['La empatía', 'Cambiar una llanta', 'Declarar impuestos'], 'La **empatía**.'),
        tf('Un ensayo debe apoyar sus ideas con argumentos.', true, 'No basta con opinar: hay que **argumentar**.'),
      ],
    },
    {
      key: 'falacias',
      title: 'Falacias',
      lessons: [
        {
          key: 'falacias-comunes',
          title: 'Argumentos tramposos',
          md: `## Parecen buenos… pero no lo son

| Falacia | En qué consiste | Ejemplo |
|---|---|---|
| **Ad hominem** | Atacar a la persona, no su idea | "No le creas: es muy joven." |
| **Generalización apresurada** | Concluir mucho con pocos casos | "Dos costeños llegaron tarde: todos son impuntuales." |
| **Falsa causa** | Creer que si B pasó después de A, A lo causó | "Usé esta camiseta y ganamos: es de la suerte." |
| **Apelación a la mayoría** | Algo es verdad porque muchos lo creen | "Todos lo hacen, así que está bien." |
| **Falso dilema** | Solo presentar dos opciones | "O estás conmigo o en mi contra." |`,
          items: deParejas((e) => `¿Qué falacia hay en: "${e}"?`, [
            ['No hay que escuchar su propuesta de reciclaje porque él ni siquiera es buen estudiante', 'Ad hominem'],
            ['Conocí a dos bogotanos antipáticos; los bogotanos son antipáticos', 'Generalización apresurada'],
            ['Desde que llegó el nuevo profesor, llueve más: él trae la lluvia', 'Falsa causa'],
            ['O apruebas todo con 5 o eres un fracasado', 'Falso dilema'],
          ], (e, f) => `Es una falacia de **${f.toLowerCase()}**.`),
        },
        {
          key: 'evaluar-argumentos',
          title: 'Evaluar un argumento',
          md: `## Tres preguntas clave

1. **¿Las razones son verdaderas?** (¿se pueden comprobar?)
2. **¿Son pertinentes?** (¿tienen que ver con la conclusión?)
3. **¿Son suficientes?** (¿bastan para sostener la conclusión?)

Ejemplo: *"Este celular es el mejor porque lo usa un futbolista famoso."* La razón puede ser verdadera, pero **no es pertinente**: que un famoso lo use no prueba la calidad del celular (apelación a una falsa autoridad).`,
          items: [
            sc('"Este champú es el mejor porque lo anuncia una actriz famosa." ¿Cuál es el problema del argumento?', ['La razón no es pertinente: la fama no prueba calidad.', 'La razón es falsa.', 'No tiene ningún problema.'], 'Es una **falsa autoridad**: la actriz no es experta en champús.'),
            sc('"Todo el curso copió en el examen, entonces copiar no es tan grave." ¿Qué falacia es?', ['Apelación a la mayoría', 'Ad hominem', 'Falsa causa'], 'Que muchos lo hagan no lo justifica: **apelación a la mayoría**.'),
            sc('¿Qué hace fuerte a un argumento?', ['Razones verdaderas, pertinentes y suficientes.', 'Que lo diga alguien famoso.', 'Que use palabras difíciles.'], 'Esas son las tres condiciones de un **buen argumento**.'),
            tf('Una falacia puede parecer convincente aunque su razonamiento sea engañoso.', true, 'Por eso hay que **aprender a detectarlas**.'),
          ],
        },
      ],
      quiz: [
        sc('"Tu opinión sobre el medio ambiente no vale: tú tienes carro." ¿Qué falacia es?', ['Ad hominem', 'Falso dilema', 'Generalización apresurada'], 'Ataca a la persona: **ad hominem**.'),
        sc('"Si no estudias medicina, no tendrás futuro." ¿Qué falacia es?', ['Falso dilema', 'Ad hominem', 'Falsa causa'], 'Reduce todo a dos opciones: **falso dilema**.'),
        tf('Que una idea sea popular demuestra que es verdadera.', false, 'Esa es la falacia de **apelación a la mayoría**.'),
        sc('¿Qué pregunta ayuda a evaluar un argumento?', ['¿Las razones tienen que ver con la conclusión?', '¿El texto es largo?', '¿Tiene imágenes?'], 'Es la pregunta por la **pertinencia**.'),
      ],
    },
    {
      key: 'textos-discontinuos',
      title: 'Gráficas y textos discontinuos',
      lessons: [
        {
          key: 'leer-graficas',
          title: 'Leer gráficas y tablas',
          md: `## Datos que hablan

${grafica}

Antes de concluir, revisa:
- **Qué** se mide (horas frente a pantallas).
- **A quién** (40 estudiantes de 8.º).
- **Cómo** se agrupan los datos (rangos de horas).

Con la tabla: 14 + 12 + 8 = **34** de 40 estudiantes pasan **2 horas o más** frente a pantallas (85 %).`,
          items: [
            sc(`${grafica}\n\n¿En qué rango hay más estudiantes?`, ['2 a 4 horas', 'Menos de 2 horas', 'Más de 6 horas'], '**14** estudiantes, el valor más alto.'),
            sc(`${grafica}\n\n¿Qué porcentaje de estudiantes pasa más de 6 horas frente a pantallas?`, ['20 %', '8 %', '40 %'], '8 de 40 = **20 %**.'),
            sc(`${grafica}\n\n¿Qué conclusión se apoya en los datos?`, ['La mayoría pasa al menos 2 horas diarias frente a pantallas.', 'Todos los colombianos usan pantallas 6 horas.', 'Las pantallas no afectan a nadie.'], '34 de 40 pasan 2 horas o más. Las otras conclusiones van **más allá de los datos**.'),
            tf(`${grafica}\n\nCon esta encuesta se puede concluir cómo usan las pantallas todos los jóvenes del país.`, false, 'La muestra es de **40 estudiantes de un curso**: no permite generalizar al país.'),
          ],
        },
        {
          key: 'infografia-y-afiche',
          title: 'Infografías y afiches',
          md: `## Leer varios lenguajes a la vez

Los **textos discontinuos** (infografías, afiches, mapas, formularios, gráficas) no se leen de corrido: se recorren por partes.

Estrategia:
1. Identifica el **propósito** (informar, persuadir, instruir).
2. Ubica el **elemento central** (título, imagen grande).
3. Relaciona **texto, imagen y datos**.
4. Desconfía de gráficas con **escalas engañosas** (ejes que no empiezan en cero, por ejemplo).`,
          items: [
            sc('Una gráfica de barras cuyo eje vertical empieza en 90 en vez de 0 puede…', ['Exagerar diferencias pequeñas.', 'Mostrar los datos con más exactitud.', 'Eliminar los datos.'], 'Un eje recortado **exagera visualmente** las diferencias.'),
            sc('¿Cuál de estos es un texto discontinuo?', ['Un formulario de inscripción', 'Una novela', 'Un poema'], 'El **formulario** se lee por partes, no de corrido.'),
            sc('Un afiche de una campaña de vacunación tiene como propósito principal…', ['Persuadir a la gente de vacunarse.', 'Contar un cuento.', 'Expresar un sentimiento personal.'], 'Las campañas buscan **persuadir**.'),
            tf('Para leer una infografía hay que relacionar texto, imágenes y datos.', true, 'Así se comprende su **sentido completo**.'),
          ],
        },
      ],
      quiz: [
        sc(`${grafica}\n\n¿Cuántos estudiantes pasan menos de 4 horas frente a pantallas?`, ['20', '14', '6'], '6 + 14 = **20**.'),
        sc('¿Qué debes revisar antes de sacar conclusiones de una encuesta?', ['A quién y a cuántos se preguntó.', 'El color de la gráfica.', 'La letra del título.'], 'La **muestra** define hasta dónde se puede concluir.'),
        tf('Una escala mal hecha en una gráfica puede engañar al lector.', true, 'Por eso hay que mirar **los ejes**.'),
        sc('¿Cuál es un texto discontinuo?', ['Un mapa', 'Un cuento', 'Una carta personal'], 'El **mapa** organiza información de forma no lineal.'),
      ],
    },
    {
      key: 'punto-de-vista-y-coherencia',
      title: 'Punto de vista y coherencia',
      lessons: [
        {
          key: 'punto-de-vista',
          title: 'Distintas miradas',
          md: `## Un mismo hecho, varias versiones

Un paro de transportadores puede contarse desde distintos **puntos de vista**:

- El **conductor**: "Protestamos porque el combustible subió y no nos alcanza."
- El **pasajero**: "Llegué dos horas tarde al trabajo."
- El **comerciante**: "Perdí las ventas del día."

Leer críticamente es preguntarse: **¿quién habla? ¿qué intereses tiene? ¿qué voces faltan?**`,
          items: [
            sc('Un artículo sobre una nueva carretera solo entrevista al constructor. ¿Qué le falta?', ['Otras voces, como la comunidad y expertos ambientales.', 'Más fotos.', 'Un título más largo.'], 'Un texto equilibrado incluye **varias perspectivas**.'),
            sc('"Los manifestantes bloquearon la vía" y "Los ciudadanos ejercieron su derecho a la protesta" describen el mismo hecho. ¿Qué cambia?', ['El punto de vista y la valoración del hecho.', 'La fecha del hecho.', 'El lugar del hecho.'], 'Las palabras elegidas revelan **una postura**.'),
            sc('¿Qué pregunta ayuda a identificar el punto de vista de un texto?', ['¿Quién habla y qué intereses tiene?', '¿Cuántas páginas tiene?', '¿Tiene rima?'], 'Conocer al enunciador revela **su perspectiva**.'),
            tf('Las palabras que elige un autor pueden mostrar su postura.', true, 'El **léxico valorativo** revela posturas.'),
          ],
        },
        {
          key: 'coherencia',
          title: 'Coherencia textual',
          md: `## Todo gira alrededor de un tema

Un texto es **coherente** cuando sus ideas:

1. Tratan un **mismo tema**.
2. Siguen un **orden lógico**.
3. **No se contradicen**.

Párrafo incoherente: *"Los páramos producen agua. Mi primo vive en Tunja. El frailejón retiene la neblina."* → la segunda oración rompe el tema.

**Cohesión** (conectores, pronombres) y **coherencia** (sentido global) trabajan juntas.`,
          items: [
            sc('¿Qué oración rompe la coherencia? "(1) El reciclaje reduce la basura. (2) Separar plástico y papel facilita su reutilización. (3) Mi equipo favorito ganó ayer. (4) Así se protegen los rellenos sanitarios."', ['La oración 3', 'La oración 1', 'La oración 4'], 'La **oración 3** no tiene que ver con el tema.'),
            sc('Un texto dice al inicio que "el agua es abundante en Colombia" y al final que "en Colombia no hay agua". ¿Qué problema tiene?', ['Una contradicción que afecta la coherencia.', 'Falta de rima.', 'Exceso de datos.'], 'Las ideas **se contradicen**.'),
            ord('Ordena las oraciones para formar un párrafo coherente.', ['El cambio climático afecta a los glaciares.', 'Por el aumento de la temperatura, el hielo se derrite.', 'Como resultado, Colombia ha perdido gran parte de sus glaciares.'], 'Causa, proceso y consecuencia.'),
            tf('Un texto coherente mantiene un mismo tema.', true, 'Es la primera condición de la **coherencia**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué es la coherencia?', ['La relación lógica de las ideas alrededor de un tema.', 'El uso de rimas.', 'La cantidad de palabras.'], 'Es el **sentido global** del texto.'),
        sc('Una noticia sobre un conflicto que solo cita a una de las partes…', ['muestra un solo punto de vista.', 'es necesariamente falsa.', 'es un texto lírico.'], 'Presenta **una sola perspectiva**.'),
        tf('Un texto puede tener buenos conectores y aun así ser incoherente.', true, 'La cohesión **no garantiza** la coherencia.'),
        sc('¿Qué revela el uso de palabras como "vándalos" o "manifestantes" para nombrar a las mismas personas?', ['La postura del autor', 'La fecha del texto', 'El tipo de narrador'], 'El **léxico** revela la postura.'),
      ],
    },
  ],
  final: [
    sc('¿Qué obra pertenece al realismo mágico?', ['Cien años de soledad', 'La Ilíada', 'El Quijote'], '*Cien años de soledad*, de García Márquez.'),
    sc(`${realismo}\n\n¿Por qué el texto pertenece al realismo mágico?`, ['Presenta como normal un hecho imposible.', 'Usa rima y estrofas.', 'Es una noticia.'], 'La lluvia de flores se vive **con naturalidad**.'),
    sc(`${ensayo}\n\n¿Qué estrategia usa el autor al comienzo?`, ['Presenta una idea común para luego refutarla.', 'Narra un cuento.', 'Da instrucciones.'], 'Empieza con lo que "**suele decirse**".'),
    sc('¿Qué diferencia al ensayo del cuento?', ['El ensayo argumenta; el cuento narra.', 'El ensayo rima.', 'El cuento siempre es real.'], 'El ensayo **reflexiona y argumenta**.'),
    sc('"Mi abuelo fumó toda la vida y vivió 95 años; fumar no hace daño." ¿Qué falacia es?', ['Generalización apresurada', 'Ad hominem', 'Falso dilema'], 'Saca una conclusión general de **un solo caso**.'),
    sc('"No votes por ella: se viste muy mal." ¿Qué falacia es?', ['Ad hominem', 'Falsa causa', 'Apelación a la mayoría'], 'Ataca a la persona, no sus ideas: **ad hominem**.'),
    sc(`${grafica}\n\n¿Qué fracción de los estudiantes pasa entre 4 y 6 horas frente a pantallas?`, ['3/10', '1/4', '1/2'], '12 de 40 = **3/10**.'),
    sc('¿Por qué una gráfica con el eje que no empieza en cero puede engañar?', ['Porque exagera las diferencias.', 'Porque borra los datos.', 'Porque cambia el título.'], 'Visualmente **exagera** diferencias pequeñas.'),
    sc('Un mismo hecho contado por dos periódicos distintos puede diferir en…', ['el punto de vista y la selección de información.', 'la fecha en que ocurrió.', 'el lugar donde ocurrió.'], 'Los hechos son los mismos; cambia **la perspectiva**.'),
    sc('¿Qué afecta más la coherencia de un texto?', ['Incluir ideas que no tienen que ver con el tema.', 'Usar sinónimos.', 'Usar párrafos.'], 'Las ideas ajenas al tema **rompen la coherencia**.'),
    mc('¿Cuáles son falacias? (marca todas)', ['Falso dilema', 'Ad hominem', 'Falsa causa'], ['Argumento de datos verificables'], 'Los datos verificables son un argumento **válido**.'),
    match('Une cada autor con su país.', [['Gabriel García Márquez', 'Colombia'], ['Juan Rulfo', 'México'], ['Isabel Allende', 'Chile']], 'Tres voces de la literatura latinoamericana.'),
    tf('Un buen lector crítico se pregunta qué voces faltan en un texto.', true, 'Así identifica **perspectivas ausentes**.'),
    ord('Ordena la estructura de un ensayo.', ['Introducción con la tesis', 'Desarrollo con argumentos', 'Conclusión'], 'Estructura básica del ensayo.'),
  ],
}
