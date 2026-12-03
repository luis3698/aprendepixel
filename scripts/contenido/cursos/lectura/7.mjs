import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const columna = `> **Uniformes: ¿igualdad o imposición?**
>
> Cada año vuelve la discusión sobre el uniforme escolar. Quienes lo defienden afirman que reduce las diferencias económicas entre estudiantes, porque todos se visten igual. Sin embargo, esta idea olvida que el uniforme también cuesta: una familia con tres hijos puede gastar más de medio salario mínimo cada enero. Además, la identidad se construye también a través de la forma de vestir. Propongo, entonces, una solución intermedia: uniforme solo para actividades oficiales y libertad, con normas básicas, el resto de los días.
>
> *Columna de opinión, periódico escolar "La Voz del Patio"*`

const aviso = `> **¡Llegó Brillo Max!**
>
> ¿Tus zapatos se ven viejos? Con **Brillo Max** lucirán como nuevos en segundos. ⭐ *El 9 de cada 10 deportistas lo prefieren.* ⭐ No dejes que te miren raro: **¡sé el primero en brillar!** Disponible en todas las tiendas.`

const cuento = `> El viejo Ramiro llevaba cuarenta años arreglando relojes en la misma esquina de Popayán. Una tarde, una niña le llevó un reloj de bolsillo sin manecillas. "Era de mi abuelo", dijo. Ramiro lo abrió, miró sus engranajes oxidados y supo que no tenía arreglo. Aun así, trabajó toda la noche. Al día siguiente, el reloj no marcaba la hora, pero sonaba: tic, tac, tic, tac. La niña lo acercó a su oído y lloró de alegría. "Suena como cuando él me cargaba", susurró.`

export default {
  tema: 'Argumentar y analizar medios',
  summary: 'Géneros literarios, texto argumentativo (tesis, argumentos, contraargumentos), publicidad y medios, cohesión textual y signos de puntuación para 7.º.',
  description: 'Un curso para **7.º** que diferencia los géneros literarios, analiza cómo se construye un **argumento**, lee críticamente la **publicidad** y los medios, y practica la cohesión y la puntuación para escribir textos claros.',
  c: 'LC-3',
  objectives: ['Distinguir los géneros narrativo, lírico y dramático.', 'Identificar tesis, argumentos y contraargumentos.', 'Analizar estrategias de la publicidad.', 'Reconocer mecanismos de cohesión.', 'Usar punto y coma, dos puntos y comillas.'],
  glossary: [['tesis', 'Idea central que defiende un texto argumentativo.'], ['contraargumento', 'Argumento contrario a la tesis que el autor presenta para refutarlo.'], ['cohesión', 'Conexión entre las partes de un texto mediante conectores, sinónimos y pronombres.'], ['género dramático', 'Obras escritas para ser representadas, con diálogos y acotaciones.']],
  modules: [
    {
      key: 'generos-literarios',
      title: 'Géneros literarios',
      lessons: [
        {
          key: 'tres-generos',
          title: 'Narrativo, lírico y dramático',
          md: `## Tres grandes familias

| Género | Qué hace | Formas |
|---|---|---|
| **Narrativo** | Cuenta una historia con narrador | cuento, novela, fábula, leyenda |
| **Lírico** | Expresa sentimientos y emociones | poema, canción, oda |
| **Dramático** | Se escribe para representarse | obra de teatro, sainete |

${cuento}`,
          items: [
            sc(`${cuento}\n\n¿A qué género pertenece este texto?`, ['Narrativo', 'Lírico', 'Dramático'], 'Tiene narrador, personajes y una historia: **narrativo**.'),
            sc('Un texto escrito en diálogos con acotaciones como "(Entra Pedro, enojado)" pertenece al género…', ['dramático', 'lírico', 'narrativo'], 'Las **acotaciones** y diálogos son propios del teatro.'),
            sc('Un poema que expresa la tristeza de despedirse de un amigo es del género…', ['lírico', 'dramático', 'narrativo'], 'Expresa sentimientos: **lírico**.'),
            sc(`${cuento}\n\n¿Qué tipo de narrador tiene el cuento?`, ['Omnisciente', 'Protagonista', 'Testigo'], 'Narra en tercera persona y conoce lo que Ramiro "supo": **omnisciente**.'),
            tf('Las acotaciones son indicaciones para los actores sobre gestos, movimientos o escenario.', true, 'Así se usan en el **género dramático**.'),
          ],
        },
        {
          key: 'interpretar-un-cuento',
          title: 'Interpretar un cuento',
          md: `## Más allá de la trama

Interpretar es descubrir el **sentido** de un texto:

1. **Tema**: ¿de qué trata en el fondo? (amor, pérdida, memoria, justicia…)
2. **Símbolos**: objetos que representan algo más.
3. **Final**: ¿qué cambia en los personajes?

En el cuento de Ramiro, el reloj no marca la hora pero **suena**: representa el **recuerdo** del abuelo. El tema es la memoria y el afecto.`,
          items: [
            sc(`${cuento}\n\n¿Qué representa el reloj para la niña?`, ['El recuerdo de su abuelo', 'Un objeto de valor económico', 'Un regalo de Ramiro'], 'Dice: "Suena como cuando **él me cargaba**".'),
            sc(`${cuento}\n\n¿Cuál es el tema principal?`, ['La memoria y el afecto', 'La puntualidad', 'El comercio de relojes'], 'El reloj conecta a la niña con el **recuerdo** de su abuelo.'),
            sc(`${cuento}\n\n¿Por qué Ramiro trabajó toda la noche si sabía que el reloj no tenía arreglo?`, ['Porque entendió lo que el reloj significaba para la niña.', 'Porque quería cobrar más.', 'Porque no tenía otros clientes.'], 'Ramiro comprende el **valor afectivo** del objeto.'),
            tf(`${cuento}\n\nAl final el reloj vuelve a marcar la hora correctamente.`, false, 'El texto dice que **no marcaba la hora, pero sonaba**.'),
            sc(`${cuento}\n\n"Tic, tac, tic, tac" es un ejemplo de…`, ['onomatopeya', 'hipérbole', 'metáfora'], 'Imita el sonido del reloj: **onomatopeya**.'),
          ],
        },
      ],
      quiz: [
        match('Une cada texto con su género.', [['Novela', 'narrativo'], ['Oda', 'lírico'], ['Obra de teatro', 'dramático']], 'Cada forma pertenece a un género.'),
        sc('¿Qué género se escribe para ser representado?', ['Dramático', 'Lírico', 'Narrativo'], 'El **dramático**.'),
        sc(`${cuento}\n\n¿Dónde trabajaba Ramiro?`, ['En una esquina de Popayán', 'En Cartagena', 'En una fábrica'], 'En **la misma esquina de Popayán**.'),
        tf('El tema de un cuento puede ser distinto de lo que literalmente pasa en la trama.', true, 'La trama es lo que pasa; el **tema** es el sentido profundo.'),
      ],
    },
    {
      key: 'texto-argumentativo',
      title: 'El texto argumentativo',
      lessons: [
        {
          key: 'tesis-y-argumentos',
          title: 'Tesis y argumentos',
          md: `## Estructura de la argumentación

1. **Tesis**: la postura del autor.
2. **Argumentos**: razones que la apoyan (datos, ejemplos, autoridad, experiencia).
3. **Contraargumento**: una idea contraria que el autor reconoce… y **refuta**.
4. **Conclusión** o propuesta.

${columna}`,
          items: [
            sc(`${columna}\n\n¿Cuál es la tesis del autor?`, ['Se necesita una solución intermedia: uniforme solo en actividades oficiales.', 'El uniforme debe ser obligatorio siempre.', 'Los estudiantes no deben ir al colegio.'], 'La propuesta final resume su postura: **una solución intermedia**.'),
            sc(`${columna}\n\n¿Cuál es el contraargumento que el autor refuta?`, ['El uniforme reduce las diferencias económicas.', 'El uniforme cuesta mucho.', 'La identidad se construye con la ropa.'], 'Lo presenta como lo que "**quienes lo defienden afirman**" y luego lo refuta.'),
            mc(`${columna}\n\n¿Qué argumentos usa el autor? (marca todos)`, ['El uniforme es costoso para las familias.', 'La forma de vestir también construye identidad.'], ['Los uniformes son feos.', 'Los profesores no usan uniforme.'], 'Esos dos argumentos aparecen en el texto.'),
            sc(`${columna}\n\n¿Qué función cumple "Sin embargo" en el texto?`, ['Introduce la refutación del contraargumento.', 'Suma un ejemplo.', 'Cierra el texto.'], '**Sin embargo** marca el contraste con la idea anterior.'),
            tf(`${columna}\n\nEl texto es una columna de opinión.`, true, 'Al final dice que es una **columna de opinión**.'),
          ],
        },
        {
          key: 'tipos-de-argumento',
          title: 'Tipos de argumentos',
          md: `## ¿Con qué se apoya una idea?

| Tipo | Ejemplo |
|---|---|
| **Datos** | "Una familia puede gastar medio salario mínimo en uniformes." |
| **Ejemplo** | "En mi colegio, tres compañeros no pudieron comprarlo." |
| **Autoridad** | "La UNESCO recomienda…" |
| **Causa–efecto** | "Si el uniforme es caro, algunas familias se endeudan." |
| **Analogía** | "Exigir uniforme caro es como cobrar la entrada a una escuela pública." |

Un argumento es más fuerte si es **verificable** y **pertinente**.`,
          items: [
            ...deParejas((a) => `¿Qué tipo de argumento es: "${a}"?`, [['Según el DANE, el 40 % de los hogares tiene un solo computador', 'Datos'], ['El Ministerio de Salud recomienda dormir al menos 8 horas', 'Autoridad'], ['Si no reciclamos, los rellenos sanitarios se llenarán', 'Causa–efecto'], ['Leer es como entrenar un músculo: entre más lo haces, más fuerte es', 'Analogía']], (a, t) => `Es un argumento de **${t.toLowerCase()}**.`),
            tf('Un argumento basado en datos verificables suele ser más sólido que uno basado en gustos personales.', true, 'Los datos verificables se pueden **comprobar**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se llama la postura que defiende un texto argumentativo?', ['Tesis', 'Acotación', 'Moraleja'], 'Es la **tesis**.'),
        sc('"Es como poner a un pez a trepar árboles" es un argumento por…', ['analogía', 'autoridad', 'datos'], 'Compara dos situaciones: **analogía**.'),
        sc('¿Qué hace un autor con un contraargumento?', ['Lo presenta y lo refuta.', 'Lo esconde.', 'Lo usa como título.'], 'Lo reconoce y lo **refuta** para fortalecer su tesis.'),
        tf('La conclusión de un texto argumentativo puede incluir una propuesta.', true, 'Como en la columna sobre uniformes.'),
      ],
    },
    {
      key: 'medios-y-publicidad',
      title: 'Medios y publicidad',
      lessons: [
        {
          key: 'estrategias-publicitarias',
          title: 'Estrategias de la publicidad',
          md: `## ¿Cómo nos convencen?

La publicidad busca que compremos algo o adoptemos una idea. Algunas estrategias:

- **Apelar a emociones** (miedo, deseo, orgullo): *"No dejes que te miren raro."*
- **Datos difíciles de comprobar**: *"9 de cada 10…"* ¿quién lo midió?
- **Urgencia**: *"¡Solo hoy!"*
- **Imperativos**: *"¡Compra!", "¡Sé el primero!"*
- **Asociar** el producto con éxito o felicidad.

${aviso}`,
          items: [
            sc(`${aviso}\n\n¿Qué emoción explota la frase "No dejes que te miren raro"?`, ['El miedo al rechazo', 'La alegría', 'La curiosidad científica'], 'Apela al **temor a ser rechazado**.'),
            sc(`${aviso}\n\n¿Qué problema tiene el dato "9 de cada 10 deportistas lo prefieren"?`, ['No dice quién lo midió ni cómo.', 'Es demasiado preciso.', 'Habla de zapatos.'], 'No tiene **fuente verificable**.'),
            sc(`${aviso}\n\n¿Cuál es la intención del texto?`, ['Convencer de comprar un producto', 'Informar una noticia', 'Enseñar a limpiar zapatos'], 'Es publicidad: busca **vender**.'),
            mc(`${aviso}\n\n¿Qué estrategias usa el aviso? (marca todas)`, ['Verbos en imperativo', 'Apelar a emociones', 'Datos sin fuente'], ['Citar un estudio científico con su fuente'], 'Usa imperativos ("¡sé el primero!"), emociones y un dato sin fuente.'),
            tf('Un lector crítico se pregunta quién produce un mensaje y qué gana con él.', true, 'Esa es la base de la **lectura crítica de medios**.'),
          ],
        },
        {
          key: 'informacion-confiable',
          title: '¿Es confiable esta información?',
          md: `## Verificar antes de compartir

Ante una noticia en redes, revisa:

1. **Fuente**: ¿es un medio reconocido o una cuenta desconocida?
2. **Fecha**: ¿es actual?
3. **Autor**: ¿quién lo escribió?
4. **Evidencia**: ¿cita datos, documentos o expertos?
5. **Otros medios**: ¿otros lo confirman?

Los títulos alarmistas en MAYÚSCULAS y con muchos signos de exclamación son una señal de alerta.`,
          items: [
            sc('¿Cuál es una señal de que una noticia puede ser falsa?', ['Un título alarmista sin fuente ni autor.', 'Que la publique un medio reconocido con autor.', 'Que tenga fecha.'], 'La **falta de fuente y el alarmismo** son señales de alerta.'),
            ord('Ordena los pasos para verificar una noticia.', ['Revisar la fuente', 'Revisar la fecha y el autor', 'Buscar la evidencia', 'Comparar con otros medios'], 'Un orden útil para verificar.'),
            sc('Una cadena de WhatsApp dice "¡¡URGENTE!! El agua de limón cura todas las enfermedades". ¿Qué debes hacer?', ['Buscar fuentes confiables antes de creerlo o compartirlo.', 'Compartirla de inmediato.', 'Creerla porque la envió un familiar.'], 'Primero **verifica** en fuentes confiables.'),
            tf('Si muchas personas comparten una noticia, eso prueba que es verdadera.', false, 'La popularidad **no prueba** que algo sea cierto.'),
            sc('¿Qué fuente es más confiable para un dato sobre población en Colombia?', ['El DANE', 'Un meme', 'Un comentario anónimo'], 'El **DANE** es la entidad oficial de estadísticas.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué busca principalmente la publicidad?', ['Persuadir', 'Narrar', 'Expresar sentimientos'], 'Busca **persuadir** (convencer).'),
        sc('"¡Últimas unidades, solo por hoy!" es una estrategia de…', ['urgencia', 'autoridad', 'analogía'], 'Presiona a decidir rápido: **urgencia**.'),
        tf('Una información sin autor, sin fecha y sin fuente debe verificarse antes de compartirse.', true, 'Así se evita difundir **noticias falsas**.'),
        sc('¿Qué debe hacer un lector crítico ante un anuncio?', ['Preguntarse qué quiere lograr y si sus datos son verificables.', 'Creer todo lo que dice.', 'Ignorar las imágenes.'], 'Analiza **intención y evidencia**.'),
      ],
    },
    {
      key: 'cohesion-y-puntuacion',
      title: 'Cohesión y puntuación',
      lessons: [
        {
          key: 'cohesion',
          title: 'Un texto bien conectado',
          md: `## Mecanismos de cohesión

- **Conectores**: además, sin embargo, por lo tanto, en conclusión.
- **Sinónimos** para no repetir: *el colibrí… esta pequeña ave…*
- **Pronombres**: *Ramiro abrió el reloj. **Lo** miró con cuidado.*
- **Elipsis** (omitir lo que se entiende): *Ana trajo pan y Luis, (trajo) leche.*

Sin cohesión, un texto parece una lista de frases sueltas.`,
          items: [
            sc('En "Los páramos producen agua. **Estos ecosistemas** están amenazados", ¿qué mecanismo se usa?', ['Sinónimo o expresión equivalente', 'Onomatopeya', 'Hipérbole'], '"Estos ecosistemas" reemplaza a "los páramos": **sinónimo/expresión equivalente**.'),
            sc('En "Compré un libro y **lo** leí en dos días", ¿a qué se refiere "lo"?', ['Al libro', 'A los días', 'A quien compró'], '"Lo" reemplaza a **el libro**.'),
            sc('Completa con el conector adecuado: "Llovió toda la noche; ___, el río creció."', ['por lo tanto', 'sin embargo', 'por ejemplo'], 'Es una consecuencia: **por lo tanto**.'),
            sc('Completa: "El plan era bueno; ___, nadie lo apoyó."', ['sin embargo', 'por lo tanto', 'además'], 'Hay oposición: **sin embargo**.'),
            tf('La cohesión ayuda a que un texto no repita las mismas palabras una y otra vez.', true, 'Los sinónimos y pronombres evitan **repeticiones**.'),
          ],
        },
        {
          key: 'signos-de-puntuacion',
          title: 'Punto y coma, dos puntos y comillas',
          md: `## Más allá de la coma

- **Punto y coma (;)**: separa oraciones muy relacionadas o elementos largos de una enumeración. *Unos estudiaban; otros, jugaban.*
- **Dos puntos (:)**: antes de una enumeración, una cita o una explicación. *Traje tres cosas: agua, pan y fruta.*
- **Comillas (" ")**: para citar palabras textuales o marcar un uso especial. *La niña dijo: "Suena como él".*
- **Puntos suspensivos (…)**: dejan una idea abierta o muestran duda.`,
          items: [
            sc('¿Dónde van los dos puntos? "Necesito tres cosas___ papel, tijeras y pegante."', ['Después de "cosas"', 'Después de "papel"', 'Al final'], 'Antes de la enumeración: "tres cosas**:** papel…"'),
            sc('¿Para qué sirven las comillas en: Ramiro dijo: "No tiene arreglo"?', ['Para citar palabras textuales', 'Para separar una enumeración', 'Para hacer una pregunta'], 'Indican las **palabras exactas** de alguien.'),
            sc('¿Qué signo separa estas oraciones relacionadas? "Unos llegaron temprano___ otros, tarde."', ['Punto y coma', 'Dos puntos', 'Comillas'], 'Oraciones muy relacionadas: **punto y coma**.'),
            tf('Los puntos suspensivos pueden indicar duda o una idea sin terminar.', true, 'Ese es uno de sus usos.'),
            match('Une cada signo con su uso.', [['Dos puntos', 'antes de una enumeración'], ['Comillas', 'citar palabras textuales'], ['Punto y coma', 'separar oraciones relacionadas']], 'Cada signo tiene funciones propias.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué mecanismo de cohesión hay en "Mi hermana llegó. **Ella** trajo flores"?', ['Pronombre', 'Conector', 'Onomatopeya'], '"Ella" reemplaza a "mi hermana": **pronombre**.'),
        sc('¿Qué signo va antes de una cita textual?', ['Dos puntos', 'Punto y coma', 'Coma'], 'Se escriben **dos puntos** y luego la cita entre comillas.'),
        sc('¿Cuál conector expresa conclusión?', ['En conclusión', 'Por ejemplo', 'Sin embargo'], '**En conclusión** cierra un texto.'),
        tf('Un texto sin conectores puede perder claridad.', true, 'Los conectores muestran **cómo se relacionan** las ideas.'),
      ],
    },
  ],
  final: [
    sc('¿Qué género expresa sentimientos y emociones del autor?', ['Lírico', 'Dramático', 'Narrativo'], 'El género **lírico**.'),
    sc(`${cuento}\n\n¿Cuál es el clímax (momento de mayor emoción) del cuento?`, ['Cuando la niña escucha el reloj y llora de alegría.', 'Cuando Ramiro abre el taller.', 'Cuando la niña llega a Popayán.'], 'El momento más intenso es cuando **escucha el reloj**.'),
    sc(`${columna}\n\n¿Qué tipo de argumento es "una familia con tres hijos puede gastar más de medio salario mínimo"?`, ['De datos o ejemplo concreto', 'De autoridad', 'Analogía'], 'Usa una **cifra concreta**.'),
    sc(`${columna}\n\n¿Qué propone el autor al final?`, ['Uniforme solo para actividades oficiales y libertad con normas el resto de días.', 'Eliminar los colegios.', 'Uniformes más caros.'], 'Es su **propuesta intermedia**.'),
    sc('¿Qué es un contraargumento?', ['Una idea contraria a la tesis que el autor refuta.', 'El título del texto.', 'Un argumento repetido.'], 'Es la **objeción** que el autor reconoce y responde.'),
    sc(`${aviso}\n\n¿Qué recurso usa la frase "¡sé el primero en brillar!"?`, ['Imperativo y apelación al deseo de destacar', 'Un dato científico', 'Una cita de autoridad verificable'], 'Da una orden y apela al **deseo de destacar**.'),
    sc('¿Cuál es una buena práctica ante una noticia dudosa?', ['Contrastarla con otros medios confiables.', 'Compartirla para que otros decidan.', 'Creerla si tiene muchas reacciones.'], '**Contrastar** con fuentes confiables.'),
    sc('En "Laura perdió su lápiz, pero **lo** encontró", ¿qué mecanismo de cohesión es "lo"?', ['Pronombre', 'Sinónimo', 'Elipsis'], '"Lo" sustituye a "su lápiz": **pronombre**.'),
    sc('¿Qué signo de puntuación falta? "El profesor dijo___ mañana hay examen."', ['Dos puntos y comillas', 'Punto y coma', 'Puntos suspensivos'], 'Para una cita textual: **dos puntos y comillas**: dijo: "Mañana hay examen".'),
    mc('¿Cuáles son mecanismos de cohesión? (marca todos)', ['Conectores', 'Pronombres', 'Sinónimos'], ['Rima', 'Acotaciones'], 'Conectores, pronombres y sinónimos **unen** las partes del texto.'),
    tf('El género dramático usa acotaciones.', true, 'Las **acotaciones** orientan la representación.'),
    ord('Ordena la estructura típica de un texto argumentativo.', ['Tesis', 'Argumentos', 'Contraargumento y refutación', 'Conclusión'], 'Así se construye un texto argumentativo.'),
  ],
}
