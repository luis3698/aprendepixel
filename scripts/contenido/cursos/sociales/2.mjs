import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Mi comunidad y mi entorno',
  summary: 'La comunidad y sus oficios, los medios de transporte y comunicación, el paisaje y la orientación con los puntos cardinales para 2.º.',
  description: 'Un curso para **2.º** que mira la **comunidad**: quiénes trabajan en ella y cómo nos ayudan, cómo nos movemos y comunicamos, cómo son los paisajes del campo y la ciudad, y cómo orientarnos con los **puntos cardinales**.',
  c: 'SC-1',
  objectives: ['Reconocer los oficios y profesiones de mi comunidad.', 'Clasificar medios de transporte y de comunicación.', 'Diferenciar paisajes naturales y transformados.', 'Usar los puntos cardinales para orientarme.'],
  glossary: [['comunidad', 'Grupo de personas que viven en un mismo lugar y comparten servicios y normas.'], ['oficio', 'Trabajo que una persona sabe hacer.'], ['punto cardinal', 'Dirección que sirve para orientarse: norte, sur, oriente y occidente.']],
  modules: [
    {
      key: 'la-comunidad',
      title: 'La comunidad y sus oficios',
      lessons: [
        {
          key: 'oficios-y-profesiones',
          title: 'Oficios y profesiones',
          md: `## Todos trabajamos para todos

En la comunidad cada persona hace un trabajo que **ayuda a los demás**:

| Trabajo | ¿Cómo nos ayuda? |
|---|---|
| Campesino | Cultiva los alimentos |
| Médica | Cuida nuestra salud |
| Panadero | Prepara el pan |
| Conductor | Nos lleva de un lugar a otro |
| Bombero | Apaga incendios y rescata |
| Profesora | Nos enseña |

Sin el trabajo del **campesino**, no habría comida en la ciudad.`,
          items: [
            ...deParejas((p) => `¿Qué hace un **${p}**?`, [['campesino', 'Cultiva los alimentos'], ['bombero', 'Apaga incendios y rescata'], ['panadero', 'Prepara el pan']], (p, h) => `Un ${p} **${h.toLowerCase()}**.`),
          ],
        },
        {
          key: 'trabajo-en-equipo',
          title: 'Juntos es mejor',
          md: `## La comunidad coopera

Cuando las personas **trabajan juntas**, logran más:

- Una **minga** o **convite**: los vecinos se reúnen para arreglar un camino o construir una escuela.
- La **junta de acción comunal** organiza al barrio o la vereda.
- Las familias ayudan cuando un vecino tiene una emergencia.

Cooperar es ayudar a otros para lograr algo **que beneficia a todos**.`,
          items: [
            sc('¿Qué es una minga?', ['Un trabajo en grupo de los vecinos para el bien común', 'Un juego de mesa', 'Un tipo de comida'], 'La **minga** es trabajo comunitario.'),
            tf('Cooperar significa ayudar a otros para lograr algo que beneficia a todos.', true, 'Eso es **cooperar**.'),
            sc('¿Qué organización reúne a los vecinos de un barrio o vereda?', ['La junta de acción comunal', 'El equipo de fútbol', 'La tienda'], 'La **junta de acción comunal** organiza a la comunidad.'),
          ],
        },
      ],
      quiz: [
        sc('¿Quién cuida nuestra salud?', ['La médica', 'El panadero', 'El conductor'], 'La **médica** cuida la salud.'),
        tf('El trabajo del campesino es importante también para la ciudad.', true, 'Sin campesinos **no hay alimentos**.'),
        sc('Los vecinos se reúnen para arreglar el camino. Esto es…', ['cooperar', 'pelear', 'competir'], 'Trabajan juntos: **cooperan**.'),
      ],
    },
    {
      key: 'transporte-y-comunicacion',
      title: 'Transporte y comunicación',
      lessons: [
        {
          key: 'medios-de-transporte',
          title: 'Medios de transporte',
          md: `## ¿Cómo nos movemos?

| Por tierra | Por agua | Por aire |
|---|---|---|
| bus, bicicleta, caballo, metro, chiva | lancha, canoa, barco, ferry | avión, helicóptero |

En Colombia se usan muchos: la **chiva** en zonas rurales, la **canoa** en los ríos del Pacífico y la Amazonía, el **metro** en Medellín y el **cable aéreo** en zonas de montaña.`,
          items: [
            match('Une cada medio de transporte con el lugar por donde se mueve.', [['Canoa', 'agua'], ['Avión', 'aire'], ['Bicicleta', 'tierra']], 'Los medios de transporte se clasifican por **tierra, agua y aire**.'),
            sc('¿Qué medio de transporte se usa mucho en los ríos del Pacífico?', ['La lancha o canoa', 'El metro', 'El avión'], 'En los ríos se usan **lanchas y canoas**.'),
            tf('La chiva es un medio de transporte terrestre.', true, 'La **chiva** va por carretera.'),
          ],
        },
        {
          key: 'medios-de-comunicacion',
          title: 'Medios de comunicación',
          md: `## ¿Cómo nos comunicamos?

Los **medios de comunicación** nos permiten enviar y recibir mensajes:

- **Personales**: carta, teléfono, celular, mensaje de texto.
- **Masivos** (llegan a muchas personas): radio, televisión, periódico, internet.

En el campo, la **radio** sigue siendo muy importante: llega a lugares donde no hay internet.`,
          items: [
            sc('¿Qué medio de comunicación llega a muchas personas al mismo tiempo?', ['La televisión', 'Una carta', 'Una nota en el cuaderno'], 'La **televisión** es un medio masivo.'),
            mc('¿Cuáles son medios de comunicación masivos? (marca todos)', ['Radio', 'Periódico', 'Internet'], ['Una carta para mi abuela'], 'La carta es **personal**.'),
            tf('La radio llega a muchos lugares del campo donde no hay internet.', true, 'Por eso sigue siendo **muy importante**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Por dónde se mueve un helicóptero?', ['Por el aire', 'Por el agua', 'Por la tierra'], 'Va **por el aire**.'),
        sc('¿Qué medio de comunicación es personal?', ['El teléfono', 'La televisión', 'El periódico'], 'El **teléfono** comunica a pocas personas.'),
        sc('¿Qué medio de transporte de Medellín va sobre rieles?', ['El metro', 'La canoa', 'El avión'], 'El **metro**.'),
      ],
    },
    {
      key: 'paisaje-y-orientacion',
      title: 'Paisajes y orientación',
      lessons: [
        {
          key: 'paisajes',
          title: 'Paisaje natural y transformado',
          md: `## ¿Quién hizo el paisaje?

- **Paisaje natural**: casi sin cambios hechos por las personas (selva, páramo, playa virgen).
- **Paisaje transformado** (cultural): las personas lo cambiaron (ciudad, cultivos, carreteras, represas).

Colombia tiene paisajes muy variados: **montañas** (los Andes), **llanos**, **selvas**, **desiertos** (La Guajira) y **costas** en dos mares.`,
          items: [
            sc('Una ciudad con edificios y calles es un paisaje…', ['transformado', 'natural', 'submarino'], 'Las personas lo construyeron: **transformado**.'),
            sc('Una selva sin carreteras ni casas es un paisaje…', ['natural', 'transformado', 'urbano'], 'Casi no tiene cambios humanos: **natural**.'),
            tf('Un cultivo de café es un paisaje transformado por las personas.', true, 'Los campesinos **sembraron** el cultivo.'),
          ],
        },
        {
          key: 'puntos-cardinales',
          title: 'Los puntos cardinales',
          md: `## Orientarse con el Sol

Los **puntos cardinales** son: **norte**, **sur**, **oriente** (este) y **occidente** (oeste).

- El Sol **sale** por el **oriente**.
- El Sol **se oculta** por el **occidente**.
- Si extiendes tu brazo derecho hacia donde sale el Sol, al frente tienes el **norte** y atrás el **sur**.

En los mapas, el **norte** casi siempre está **arriba**.`,
          items: [
            sc('¿Por dónde sale el Sol?', ['Por el oriente', 'Por el occidente', 'Por el sur'], 'El Sol sale por el **oriente**.'),
            ord('Ordena los puntos cardinales siguiendo las agujas del reloj, empezando por el norte.', ['Norte', 'Oriente', 'Sur', 'Occidente'], 'En sentido del reloj: **norte, oriente, sur, occidente**.'),
            sc('En un mapa, ¿qué punto cardinal suele estar arriba?', ['Norte', 'Sur', 'Occidente'], 'El **norte** suele ir arriba.'),
          ],
        },
      ],
      quiz: [
        sc('¿Por dónde se oculta el Sol?', ['Por el occidente', 'Por el oriente', 'Por el norte'], 'Se oculta por el **occidente**.'),
        sc('¿Qué paisaje es transformado?', ['Una carretera', 'Un páramo sin intervenir', 'Un río en la selva'], 'La **carretera** la hicieron las personas.'),
        tf('Colombia tiene costas en dos mares.', true, 'En el **mar Caribe** y en el **océano Pacífico**.'),
      ],
    },
  ],
  final: [
    sc('¿Quién cultiva los alimentos?', ['El campesino', 'El conductor', 'El bombero'], 'El **campesino**.'),
    sc('¿Qué es la junta de acción comunal?', ['Una organización de vecinos', 'Un medio de transporte', 'Un paisaje'], 'Organiza a la **comunidad**.'),
    sc('¿Qué medio de transporte va por el agua?', ['La lancha', 'El bus', 'El avión'], 'La **lancha**.'),
    sc('¿Qué medio de comunicación es masivo?', ['La radio', 'Una carta', 'Un mensaje a mi mamá'], 'La **radio** llega a muchos.'),
    sc('¿Cuál es un paisaje natural?', ['Un páramo sin intervenir', 'Un barrio', 'Un cultivo de arroz'], 'El **páramo sin intervenir**.'),
    sc('¿Cuáles son los cuatro puntos cardinales?', ['Norte, sur, oriente y occidente', 'Arriba, abajo, izquierda y derecha', 'Lunes, martes, miércoles y jueves'], 'Son **norte, sur, oriente y occidente**.'),
    tf('El Sol sale por el occidente.', false, 'Sale por el **oriente**.'),
    mc('¿Cuáles son medios de transporte? (marca todos)', ['Bus', 'Canoa', 'Avión'], ['Radio', 'Periódico'], 'La radio y el periódico son medios de **comunicación**, no de transporte.'),
  ],
}
