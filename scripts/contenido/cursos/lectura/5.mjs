import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const opinion = `> **¿Celulares en el descanso?**
>
> En mi colegio se discute si los estudiantes pueden usar el celular en el descanso. Yo creo que no deberían permitirlo. En primer lugar, el descanso es el único momento del día para jugar y hablar con los amigos cara a cara. En segundo lugar, varios estudios muestran que pasar muchas horas frente a una pantalla afecta el sueño y la atención. Por último, si algunos tienen celular y otros no, se pueden presentar burlas o robos. Por estas razones, pienso que el descanso debe ser un tiempo sin pantallas.
>
> *Daniela, grado quinto*`

const infografia = `> **El agua en tu casa** (infografía)
>
> 🚿 Una ducha de 10 minutos gasta unos **100 litros**.
> 🪥 Dejar la llave abierta al cepillarse: **12 litros** por minuto.
> 🚽 Cada descarga del sanitario: entre **6 y 12 litros**.
>
> **Consejo**: cierra la llave mientras te enjabonas y báñate en 5 minutos. ¡Puedes ahorrar la mitad!`

const poema = `> **Canción del árbol**
>
> El árbol es un abuelo
> que cuenta historias al viento,
> sus brazos tocan el cielo,
> sus raíces, el silencio.
>
> Las hojas son mariposas
> que no se quieren marchar;
> la sombra, una manta fresca
> para el que quiere soñar.`

export default {
  tema: 'Opinar, informar y crear',
  summary: 'Textos de opinión, noticias y reportajes, infografías, lenguaje figurado en poemas, inferencias y tilde diacrítica para 5.º.',
  description: 'Un curso para **5.º** que aprende a distinguir **hechos de opiniones**, a leer textos que combinan imágenes y datos, a descubrir lo que un texto dice sin decirlo (inferencias) y a disfrutar el lenguaje figurado de la poesía.',
  c: 'LC-2',
  objectives: ['Identificar la opinión y los argumentos de un texto.', 'Diferenciar hechos de opiniones.', 'Leer infografías y relacionar sus partes.', 'Reconocer comparaciones, metáforas y personificaciones.', 'Hacer inferencias y usar la tilde diacrítica.'],
  glossary: [['argumento', 'Razón que apoya una opinión.'], ['inferencia', 'Conclusión que se saca a partir de pistas del texto.'], ['metáfora', 'Figura que nombra una cosa con el nombre de otra por su parecido: "tus ojos son luceros".'], ['tilde diacrítica', 'Tilde que distingue palabras que se escriben igual: él / el, tú / tu.']],
  modules: [
    {
      key: 'textos-de-opinion',
      title: 'Textos de opinión',
      lessons: [
        {
          key: 'opinion-y-argumentos',
          title: 'Opinión y argumentos',
          md: `## Decir lo que pienso… y por qué

Un **texto de opinión** presenta una postura (**tesis**) y la defiende con **argumentos**.

${opinion}

- **Opinión**: el descanso debe ser sin celulares.
- **Argumentos**: es tiempo para compartir; las pantallas afectan el sueño; evita burlas y robos.
- **Conectores** que ordenan: *en primer lugar, en segundo lugar, por último*.`,
          items: [
            sc(`${opinion}\n\n¿Cuál es la opinión de Daniela?`, ['El celular no debería permitirse en el descanso.', 'Todos deben tener celular.', 'El descanso debe ser más largo.'], 'Daniela dice: "**Yo creo que no deberían permitirlo**".'),
            mc(`${opinion}\n\n¿Cuáles son argumentos de Daniela? (marca todos)`, ['El descanso es para jugar y hablar cara a cara.', 'Las pantallas afectan el sueño y la atención.'], ['Los celulares son muy caros.', 'Los profesores también usan celular.'], 'Esas dos razones aparecen en el texto; las otras no.'),
            sc(`${opinion}\n\n¿Para qué usa Daniela "en primer lugar", "en segundo lugar" y "por último"?`, ['Para ordenar sus argumentos.', 'Para contar un cuento.', 'Para dar una receta.'], 'Son conectores que **ordenan** las razones.'),
            tf(`${opinion}\n\nEl texto busca convencer al lector.`, true, 'Un texto de opinión busca **convencer** con argumentos.'),
          ],
        },
        {
          key: 'hechos-y-opiniones',
          title: 'Hechos y opiniones',
          md: `## ¿Se puede comprobar?

- Un **hecho** se puede comprobar: *"El colegio tiene 500 estudiantes."*
- Una **opinión** es lo que alguien piensa o siente: *"El colegio es el más bonito."*

Pistas de opinión: *creo, pienso, me parece, el mejor, horrible, debería*.

> Las buenas opiniones se apoyan en hechos.`,
          items: [
            sc('¿Cuál es un **hecho**?', ['Bogotá es la capital de Colombia.', 'Bogotá es la ciudad más bonita.', 'Creo que en Bogotá hace demasiado frío.'], 'Se puede comprobar: **Bogotá es la capital**.'),
            sc('¿Cuál es una **opinión**?', ['El fútbol es el deporte más divertido.', 'Un partido de fútbol dura 90 minutos.', 'Cada equipo tiene 11 jugadores.'], '"El más divertido" depende de cada quien: es **opinión**.'),
            match('Clasifica cada frase.', [['El agua hierve a 100 °C al nivel del mar.', 'hecho'], ['La música de ahora es mejor.', 'opinión']], 'Lo que se comprueba es **hecho**; lo que se piensa, **opinión**.'),
            tf('La palabra "creo" suele indicar una opinión.', true, '"Creo" muestra lo que **alguien piensa**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se llaman las razones que apoyan una opinión?', ['Argumentos', 'Personajes', 'Versos'], 'Son los **argumentos**.'),
        sc('¿Cuál es un hecho?', ['Colombia tiene costas en dos océanos.', 'Colombia tiene la mejor comida.', 'El mar Caribe es el más hermoso.'], 'Se puede comprobar en un mapa: **es un hecho**.'),
        tf('Un texto de opinión no necesita argumentos.', false, 'Sin **argumentos**, una opinión no convence.'),
      ],
    },
    {
      key: 'textos-informativos',
      title: 'Textos informativos',
      lessons: [
        {
          key: 'noticia-y-reportaje',
          title: 'Noticia y reportaje',
          md: `## Dos formas de informar

| Noticia | Reportaje |
|---|---|
| Hecho reciente y puntual | Tema amplio, investigado a fondo |
| Breve | Extenso, con entrevistas y datos |
| Responde qué, quién, cuándo, dónde | Explica causas, consecuencias y opiniones de expertos |

Ejemplo: "Se inundó el barrio La Esperanza" es una **noticia**. "¿Por qué se inundan los barrios cada invierno?" sería un **reportaje**.`,
          items: [
            sc('"Ayer se inauguró la biblioteca del municipio" es un titular de…', ['noticia', 'reportaje', 'cuento'], 'Informa un hecho **reciente y puntual**: es noticia.'),
            sc('¿Qué caracteriza a un reportaje?', ['Investiga un tema a fondo con entrevistas y datos.', 'Tiene rima.', 'Termina con moraleja.'], 'El reportaje **profundiza** en un tema.'),
            tf('Las noticias y los reportajes deben basarse en hechos reales.', true, 'Ambos son textos **informativos**.'),
            sc('¿Qué parte de una noticia resume el hecho en una frase?', ['El titular', 'La firma', 'El párrafo final'], 'El **titular**.'),
          ],
        },
        {
          key: 'infografias',
          title: 'Infografías',
          md: `## Imagen + dato + texto

Una **infografía** explica un tema combinando íconos, números, textos cortos y colores.

${infografia}

Para leerla: mira el título, recorre cada bloque y busca la **relación** entre los datos y el consejo final.`,
          items: [
            sc(`${infografia}\n\n¿Cuánta agua gasta una ducha de 10 minutos?`, ['Unos 100 litros', '12 litros', '6 litros'], 'La infografía dice **unos 100 litros**.'),
            sc(`${infografia}\n\nSi dejas la llave abierta 3 minutos al cepillarte, ¿cuánta agua gastas?`, ['36 litros', '12 litros', '100 litros'], '12 litros × 3 minutos = **36 litros**.'),
            sc(`${infografia}\n\n¿Cuál es el propósito de la infografía?`, ['Invitar a ahorrar agua en casa.', 'Vender duchas.', 'Contar una leyenda.'], 'Termina con un **consejo para ahorrar**.'),
            tf(`${infografia}\n\nSegún la infografía, bañarse en 5 minutos en vez de 10 puede ahorrar la mitad del agua de la ducha.`, true, 'El consejo dice que **puedes ahorrar la mitad**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué texto combina íconos, datos y textos cortos?', ['La infografía', 'La fábula', 'El poema'], 'Es la **infografía**.'),
        sc('¿Qué texto profundiza en un tema con entrevistas?', ['El reportaje', 'El aviso', 'La receta'], 'El **reportaje**.'),
        sc(`${infografia}\n\n¿Cuánto gasta como mínimo una descarga del sanitario?`, ['6 litros', '12 litros', '100 litros'], 'Entre 6 y 12 litros: el mínimo es **6**.'),
      ],
    },
    {
      key: 'lenguaje-figurado',
      title: 'Poesía y lenguaje figurado',
      lessons: [
        {
          key: 'figuras-literarias',
          title: 'Comparación, metáfora y personificación',
          md: `## Decir las cosas de otra manera

- **Comparación (símil)**: une dos cosas con *como, cual, parece*. *"Sus ojos brillan **como** estrellas."*
- **Metáfora**: nombra una cosa con el nombre de otra, sin "como". *"Sus ojos **son** estrellas."*
- **Personificación**: da acciones humanas a cosas o animales. *"El viento **susurra** secretos."*

${poema}`,
          items: [
            ...deParejas((f) => `¿Qué figura literaria hay en: "${f}"?`, [['El árbol es un abuelo', 'Metáfora'], ['Corre como un rayo', 'Comparación'], ['La luna sonríe desde el cielo', 'Personificación']], (f, t) => `"${f}" es una **${t.toLowerCase()}**.`),
            sc(`${poema}\n\n¿Qué son las hojas en el poema?`, ['Mariposas', 'Mantas', 'Abuelos'], '"Las hojas son **mariposas**": es una metáfora.'),
          ],
        },
        {
          key: 'sentido-del-poema',
          title: 'El sentido del poema',
          md: `## ¿Qué quiere decir?

Un poema no se lee solo "al pie de la letra". Pregúntate:

1. ¿De qué habla? (tema)
2. ¿Qué sentimiento transmite? (alegría, nostalgia, admiración…)
3. ¿Qué imágenes usa y qué significan?

En *Canción del árbol*, el árbol es un **abuelo**: sabio, protector, lleno de historias. El poema transmite **cariño y admiración** por los árboles.`,
          items: [
            sc(`${poema}\n\n¿Qué sentimiento transmite el poema hacia el árbol?`, ['Admiración y cariño', 'Miedo', 'Enojo'], 'Lo compara con un abuelo y una manta fresca: **admiración y cariño**.'),
            sc(`${poema}\n\n¿Por qué el poeta dice que la sombra es "una manta fresca"?`, ['Porque protege y da descanso.', 'Porque la sombra es de tela.', 'Porque hace frío.'], 'La **sombra protege y refresca**, como una manta.'),
            sc(`${poema}\n\n¿Cuántas estrofas tiene el poema?`, ['2', '4', '8'], 'Hay **2** grupos de versos (estrofas).'),
            tf(`${poema}\n\nEn "cuenta historias al viento" hay una personificación.`, true, 'Contar historias es una acción humana dada al árbol: **personificación**.'),
          ],
        },
      ],
      quiz: [
        sc('"Tus dientes son perlas" es una…', ['metáfora', 'comparación', 'noticia'], 'Nombra los dientes como perlas sin "como": **metáfora**.'),
        sc('"Es fuerte como un roble" es una…', ['comparación', 'metáfora', 'personificación'], 'Usa **como**: es comparación.'),
        tf('La personificación da características humanas a objetos o animales.', true, 'Sí: así se define la **personificación**.'),
      ],
    },
    {
      key: 'inferencias-y-ortografia',
      title: 'Inferencias y ortografía',
      lessons: [
        {
          key: 'inferir',
          title: 'Leer entre líneas',
          md: `## Pistas + lo que sé = inferencia

Lee: *"Juan llegó empapado, dejó el paraguas roto en la puerta y pidió una toalla."*

El texto no dice que llovía, pero lo podemos **inferir**: está empapado, tiene un paraguas roto y pide una toalla.

Para inferir:
1. Busca **pistas** en el texto.
2. Úsalas junto con lo que **ya sabes**.
3. Comprueba que tu conclusión **no contradiga** el texto.`,
          items: [
            sc('Lee: "Camila miró el reloj, tomó su maleta y corrió hacia el bus que ya arrancaba." ¿Qué se puede inferir?', ['Camila iba tarde.', 'Camila no tiene reloj.', 'Camila odia los buses.'], 'Mira el reloj y corre porque el bus arranca: **iba tarde**.'),
            sc('Lee: "El perro movía la cola y saltaba cuando escuchó la llave en la puerta." ¿Qué se infiere?', ['Llegaba alguien que el perro quiere.', 'El perro estaba enfermo.', 'Se perdió la llave.'], 'La alegría del perro al oír la llave indica que **llega alguien querido**.'),
            sc(`${opinion}\n\n¿Qué se puede inferir sobre Daniela?`, ['Le importa compartir con sus amigos en persona.', 'No tiene amigos.', 'Nunca ha usado un celular.'], 'Defiende el tiempo para "hablar con los amigos **cara a cara**".'),
            tf('Una inferencia puede contradecir lo que dice el texto.', false, 'Una inferencia debe **apoyarse** en el texto, no contradecirlo.'),
          ],
        },
        {
          key: 'tilde-diacritica',
          title: 'La tilde diacrítica',
          md: `## Palabras gemelas

Algunas palabras de una sílaba se escriben igual pero significan distinto. La **tilde diacrítica** las diferencia:

| Con tilde | Sin tilde |
|---|---|
| **él** (pronombre): *él canta* | **el** (artículo): *el perro* |
| **tú** (pronombre): *tú ganas* | **tu** (posesivo): *tu casa* |
| **mí** (pronombre): *es para mí* | **mi** (posesivo): *mi lápiz* |
| **sí** (afirmación): *dijo que sí* | **si** (condición): *si llueve* |
| **más** (cantidad): *quiero más* | **mas** (= pero) |`,
          items: [
            sc('Completa: "___ trajo ___ balón." (Juan trajo su balón)', ['Él – el', 'El – él', 'Él – él'], '**Él** es pronombre (persona) y **el** acompaña a balón.'),
            sc('¿Cuál oración está bien escrita?', ['Tú tienes tu cuaderno.', 'Tu tienes tú cuaderno.', 'Tú tienes tú cuaderno.'], '**Tú** (persona) y **tu** (de quién es el cuaderno).'),
            sc('Completa: "___ estudias, te irá bien."', ['Si', 'Sí', 'Sé'], 'Es una condición: **si** sin tilde.'),
            mc('¿En cuáles oraciones la tilde está bien usada? (marca todas)', ['Ese regalo es para mí.', 'Ella dijo que sí.'], ['Él perro ladra.', 'Mí casa es azul.'], '**Mí** (pronombre) y **sí** (afirmación) llevan tilde; "el perro" y "mi casa", no.'),
          ],
        },
      ],
      quiz: [
        sc('Lee: "Todos aplaudieron de pie cuando Sara terminó de cantar." ¿Qué se infiere?', ['Sara cantó muy bien.', 'Sara olvidó la letra.', 'No había público.'], 'Un aplauso de pie indica que **cantó muy bien**.'),
        sc('Completa: "Quiero ___ jugo, por favor."', ['más', 'mas', 'mes'], 'Es cantidad: **más** con tilde.'),
        tf('"Tu" sin tilde indica que algo pertenece a alguien.', true, '**Tu** es posesivo: tu casa, tu libro.'),
      ],
    },
  ],
  final: [
    sc('¿Cuál es una opinión?', ['Los videojuegos son una pérdida de tiempo.', 'El Amazonas es un río de Suramérica.', 'Una semana tiene 7 días.'], 'Es lo que alguien **piensa**; no se puede comprobar.'),
    sc(`${opinion}\n\n¿Qué palabra introduce el último argumento?`, ['Por último', 'Yo creo', 'En primer lugar'], '**Por último** introduce el tercer argumento.'),
    sc('¿Qué texto investiga a fondo un tema con entrevistas?', ['Reportaje', 'Noticia breve', 'Aviso'], 'El **reportaje**.'),
    sc(`${infografia}\n\n¿Qué acción ahorra agua según la infografía?`, ['Cerrar la llave mientras te enjabonas.', 'Bañarte 20 minutos.', 'Descargar dos veces el sanitario.'], 'El consejo es **cerrar la llave mientras te enjabonas**.'),
    sc('"El sol se escondió cansado detrás de la montaña" es una…', ['personificación', 'comparación', 'noticia'], 'Esconderse cansado es una acción humana: **personificación**.'),
    sc(`${poema}\n\n¿Qué compara el poeta con un abuelo?`, ['El árbol', 'El viento', 'La sombra'], '"**El árbol** es un abuelo".'),
    sc('Lee: "Mateo guardó el paraguas, se quitó las botas y miró el arcoíris." ¿Qué se infiere?', ['Ya había dejado de llover.', 'Iba a empezar a llover.', 'Era de noche.'], 'Guarda el paraguas y hay arcoíris: **ya paró de llover**.'),
    sc('Completa: "No sé ___ ___ vendrá."', ['si él', 'sí el', 'si el'], '"**Si**" introduce la duda y "**él**" es la persona.'),
    tf('Un hecho es algo que se puede comprobar.', true, 'Eso define a un **hecho**.'),
    ord('Ordena las partes de un texto de opinión.', ['Presentar la opinión', 'Dar los argumentos', 'Cerrar con una conclusión'], 'Tesis, argumentos y conclusión.'),
  ],
}
