import { match, ord, sc, tf, mc } from '../../dsl.mjs'

const literario = `> Cuando la represa inundó el pueblo, mi madre se negó a llevarse las fotos. "Las cosas que uno ama se quedan donde fueron amadas", dijo. Durante años, en las sequías, la torre de la iglesia asomaba sobre el agua como un dedo que señalaba algo que nadie quería mirar. Yo iba a verla en lancha. No buscaba recuerdos: buscaba entender por qué mi madre había preferido dejarlos allá abajo, a salvo del olvido de los que se van.`

const filosofico = `> Se suele creer que la libertad consiste en hacer lo que uno quiere. Pero si mis deseos me fueron impuestos por la publicidad, la costumbre o el miedo, ¿soy libre al seguirlos? Spinoza sostenía que somos libres en la medida en que comprendemos las causas que nos mueven. Según esto, la libertad no sería ausencia de límites, sino conocimiento de ellos: el esclavo que ignora sus cadenas está más atado que quien las conoce y lucha contra ellas.`

const informativo = `> **Energías renovables en Colombia**
>
> Cerca del 65 % de la energía eléctrica de Colombia proviene de hidroeléctricas. Esto hace que la matriz sea relativamente limpia en emisiones, pero vulnerable: durante el fenómeno de El Niño, la reducción de lluvias baja los embalses y obliga a encender plantas térmicas, más costosas y contaminantes. Por ello, desde 2018 el país ha impulsado parques solares y eólicos, especialmente en La Guajira. Sin embargo, algunos proyectos eólicos han enfrentado retrasos por falta de consulta previa con comunidades wayuu y por dificultades en las líneas de transmisión.`

const discontinuo = `> **Resultados de una encuesta sobre hábitos de lectura (300 estudiantes de grado 11)**
>
> | Libros leídos por gusto en el último año | % de estudiantes |
> |---|---|
> | Ninguno | 28 % |
> | 1 o 2 | 41 % |
> | 3 a 5 | 22 % |
> | Más de 5 | 9 % |
>
> *Nota: la encuesta se aplicó en tres colegios urbanos de una misma ciudad.*`

const debate = `> **Texto A.** Prohibir los celulares en los colegios es la única forma de recuperar la atención en clase. Los estudios muestran que la sola presencia del teléfono reduce la concentración.
>
> **Texto B.** Prohibir es la salida fácil. El celular puede ser una herramienta de aprendizaje si se enseña a usarlo con criterio. Lo que falta no son prohibiciones, sino formación digital.`

export default {
  tema: 'Lectura crítica para Saber 11',
  summary: 'Textos literarios, filosóficos, informativos y discontinuos; comparación de textos, sesgos y evaluación de argumentos, como en la prueba de Lectura Crítica de Saber 11.',
  description: 'Un curso para **11.º** que entrena las tres competencias de la prueba de **Lectura Crítica**: entender contenidos locales, comprender el sentido global y reflexionar y evaluar. Trabaja con los tipos de texto de la prueba: literarios, filosóficos, informativos y discontinuos, y con pares de textos que se contradicen.',
  c: 'LC-2',
  objectives: ['Interpretar textos literarios y su lenguaje figurado.', 'Analizar textos filosóficos: problema, tesis y argumentos.', 'Evaluar textos informativos y sus fuentes.', 'Interpretar textos discontinuos y sus límites.', 'Comparar textos con posturas distintas y evaluar argumentos.'],
  glossary: [['sesgo', 'Inclinación que distorsiona la presentación de la información.'], ['supuesto', 'Idea que el autor da por cierta sin decirla.'], ['matriz energética', 'Conjunto de fuentes de energía de un país.'], ['consulta previa', 'Derecho de los pueblos étnicos a ser consultados sobre proyectos que los afectan.']],
  modules: [
    {
      key: 'textos-literarios',
      title: 'Textos literarios',
      lessons: [
        {
          key: 'interpretar-literatura',
          title: 'Interpretar un texto literario',
          md: `## Leer lo que se sugiere

${literario}

Claves de interpretación:
- **Símbolos**: la torre que asoma "como un dedo que señalaba" algo incómodo.
- **Voz narrativa**: primera persona, un hijo que intenta comprender.
- **Tema**: la memoria, el desarraigo y la pérdida.
- **Contexto**: pueblos inundados por represas en Colombia.`,
          items: [
            sc(`${literario}\n\n¿Qué significa la frase de la madre?`, ['Los recuerdos pertenecen al lugar donde se vivieron.', 'Las fotos están dañadas.', 'No le gustaban las fotos.'], 'Los objetos amados **pertenecen al lugar** donde fueron amados.'),
            sc(`${literario}\n\nLa comparación de la torre con "un dedo que señalaba algo que nadie quería mirar" sugiere…`, ['que la inundación dejó una pérdida que muchos preferían ignorar.', 'que la torre estaba a punto de caer.', 'que la iglesia era muy alta.'], 'La imagen apunta a una **pérdida incómoda**.'),
            sc(`${literario}\n\n¿Qué buscaba el narrador al visitar la torre?`, ['Entender la decisión de su madre.', 'Recuperar las fotos.', 'Pescar.'], 'Lo dice: "**buscaba entender** por qué mi madre…".'),
            sc(`${literario}\n\n¿Cuál es el tema principal?`, ['La memoria y el desarraigo', 'La construcción de represas', 'La pesca artesanal'], 'Habla de la **memoria** de un pueblo perdido.'),
            tf(`${literario}\n\nEl narrador cuenta la historia en tercera persona.`, false, 'Usa **primera persona** ("mi madre", "yo iba").'),
          ],
        },
        {
          key: 'figuras-y-sentido',
          title: 'Lenguaje figurado y sentido',
          md: `## Lo que dicen las figuras

En Saber 11 se pregunta por el **efecto** de un recurso, no solo por su nombre:

- Una **metáfora** puede condensar una idea compleja.
- Una **ironía** puede criticar.
- Una **paradoja** ("a salvo del olvido de los que se van") obliga a pensar.

Pregunta clave: **¿qué aporta este recurso al sentido del texto?**`,
          items: [
            sc(`${literario}\n\n"A salvo del olvido de los que se van" sugiere que…`, ['quienes se mudan terminan olvidando, y los recuerdos bajo el agua quedan protegidos de ello.', 'el agua borra los recuerdos.', 'los que se van no tienen recuerdos.'], 'Es una **paradoja**: lo hundido queda "a salvo".'),
            sc('¿Qué pregunta conviene hacerse ante una figura literaria en Saber 11?', ['¿Qué aporta al sentido del texto?', '¿Cuántas letras tiene?', '¿En qué año se inventó?'], 'Se evalúa el **efecto** del recurso.'),
            sc('"Su silencio fue un grito" es un ejemplo de…', ['paradoja u oxímoron', 'dato estadístico', 'cita'], 'Une ideas opuestas para crear sentido: **paradoja**.'),
            tf('En lectura crítica es más importante el efecto de una figura que su nombre técnico.', true, 'Las preguntas suelen indagar por la **función**.'),
            sc(`${literario}\n\n¿Qué tono predomina?`, ['Nostálgico y reflexivo', 'Humorístico', 'Publicitario'], 'Es un tono **nostálgico**.'),
          ],
        },
      ],
      quiz: [
        sc(`${literario}\n\n¿Por qué asomaba la torre en las sequías?`, ['Porque bajaba el nivel del agua.', 'Porque la reconstruyeron.', 'Porque la sacaron con grúas.'], 'Con la sequía **baja el agua**.'),
        sc(`${literario}\n\n¿Qué relación hay entre la madre y el narrador?`, ['El narrador intenta comprender la decisión de su madre.', 'Están enemistados.', 'No se conocen.'], 'Él busca **entenderla**.'),
        sc('Una metáfora en un texto literario sirve para…', ['crear una imagen que condensa una idea.', 'dar datos exactos.', 'citar fuentes.'], 'Condensa sentido en una **imagen**.'),
        tf('Los textos literarios en Saber 11 pueden ser fragmentos de cuentos, novelas o poemas.', true, 'Forman parte de los **textos continuos literarios**.'),
        sc(`${literario}\n\n¿Qué hecho real del contexto colombiano evoca el texto?`, ['Pueblos inundados por la construcción de represas', 'La llegada del ferrocarril', 'Un mundial de fútbol'], 'Varios pueblos fueron **inundados por represas**.'),
      ],
    },
    {
      key: 'textos-filosoficos',
      title: 'Textos filosóficos',
      lessons: [
        {
          key: 'problema-y-tesis',
          title: 'Problema, tesis y argumento',
          md: `## Leer filosofía para Saber 11

${filosofico}

- **Problema**: ¿qué es la libertad?
- **Postura que se cuestiona**: libertad = hacer lo que uno quiere.
- **Tesis** (siguiendo a Spinoza): la libertad es **comprender las causas** que nos mueven.
- **Argumento**: si nuestros deseos son impuestos, seguirlos no es libertad.
- **Analogía**: el esclavo que ignora sus cadenas.`,
          items: [
            sc(`${filosofico}\n\n¿Qué problema plantea el texto?`, ['¿Qué es la libertad?', '¿Qué es la publicidad?', '¿Quién fue Spinoza?'], 'El texto gira en torno a la **libertad**.'),
            sc(`${filosofico}\n\n¿Qué concepción de libertad cuestiona el texto?`, ['Hacer lo que uno quiere.', 'Conocer las causas.', 'Luchar contra las cadenas.'], 'Empieza cuestionando lo que "**se suele creer**".'),
            sc(`${filosofico}\n\nSegún Spinoza, somos libres en la medida en que…`, ['comprendemos las causas que nos mueven.', 'no tenemos ningún límite.', 'obedecemos la costumbre.'], 'Es la **tesis** atribuida a Spinoza.'),
            sc(`${filosofico}\n\n¿Qué función cumple el ejemplo del esclavo?`, ['Ilustrar con una analogía la tesis sobre la libertad.', 'Narrar un hecho histórico.', 'Contradecir a Spinoza.'], 'Es una **analogía** que ilustra la tesis.'),
            tf(`${filosofico}\n\nEl texto concluye que la libertad es la ausencia total de límites.`, false, 'Concluye lo contrario: es **conocimiento** de los límites.'),
          ],
        },
        {
          key: 'objeciones',
          title: 'Objeciones y consecuencias',
          md: `## Pensar con y contra el texto

Preguntas de reflexión frecuentes:

- ¿Qué **objeción** se le podría hacer a la tesis?
- ¿Qué **consecuencia** se sigue si la tesis es cierta?
- ¿Qué otra **postura** se opone a esta?

Para la tesis de Spinoza, una objeción sería: *"Comprender las causas no basta para liberarse; también se necesitan condiciones materiales."*`,
          items: [
            sc(`${filosofico}\n\n¿Cuál sería una objeción a la tesis del texto?`, ['Comprender las causas no basta si no hay condiciones para actuar de otro modo.', 'Spinoza era filósofo.', 'La publicidad existe.'], 'Señala un **límite** de la tesis.'),
            sc(`${filosofico}\n\nSi la tesis es cierta, ¿qué se seguiría para la educación?`, ['Que educar en pensamiento crítico aumenta la libertad.', 'Que hay que eliminar los colegios.', 'Que la publicidad es libertad.'], 'Comprender causas = **más libertad**.'),
            sc(`${filosofico}\n\n¿Qué supuesto tiene el autor?`, ['Que algunos deseos nos son impuestos desde fuera.', 'Que nadie tiene deseos.', 'Que la publicidad no influye.'], 'Supone que **la publicidad, la costumbre y el miedo** moldean deseos.'),
            mc(`${filosofico}\n\n¿Qué factores menciona el texto como fuentes de deseos impuestos? (marca todos)`, ['La publicidad', 'La costumbre', 'El miedo'], ['La herencia genética'], 'El texto menciona esos tres.'),
            tf('Una objeción es un argumento que cuestiona una tesis.', true, 'Así se define la **objeción**.'),
          ],
        },
      ],
      quiz: [
        sc('En un texto filosófico, la "tesis" es…', ['la respuesta que el autor da al problema.', 'el título.', 'una pregunta sin respuesta.'], 'Es la **respuesta** al problema.'),
        sc(`${filosofico}\n\n¿Qué tipo de argumento es el del esclavo?`, ['Analogía', 'Dato estadístico', 'Cita de ley'], 'Compara dos situaciones: **analogía**.'),
        sc(`${filosofico}\n\n¿A qué filósofo se atribuye la idea central?`, ['Spinoza', 'Platón', 'Sófocles'], 'A **Spinoza**.'),
        tf('Identificar el problema de un texto filosófico ayuda a entender su tesis.', true, 'La tesis **responde** al problema.'),
        sc('Pensar qué pasaría si una tesis fuera cierta es analizar sus…', ['consecuencias', 'fuentes', 'ilustraciones'], 'Se evalúan sus **consecuencias**.'),
      ],
    },
    {
      key: 'textos-informativos',
      title: 'Textos informativos',
      lessons: [
        {
          key: 'estructura-informativa',
          title: 'Estructura y relaciones',
          md: `## Leer para entender un problema

${informativo}

Estructura: **dato** (65 % hidroeléctrica) → **consecuencia positiva** (limpia) → **problema** (vulnerable a El Niño) → **respuesta** (renovables en La Guajira) → **obstáculos** (consulta previa, transmisión).

Conectores clave: *pero, por ello, sin embargo*.`,
          items: [
            sc(`${informativo}\n\n¿Por qué la matriz eléctrica colombiana es vulnerable?`, ['Porque depende mucho de las lluvias para los embalses.', 'Porque no tiene hidroeléctricas.', 'Porque usa solo energía solar.'], 'Con El Niño **bajan los embalses**.'),
            sc(`${informativo}\n\n¿Qué relación expresa "Por ello"?`, ['Consecuencia: la vulnerabilidad lleva a impulsar renovables.', 'Contraste con lo anterior.', 'Un ejemplo.'], 'Introduce una **consecuencia**.'),
            sc(`${informativo}\n\n¿Qué obstáculo social han enfrentado algunos proyectos eólicos?`, ['Falta de consulta previa con comunidades wayuu', 'Exceso de viento', 'Falta de sol'], 'Lo menciona el texto.'),
            sc(`${informativo}\n\n¿Qué palabra introduce los problemas de los proyectos eólicos?`, ['Sin embargo', 'Por ello', 'Cerca'], '**Sin embargo** introduce el contraste.'),
            tf(`${informativo}\n\nSegún el texto, las plantas térmicas son más baratas y limpias que las hidroeléctricas.`, false, 'Dice que son **más costosas y contaminantes**.'),
          ],
        },
        {
          key: 'evaluar-informacion',
          title: 'Evaluar la información',
          md: `## ¿Qué tan completo y confiable es?

Ante un texto informativo pregúntate:

- ¿Cita **fuentes**? ¿Los datos son verificables?
- ¿Presenta **varias perspectivas** o solo una?
- ¿Qué información **falta** para entender el tema?
- ¿Hay **sesgos** en la selección de datos o en las palabras?

En el texto sobre energías: no cita la fuente del 65 % y no incluye la voz de las comunidades wayuu, aunque menciona el conflicto.`,
          items: [
            sc(`${informativo}\n\n¿Qué información fortalecería el texto?`, ['La fuente del dato del 65 % y testimonios de las comunidades.', 'Más adjetivos.', 'Un poema sobre el viento.'], 'Fuentes y **otras voces** lo harían más completo.'),
            sc('¿Qué es un sesgo en un texto informativo?', ['Una inclinación que distorsiona la presentación de la información.', 'Un error de ortografía.', 'Un dato verificable.'], 'Así se define el **sesgo**.'),
            sc('Un informe sobre una mina que solo entrevista a sus directivos probablemente…', ['presenta un sesgo a favor de la empresa.', 'es completamente neutral.', 'es un poema.'], 'Falta **diversidad de fuentes**.'),
            tf('Un texto puede ser verdadero en sus datos y aun así estar sesgado en lo que omite.', true, 'La **omisión** también sesga.'),
            sc(`${informativo}\n\n¿Qué perspectiva está menos representada?`, ['La de las comunidades wayuu', 'La del sistema eléctrico', 'La de los embalses'], 'Se las menciona, pero **no se les da la voz**.'),
          ],
        },
      ],
      quiz: [
        sc(`${informativo}\n\n¿Qué fenómeno climático reduce las lluvias?`, ['El Niño', 'La Niña', 'Los huracanes'], '**El Niño** reduce las lluvias en Colombia.'),
        sc(`${informativo}\n\n¿En qué región se han impulsado parques eólicos?`, ['La Guajira', 'Amazonas', 'Nariño'], 'En **La Guajira**.'),
        tf('Revisar las fuentes es parte de evaluar un texto informativo.', true, 'Las fuentes dan **confiabilidad**.'),
        sc('La omisión de voces afectadas en un texto puede indicar…', ['un sesgo', 'una metáfora', 'una rima'], 'Es una forma de **sesgo**.'),
        sc(`${informativo}\n\n¿Cuál es la idea global del texto?`, ['Colombia busca diversificar su energía, pero enfrenta obstáculos.', 'Las hidroeléctricas deben cerrarse.', 'El viento es peligroso.'], 'Integra el **problema, la respuesta y los obstáculos**.'),
      ],
    },
    {
      key: 'textos-discontinuos',
      title: 'Textos discontinuos',
      lessons: [
        {
          key: 'interpretar-datos',
          title: 'Interpretar tablas y gráficas',
          md: `## Leer los datos… y sus límites

${discontinuo}

- 28 % no leyó ningún libro por gusto; 41 % leyó 1 o 2.
- **69 %** leyó 2 libros o menos (28 + 41).
- Solo el **31 %** leyó 3 o más.

Pero ojo con la **nota**: solo tres colegios urbanos de una ciudad. No se puede generalizar a todo el país ni a zonas rurales.`,
          items: [
            sc(`${discontinuo}\n\n¿Qué porcentaje leyó al menos un libro por gusto?`, ['72 %', '28 %', '41 %'], '100 − 28 = **72 %**.'),
            sc(`${discontinuo}\n\n¿Cuántos estudiantes, aproximadamente, leyeron más de 5 libros?`, ['27', '9', '90'], '9 % de 300 = **27**.'),
            sc(`${discontinuo}\n\n¿Qué conclusión se apoya en los datos?`, ['La mayoría de los encuestados leyó dos libros o menos por gusto.', 'Los jóvenes colombianos no leen.', 'Los estudiantes rurales leen más.'], '69 % leyó 2 o menos. Las demás **generalizan** más allá de la muestra.'),
            sc(`${discontinuo}\n\n¿Por qué no se puede concluir sobre todos los estudiantes del país?`, ['Porque la muestra es de tres colegios urbanos de una ciudad.', 'Porque la tabla tiene cuatro filas.', 'Porque los porcentajes suman 100.'], 'La **nota** limita el alcance.'),
            tf(`${discontinuo}\n\nMás de la mitad de los estudiantes leyó 3 o más libros.`, false, 'Solo el **31 %** (22 + 9).'),
          ],
        },
        {
          key: 'formatos-mixtos',
          title: 'Formatos mixtos',
          md: `## Infografías, afiches, cómics y formularios

En Saber 11 aparecen textos **discontinuos** (tablas, gráficas, mapas, infografías) y **mixtos** (combinan texto e imagen, como cómics o afiches).

Estrategia:
1. Identifica el **propósito** y el **emisor** (¿una campaña?, ¿una entidad?).
2. Relaciona **imagen y texto**: ¿se complementan o se contradicen?
3. Revisa **escalas, unidades y notas** al pie.
4. No concluyas **más** de lo que muestran los datos.`,
          items: [
            sc('Un afiche muestra un pulmón negro y la frase "Cada cigarrillo cuenta". ¿Qué relación tienen imagen y texto?', ['Se complementan para advertir sobre el daño de fumar.', 'Se contradicen.', 'No tienen relación.'], 'La imagen refuerza el **mensaje de advertencia**.'),
            sc('Una gráfica muestra que las ventas subieron "200 %", pero el eje empieza en 95. ¿Qué debe hacer el lector?', ['Revisar la escala, porque puede exagerar el cambio.', 'Creer que el cambio es enorme.', 'Ignorar el eje.'], 'Las **escalas** pueden engañar.'),
            sc('¿Qué es un texto mixto?', ['Uno que combina texto e imagen, como un cómic.', 'Uno escrito en dos idiomas.', 'Uno sin título.'], 'Combina **lenguaje verbal y visual**.'),
            tf('Las notas al pie de una tabla pueden limitar las conclusiones posibles.', true, 'Como en la encuesta de lectura.'),
            ord('Ordena una estrategia para leer un texto discontinuo.', ['Identificar propósito y emisor', 'Relacionar imagen y texto', 'Revisar escalas y notas', 'Sacar conclusiones apoyadas en los datos'], 'Así se evita concluir de más.'),
          ],
        },
      ],
      quiz: [
        sc(`${discontinuo}\n\n¿Qué grupo es el más numeroso?`, ['1 o 2 libros', 'Ninguno', 'Más de 5'], 'Con **41 %**.'),
        sc(`${discontinuo}\n\n¿Cuántos estudiantes no leyeron ningún libro por gusto?`, ['84', '28', '120'], '28 % de 300 = **84**.'),
        tf('Un texto discontinuo se puede leer de forma no lineal.', true, 'Se recorre **por partes**.'),
        sc('¿Cuál es un error frecuente al leer gráficas?', ['Concluir más de lo que muestran los datos.', 'Leer el título.', 'Mirar las unidades.'], 'Hay que limitarse a **lo que muestran**.'),
        sc('¿Qué tipo de texto es una infografía?', ['Discontinuo o mixto', 'Continuo literario', 'Dramático'], 'Combina formatos: **discontinuo/mixto**.'),
      ],
    },
    {
      key: 'textos-en-dialogo',
      title: 'Comparar textos y evaluar argumentos',
      lessons: [
        {
          key: 'dos-posturas',
          title: 'Dos textos, dos posturas',
          md: `## Comparar argumentos

${debate}

- **Coinciden**: el celular afecta la clase.
- **Difieren**: A propone **prohibir**; B propone **formar**.
- **Tipo de argumento**: A apela a **estudios**; B a una **alternativa pedagógica**.

Pregunta frecuente: *¿Qué afirmación aceptarían ambos autores?*`,
          items: [
            sc(`${debate}\n\n¿En qué coinciden ambos textos?`, ['El uso del celular en clase es un problema que requiere alguna medida.', 'Hay que prohibir todos los aparatos.', 'El celular no afecta la atención.'], 'Ambos reconocen un **problema**; difieren en la solución.'),
            sc(`${debate}\n\n¿Qué propone el texto B?`, ['Formación digital para usar el celular con criterio.', 'Prohibir el celular.', 'Eliminar las clases.'], 'B propone **formación digital**.'),
            sc(`${debate}\n\n¿Qué palabra del texto A muestra una postura absoluta?`, ['"única"', '"clase"', '"estudios"'], 'Decir que es "la **única** forma" es una afirmación absoluta.'),
            sc(`${debate}\n\n¿Qué debilidad tiene el texto A?`, ['Presenta la prohibición como la única opción (falso dilema).', 'No menciona el celular.', 'Es demasiado largo.'], 'Descarta otras alternativas: **falso dilema**.'),
            tf(`${debate}\n\nEl texto B rechaza que el celular pueda tener usos educativos.`, false, 'Dice que **puede ser una herramienta de aprendizaje**.'),
          ],
        },
        {
          key: 'validez-y-sesgos',
          title: 'Validez, supuestos y sesgos',
          md: `## La reflexión final

Para evaluar un argumento:

| Pregunta | Qué detecta |
|---|---|
| ¿La conclusión se sigue de las premisas? | **validez** |
| ¿Qué se da por sentado? | **supuestos** |
| ¿Qué se omite o exagera? | **sesgos** |
| ¿Hay errores de razonamiento? | **falacias** |

Recuerda: en Saber 11 la respuesta correcta es la **mejor sustentada en el texto**, no la que coincide con tu opinión.`,
          items: [
            sc(`${debate}\n\n¿Qué supuesto tiene el texto B?`, ['Que los estudiantes pueden aprender a usar el celular con criterio.', 'Que el celular no existe.', 'Que los estudios son falsos.'], 'B supone que **la formación funciona**.'),
            sc('"Como el ministro lo dijo, debe ser cierto." ¿Qué problema tiene?', ['Apela a la autoridad sin dar razones.', 'Es un dato verificable.', 'Es una metáfora.'], 'Es una **falacia de autoridad** si no hay razones.'),
            sc('Una conclusión es válida cuando…', ['se sigue lógicamente de las premisas.', 'coincide con mi opinión.', 'es la más larga.'], 'La validez depende de la **relación lógica**.'),
            mc('¿Cuáles son preguntas para evaluar un argumento? (marca todas)', ['¿Qué supuestos tiene?', '¿La conclusión se sigue de las premisas?'], ['¿Tiene rima?', '¿Cuántas palabras usa?'], 'Las otras no evalúan el **razonamiento**.'),
            tf('En la prueba, la respuesta correcta es la mejor sustentada en el texto.', true, 'Es la **regla de oro** de Lectura Crítica.'),
          ],
        },
      ],
      quiz: [
        sc(`${debate}\n\n¿Qué tipo de argumento usa el texto A?`, ['Apela a estudios', 'Apela a una anécdota personal', 'Usa una metáfora'], '"Los estudios muestran…": **evidencia**.'),
        sc('"O prohibimos el celular o los estudiantes nunca aprenderán." Esto es…', ['un falso dilema', 'una analogía válida', 'un dato'], 'Reduce todo a dos opciones: **falso dilema**.'),
        sc('Lo que un autor da por cierto sin decirlo es un…', ['supuesto', 'título', 'verso'], 'Es un **supuesto**.'),
        tf('Dos textos pueden coincidir en el diagnóstico y diferir en la solución.', true, 'Como los textos A y B.'),
        sc('Ante dos textos opuestos, una pregunta típica de Saber 11 es…', ['¿Qué afirmación aceptarían ambos autores?', '¿Cuál es más largo?', '¿Cuál tiene más comas?'], 'Busca **coincidencias** entre posturas.'),
      ],
    },
  ],
  final: [
    sc(`${literario}\n\n¿Qué representa la torre que asoma sobre el agua?`, ['La memoria de un pueblo que no desaparece del todo', 'Un faro para lanchas', 'Una construcción nueva'], 'Es un **símbolo** de la memoria.'),
    sc(`${literario}\n\n¿Por qué la madre no se llevó las fotos?`, ['Creía que los recuerdos debían quedarse donde se vivieron.', 'No tenía espacio.', 'Las fotos estaban mojadas.'], 'Lo dice su frase sobre **las cosas que uno ama**.'),
    sc(`${filosofico}\n\n¿Qué relación establece el texto entre conocimiento y libertad?`, ['A mayor comprensión de las causas, mayor libertad.', 'Son opuestos.', 'No tienen relación.'], 'Es la **tesis** del texto.'),
    sc(`${filosofico}\n\nLa pregunta "¿soy libre al seguirlos?" es…`, ['una pregunta retórica que cuestiona la idea común de libertad.', 'una pregunta de encuesta.', 'una instrucción.'], 'Busca **hacer reflexionar**.'),
    sc(`${informativo}\n\n¿Qué porcentaje de la energía eléctrica proviene de hidroeléctricas?`, ['Cerca del 65 %', 'Cerca del 20 %', 'El 100 %'], '**Cerca del 65 %**.'),
    sc(`${informativo}\n\n¿Por qué es costoso el fenómeno de El Niño para el sistema eléctrico?`, ['Obliga a usar plantas térmicas más costosas.', 'Destruye los parques solares.', 'Aumenta las lluvias.'], 'Bajan los embalses y **se encienden térmicas**.'),
    sc(`${discontinuo}\n\n¿Qué porcentaje leyó de 3 a 5 libros?`, ['22 %', '41 %', '9 %'], '**22 %**.'),
    sc(`${discontinuo}\n\n¿Qué conclusión NO se puede sacar?`, ['Los estudiantes rurales leen menos que los urbanos.', 'El 28 % no leyó ningún libro por gusto.', 'El grupo más grande leyó 1 o 2 libros.'], 'La encuesta **no incluyó** estudiantes rurales.'),
    sc(`${debate}\n\n¿Qué afirmación aceptarían ambos autores?`, ['El celular puede afectar la atención en clase si no se regula su uso.', 'El celular debe prohibirse siempre.', 'El celular no tiene ningún efecto.'], 'Ambos reconocen un **problema de atención**.'),
    sc('¿Qué competencia evalúa preguntar por el significado de una expresión en su contexto?', ['Contenidos locales', 'Reflexión y evaluación', 'Sentido global'], 'Es **contenido local**.'),
    sc('¿Qué competencia evalúa preguntar por la validez de un argumento?', ['Reflexión y evaluación', 'Contenidos locales', 'Ninguna'], 'Es **reflexión y evaluación**.'),
    sc('Un texto que solo presenta datos favorables a una empresa probablemente tiene…', ['un sesgo', 'una rima', 'un narrador omnisciente'], 'Selecciona información: **sesgo**.'),
    mc('¿Qué tipos de texto aparecen en la prueba de Lectura Crítica? (marca todos)', ['Literarios', 'Filosóficos', 'Discontinuos'], ['Recetas de cocina exclusivamente'], 'La prueba incluye **continuos y discontinuos**, literarios e informativos.'),
    match('Une cada competencia con una pregunta típica.', [['Contenidos locales', '¿Qué significa esta palabra en el párrafo?'], ['Sentido global', '¿Qué función cumple el tercer párrafo?'], ['Reflexión y evaluación', '¿Qué supuesto tiene el autor?']], 'Las tres competencias de la prueba.'),
    tf('Una respuesta que coincide con mi opinión es correcta aunque el texto no la sustente.', false, 'Manda el **texto**, no la opinión personal.'),
    ord('Ordena el análisis de un texto argumentativo.', ['Identificar el problema', 'Identificar la tesis', 'Analizar los argumentos', 'Evaluar supuestos y validez'], 'De la comprensión a la evaluación.'),
  ],
}
