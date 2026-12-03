import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Primeras civilizaciones y el planeta',
  summary: 'La Tierra y los continentes, la prehistoria, las primeras civilizaciones (Mesopotamia, Egipto), Grecia y Roma, y la democracia escolar para 6.º.',
  description: 'Un curso para **6.º** que viaja desde la **prehistoria** hasta **Grecia y Roma**, pasando por las primeras civilizaciones a orillas de los ríos. También estudia la Tierra como planeta y relaciona la democracia antigua con la participación en el colegio.',
  c: 'SC-1',
  objectives: ['Describir la Tierra, sus movimientos y continentes.', 'Explicar los cambios del Paleolítico al Neolítico.', 'Caracterizar Mesopotamia y Egipto.', 'Reconocer aportes de Grecia y Roma.', 'Relacionar la democracia ateniense con la participación actual.'],
  glossary: [['Neolítico', 'Periodo de la prehistoria en que aparecen la agricultura, la ganadería y los pueblos sedentarios.'], ['civilización', 'Sociedad organizada con ciudades, escritura, gobierno y división del trabajo.'], ['democracia', 'Gobierno en el que el poder reside en el pueblo.'], ['república romana', 'Sistema de gobierno de Roma (509–27 a. C.) con magistrados elegidos y Senado.']],
  modules: [
    {
      key: 'la-tierra',
      title: 'La Tierra',
      lessons: [
        {
          key: 'movimientos-de-la-tierra',
          title: 'Rotación y traslación',
          md: `## Un planeta en movimiento

- **Rotación**: la Tierra gira sobre su eje en **24 horas** → produce el **día y la noche**.
- **Traslación**: la Tierra da una vuelta alrededor del Sol en **365 días y 6 horas** → con la inclinación del eje, produce las **estaciones** en las zonas lejanas al ecuador.

Cada 4 años se suma un día (29 de febrero): el **año bisiesto**.`,
          items: [
            sc('¿Qué produce el movimiento de rotación?', ['El día y la noche', 'Las estaciones', 'Los terremotos'], 'Girar sobre su eje produce **el día y la noche**.'),
            sc('¿Cuánto dura la traslación?', ['365 días y 6 horas', '24 horas', '30 días'], 'Dura **365 días y 6 horas**.'),
            sc('¿Por qué existen los años bisiestos?', ['Para sumar las 6 horas que sobran cada año', 'Porque la Luna se detiene', 'Por una decisión de los futbolistas'], 'Cuatro veces 6 horas = **un día extra**.'),
            tf('La inclinación del eje terrestre, junto con la traslación, produce las estaciones.', true, 'Por eso hay **verano e invierno** lejos del ecuador.'),
          ],
        },
        {
          key: 'continentes-y-oceanos',
          title: 'Continentes y océanos',
          md: `## El mapa del mundo

**Continentes**: América, Europa, Asia, África, Oceanía y Antártida.

**Océanos**: Pacífico (el más grande), Atlántico, Índico, Ártico y Antártico.

Colombia está en **América del Sur** y es el único país de Suramérica con costas en el **Pacífico** y en el **Atlántico** (a través del mar Caribe).`,
          items: [
            sc('¿Cuál es el océano más grande?', ['Pacífico', 'Atlántico', 'Índico'], 'El **Pacífico**.'),
            sc('¿En qué continente está Egipto?', ['África', 'Asia', 'Europa'], 'Egipto está en el norte de **África**.'),
            tf('Colombia es el único país de Suramérica con costas en el Pacífico y en el Caribe.', true, 'Es una ventaja **geográfica**.'),
            match('Une cada país con su continente.', [['China', 'Asia'], ['España', 'Europa'], ['Australia', 'Oceanía']], 'Ubicación de algunos países en los **continentes**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cuántas horas tarda la rotación?', ['24', '365', '12'], '**24 horas**.'),
        sc('¿Qué continente está cubierto de hielo en el polo sur?', ['Antártida', 'Oceanía', 'Europa'], 'La **Antártida**.'),
        sc('¿En qué subcontinente está Colombia?', ['América del Sur', 'América del Norte', 'Europa'], 'En **América del Sur**.'),
        tf('La traslación es el giro de la Tierra sobre su eje.', false, 'Ese giro es la **rotación**.'),
      ],
    },
    {
      key: 'prehistoria',
      title: 'La prehistoria',
      lessons: [
        {
          key: 'paleolitico',
          title: 'El Paleolítico',
          md: `## La edad de la piedra tallada

La **prehistoria** es el periodo antes de la escritura (hacia 3500 a. C.).

En el **Paleolítico**:
- Los seres humanos eran **nómadas**: se movían buscando alimento.
- Vivían de la **caza, la pesca y la recolección**.
- Tallaban **piedras** para hacer herramientas.
- Descubrieron el **fuego**.
- Pintaban en cuevas (arte rupestre).

En Colombia, sitios como **Chiribiquete** tienen pinturas rupestres muy antiguas.`,
          items: [
            sc('¿Cómo se alimentaban los humanos del Paleolítico?', ['Caza, pesca y recolección', 'Agricultura', 'Supermercados'], 'Eran **cazadores y recolectores**.'),
            sc('¿Qué significa ser nómada?', ['Moverse de un lugar a otro sin vivienda fija', 'Vivir siempre en el mismo lugar', 'Trabajar en una fábrica'], 'Los **nómadas** se desplazan buscando alimento.'),
            tf('El descubrimiento del fuego ocurrió en el Paleolítico.', true, 'Les permitió **cocinar, calentarse y protegerse**.'),
            sc('¿Qué marca el fin de la prehistoria?', ['La invención de la escritura', 'La llegada a la Luna', 'La invención de la rueda'], 'La **escritura** marca el inicio de la historia.'),
          ],
        },
        {
          key: 'neolitico',
          title: 'La revolución neolítica',
          md: `## De cazadores a agricultores

Hacia el **10.000 a. C.** ocurrió un gran cambio: la **revolución neolítica**.

- Se inventó la **agricultura** y se **domesticaron** animales.
- Los grupos se volvieron **sedentarios**: construyeron aldeas.
- Aparecieron la **cerámica**, el **tejido** y la piedra pulida.
- Surgieron el **comercio** y la división del trabajo.

En América, los pueblos domesticaron el **maíz**, la **papa** y la **yuca**.`,
          items: [
            sc('¿Qué cambio trajo el Neolítico?', ['La agricultura y la vida sedentaria', 'El uso del celular', 'La escritura en papel'], 'Aparecen la **agricultura** y las **aldeas**.'),
            ord('Ordena estos avances de la humanidad.', ['Descubrimiento del fuego', 'Invención de la agricultura', 'Invención de la escritura'], 'Fuego (Paleolítico), agricultura (Neolítico), escritura (inicio de la historia).'),
            match('Une cada periodo con su forma de vida.', [['Paleolítico', 'nómadas cazadores'], ['Neolítico', 'agricultores sedentarios']], 'Así cambió la vida humana.'),
            tf('En América se domesticaron el maíz y la papa.', true, 'Son **aportes americanos** al mundo.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué periodo se caracteriza por la piedra tallada y el nomadismo?', ['Paleolítico', 'Neolítico', 'Edad Media'], 'El **Paleolítico**.'),
        sc('¿Qué significa sedentario?', ['Que vive en un lugar fijo', 'Que viaja siempre', 'Que no come'], 'Vive en un **lugar fijo**.'),
        sc('¿Dónde hay pinturas rupestres muy antiguas en Colombia?', ['En Chiribiquete', 'En la plaza de Bolívar', 'En San Andrés'], 'En la **Serranía de Chiribiquete**.'),
        tf('La agricultura permitió formar aldeas permanentes.', true, 'Con cosechas, la gente se quedó en **un solo lugar**.'),
      ],
    },
    {
      key: 'primeras-civilizaciones',
      title: 'Primeras civilizaciones',
      lessons: [
        {
          key: 'mesopotamia',
          title: 'Mesopotamia',
          md: `## Entre dos ríos

**Mesopotamia** ("entre ríos") estaba entre los ríos **Tigris** y **Éufrates** (hoy Irak).

Aportes:
- La **escritura cuneiforme** (hacia 3500 a. C.), en tablillas de barro.
- La **rueda** y el arado.
- El **Código de Hammurabi**, uno de los primeros conjuntos de leyes escritas ("ojo por ojo").
- Ciudades-Estado como **Ur** y **Babilonia**.

Las civilizaciones surgieron junto a **ríos** porque el agua permitía la agricultura.`,
          items: [
            sc('¿Entre qué ríos estaba Mesopotamia?', ['Tigris y Éufrates', 'Nilo y Amazonas', 'Magdalena y Cauca'], 'Entre el **Tigris** y el **Éufrates**.'),
            sc('¿Qué tipo de escritura inventaron los mesopotámicos?', ['Cuneiforme', 'Jeroglífica', 'Alfabeto latino'], 'La **escritura cuneiforme**.'),
            sc('¿Qué es el Código de Hammurabi?', ['Uno de los primeros conjuntos de leyes escritas', 'Un mapa de Babilonia', 'Una pirámide'], 'Es un **código de leyes**.'),
            tf('Las primeras civilizaciones surgieron cerca de ríos.', true, 'El agua permitía **cultivar**.'),
          ],
        },
        {
          key: 'egipto',
          title: 'El antiguo Egipto',
          md: `## Un don del Nilo

Egipto se desarrolló a orillas del río **Nilo**, cuyas crecidas fertilizaban la tierra.

- Gobernaba el **faraón**, considerado un dios.
- Construyeron **pirámides** como tumbas de los faraones.
- Usaron la escritura **jeroglífica** y el **papiro**.
- Creían en la vida después de la muerte: por eso **momificaban** los cuerpos.
- Avanzaron en **astronomía**, **matemáticas** y **medicina**.`,
          items: [
            sc('¿Quién gobernaba Egipto?', ['El faraón', 'El emperador romano', 'El cónsul'], 'El **faraón**.'),
            sc('¿Para qué construían las pirámides?', ['Como tumbas de los faraones', 'Como mercados', 'Como escuelas'], 'Eran **tumbas**.'),
            sc('¿Por qué momificaban a los muertos?', ['Creían en la vida después de la muerte', 'Para venderlos', 'Por moda'], 'Creían en la **vida eterna**.'),
            match('Une cada civilización con su escritura.', [['Egipto', 'jeroglífica'], ['Mesopotamia', 'cuneiforme']], 'Dos de los **primeros sistemas de escritura**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué río hizo posible la civilización egipcia?', ['El Nilo', 'El Tigris', 'El Danubio'], 'El **Nilo**.'),
        sc('¿Dónde está hoy la antigua Mesopotamia?', ['Principalmente en Irak', 'En Egipto', 'En Grecia'], 'En el actual **Irak**.'),
        sc('¿En qué material escribían los egipcios?', ['Papiro', 'Papel de computador', 'Plástico'], 'En **papiro**.'),
        tf('La rueda se inventó en Mesopotamia.', true, 'Es uno de sus **grandes aportes**.'),
      ],
    },
    {
      key: 'grecia-y-roma',
      title: 'Grecia y Roma',
      lessons: [
        {
          key: 'grecia',
          title: 'La antigua Grecia',
          md: `## Cuna de la democracia y la filosofía

Grecia estaba formada por **polis** (ciudades-Estado), como **Atenas** y **Esparta**.

- **Atenas** creó la **democracia** (siglo V a. C.): los ciudadanos votaban en la asamblea. Pero no eran ciudadanos las mujeres, los esclavos ni los extranjeros.
- **Esparta** era una sociedad militar.
- Aportes: **filosofía** (Sócrates, Platón, Aristóteles), **teatro**, **Juegos Olímpicos**, **matemáticas** (Pitágoras, Euclides).`,
          items: [
            sc('¿Qué sistema de gobierno nació en Atenas?', ['La democracia', 'La monarquía absoluta', 'El feudalismo'], 'La **democracia**.'),
            sc('¿Quiénes NO podían votar en la democracia ateniense?', ['Mujeres, esclavos y extranjeros', 'Todos los hombres libres', 'Los filósofos'], 'Era una democracia **limitada**.'),
            sc('¿Qué polis griega era una sociedad militar?', ['Esparta', 'Atenas', 'Roma'], '**Esparta**.'),
            mc('¿Cuáles son aportes de la antigua Grecia? (marca todos)', ['La filosofía', 'Los Juegos Olímpicos', 'El teatro'], ['La imprenta'], 'La imprenta es del siglo **XV**.'),
          ],
        },
        {
          key: 'roma',
          title: 'Roma: república e imperio',
          md: `## De ciudad a imperio

**Roma** pasó por tres etapas: **monarquía**, **república** (con Senado y cónsules elegidos) e **imperio** (gobernado por un emperador, desde Augusto en el 27 a. C.).

Aportes:
- El **derecho romano**, base de muchas leyes actuales (también en Colombia).
- El **latín**, origen del español.
- Obras de ingeniería: **acueductos**, **carreteras**, puentes.

El Imperio romano de Occidente cayó en el **476 d. C.**, lo que marca el inicio de la **Edad Media**.`,
          items: [
            ord('Ordena las etapas de Roma.', ['Monarquía', 'República', 'Imperio'], 'Esas fueron las **tres etapas**.'),
            sc('¿Qué idioma romano dio origen al español?', ['El latín', 'El griego', 'El árabe'], 'El **latín**.'),
            sc('¿Qué aporte romano sigue presente en las leyes colombianas?', ['El derecho romano', 'Las pirámides', 'La escritura cuneiforme'], 'El **derecho romano**.'),
            tf('La caída del Imperio romano de Occidente (476 d. C.) marca el inicio de la Edad Media.', true, 'Es una de las **fechas clave** de la historia.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se llamaban las ciudades-Estado griegas?', ['Polis', 'Feudos', 'Virreinatos'], '**Polis**.'),
        sc('¿Quién fue el primer emperador romano?', ['Augusto', 'Sócrates', 'Alejandro Magno'], '**Augusto**.'),
        match('Une cada civilización con un aporte.', [['Grecia', 'democracia'], ['Roma', 'derecho'], ['Egipto', 'pirámides']], 'Aportes de las **civilizaciones antiguas**.'),
        tf('El español proviene del latín.', true, 'Es una **lengua romance**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué movimiento de la Tierra produce el día y la noche?', ['Rotación', 'Traslación', 'Precesión'], 'La **rotación**.'),
    sc('¿Cuál es el océano más grande del planeta?', ['Pacífico', 'Atlántico', 'Ártico'], 'El **Pacífico**.'),
    sc('¿Qué caracterizó al Paleolítico?', ['El nomadismo y la caza', 'La agricultura y las ciudades', 'La imprenta'], '**Nomadismo** y caza-recolección.'),
    sc('¿Qué trajo la revolución neolítica?', ['Agricultura y aldeas', 'Industria y fábricas', 'Internet'], '**Agricultura y vida sedentaria**.'),
    sc('¿Qué civilización creó el Código de Hammurabi?', ['Mesopotamia (Babilonia)', 'Egipto', 'Grecia'], '**Babilonia**, en Mesopotamia.'),
    sc('¿Por qué el Nilo era tan importante para Egipto?', ['Sus crecidas fertilizaban la tierra', 'Separaba a Egipto de Grecia', 'Tenía oro en el fondo'], 'Las crecidas hacían **fértil** la tierra.'),
    sc('¿Qué filósofo griego fue maestro de Platón?', ['Sócrates', 'Augusto', 'Hammurabi'], '**Sócrates**.'),
    sc('¿Qué gobierno tuvo Roma con Senado y cónsules elegidos?', ['La república', 'El faraonato', 'La democracia ateniense'], 'La **república romana**.'),
    sc('¿Qué marca el inicio de la historia?', ['La escritura', 'El fuego', 'La agricultura'], 'La **escritura**.'),
    sc('¿Qué obras de ingeniería construyeron los romanos?', ['Acueductos y carreteras', 'Rascacielos', 'Satélites'], '**Acueductos y carreteras**.'),
    tf('En la democracia ateniense votaban todos los habitantes, incluidas las mujeres.', false, 'Solo votaban los **hombres libres** nacidos en Atenas.'),
    mc('¿Cuáles civilizaciones surgieron junto a ríos? (marca todas)', ['Egipto', 'Mesopotamia'], ['Esparta en el desierto'], 'Egipto (Nilo) y Mesopotamia (Tigris y Éufrates).'),
  ],
}
