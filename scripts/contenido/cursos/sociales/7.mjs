import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Edad Media, Renacimiento y derechos',
  summary: 'Feudalismo y Edad Media, Renacimiento y Reforma, la expansión europea y sus efectos en América, geografía de América y derechos humanos para 7.º.',
  description: 'Un curso para **7.º** que estudia la **Edad Media** y el feudalismo, el **Renacimiento** y la **Reforma**, la expansión europea que transformó América, la geografía del continente y el origen y valor de los **derechos humanos**.',
  c: 'SC-2',
  objectives: ['Describir la sociedad feudal y el papel de la Iglesia en la Edad Media.', 'Explicar el Renacimiento y la Reforma protestante.', 'Analizar las causas y efectos de la expansión europea.', 'Reconocer la geografía física y humana de América.', 'Comprender la Declaración Universal de los Derechos Humanos.'],
  glossary: [['feudalismo', 'Sistema medieval en el que el señor daba tierras y protección a cambio de lealtad y trabajo.'], ['humanismo', 'Movimiento del Renacimiento que puso al ser humano en el centro del conocimiento.'], ['mercantilismo', 'Idea económica según la cual la riqueza de un país depende de acumular metales preciosos.'], ['derechos humanos', 'Derechos que tiene toda persona por el solo hecho de serlo.']],
  modules: [
    {
      key: 'edad-media',
      title: 'La Edad Media',
      lessons: [
        {
          key: 'feudalismo',
          title: 'El feudalismo',
          md: `## Señores, vasallos y siervos (siglos V–XV)

Tras la caída de Roma, Europa se dividió en reinos y se organizó en **feudos**:

- El **rey** entregaba tierras a los **nobles** (señores feudales) a cambio de lealtad y apoyo militar.
- Los **vasallos** juraban fidelidad a su señor.
- Los **siervos** trabajaban la tierra del señor y no podían abandonarla; recibían protección.

La sociedad era **estamental**: nobleza, clero y campesinado. Casi no había movilidad social.`,
          items: [
            sc('¿Qué recibía un vasallo de su señor?', ['Tierras y protección', 'Un salario en dólares', 'Un título universitario'], 'A cambio de **lealtad y servicio**.'),
            sc('¿Quiénes trabajaban la tierra del señor feudal?', ['Los siervos', 'Los obispos', 'Los reyes'], 'Los **siervos**.'),
            ord('Ordena la pirámide feudal de arriba hacia abajo.', ['Rey', 'Nobles y señores feudales', 'Caballeros', 'Siervos'], 'Así se organizaba la **sociedad feudal**.'),
            tf('En la sociedad feudal era fácil cambiar de grupo social.', false, 'Era una sociedad **estamental**, casi sin movilidad.'),
            sc('¿Qué marca el inicio de la Edad Media?', ['La caída del Imperio romano de Occidente (476)', 'La llegada de Colón a América', 'La Revolución francesa'], 'La caída de Roma en **476**.'),
          ],
        },
        {
          key: 'iglesia-y-ciudades',
          title: 'La Iglesia y el renacer de las ciudades',
          md: `## Fe, monasterios y burgos

- La **Iglesia católica** fue la institución más poderosa: guiaba la vida, la educación y el arte. Los **monasterios** conservaron libros antiguos.
- Las **Cruzadas** (1096–1291) fueron expediciones militares a Tierra Santa; aumentaron el **comercio** con Oriente.
- Desde el siglo XI crecieron las ciudades (**burgos**) y apareció la **burguesía** (comerciantes y artesanos).
- Nacieron las primeras **universidades** (Bolonia, París, Oxford).
- La **peste negra** (1347–1351) mató a cerca de un tercio de la población europea.`,
          items: [
            sc('¿Qué institución conservó libros antiguos en la Edad Media?', ['Los monasterios', 'Los bancos', 'Los cuarteles'], 'Los monjes **copiaban** libros.'),
            sc('¿Qué grupo social surgió con el crecimiento de las ciudades?', ['La burguesía', 'Los faraones', 'Los cónsules'], 'Comerciantes y artesanos: la **burguesía**.'),
            sc('¿Qué efecto tuvieron las Cruzadas en la economía?', ['Aumentaron el comercio con Oriente', 'Acabaron con el comercio', 'Crearon el internet'], 'Abrieron **rutas comerciales**.'),
            tf('La peste negra causó la muerte de gran parte de la población europea.', true, 'Cerca de **un tercio** de la población.'),
            sc('¿Dónde nacieron algunas de las primeras universidades?', ['Bolonia, París y Oxford', 'Bogotá y Lima', 'Atenas y Esparta'], 'En el siglo XI-XII: **Bolonia, París, Oxford**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se llamaba el territorio que un señor recibía del rey?', ['Feudo', 'Polis', 'Virreinato'], 'El **feudo**.'),
        sc('¿Cuáles eran los tres estamentos medievales?', ['Nobleza, clero y campesinado', 'Ricos, pobres y extranjeros', 'Faraones, escribas y esclavos'], 'Nobleza, clero y **campesinado**.'),
        tf('La Iglesia católica fue muy poderosa en la Edad Media.', true, 'Influía en la **vida, la educación y el arte**.'),
        sc('¿Qué fueron las Cruzadas?', ['Expediciones militares a Tierra Santa', 'Fiestas de la cosecha', 'Juegos deportivos'], 'Expediciones **militares y religiosas**.'),
      ],
    },
    {
      key: 'renacimiento-y-reforma',
      title: 'Renacimiento y Reforma',
      lessons: [
        {
          key: 'renacimiento',
          title: 'El Renacimiento',
          md: `## Una nueva mirada (siglos XV–XVI)

El **Renacimiento** empezó en Italia (Florencia) y recuperó el saber de Grecia y Roma.

- **Humanismo**: el ser humano en el centro (antropocentrismo), en lugar de solo Dios (teocentrismo).
- **Arte**: Leonardo da Vinci, Miguel Ángel, Rafael.
- **Ciencia**: Copérnico propone que la Tierra gira alrededor del Sol (heliocentrismo); Galileo lo apoya con el telescopio.
- **Imprenta** de Gutenberg (hacia 1450): los libros se multiplican y el conocimiento se difunde.`,
          items: [
            sc('¿En qué país comenzó el Renacimiento?', ['Italia', 'Inglaterra', 'Rusia'], 'En **Italia**, especialmente Florencia.'),
            sc('¿Qué propuso Copérnico?', ['Que la Tierra gira alrededor del Sol', 'Que la Tierra es plana', 'Que el Sol gira alrededor de la Luna'], 'El **heliocentrismo**.'),
            sc('¿Qué invento permitió difundir el conocimiento en el siglo XV?', ['La imprenta', 'El teléfono', 'La radio'], 'La **imprenta** de Gutenberg.'),
            match('Une cada personaje con su aporte.', [['Leonardo da Vinci', 'La Gioconda'], ['Galileo Galilei', 'observaciones con el telescopio'], ['Gutenberg', 'la imprenta']], 'Figuras del **Renacimiento**.'),
            tf('El humanismo puso al ser humano en el centro del conocimiento.', true, 'Es el **antropocentrismo**.'),
          ],
        },
        {
          key: 'reforma',
          title: 'Reforma y Contrarreforma',
          md: `## La división del cristianismo

En **1517**, **Martín Lutero** publicó sus 95 tesis contra la venta de indulgencias. Así comenzó la **Reforma protestante**:

- Surgieron iglesias **luteranas**, **calvinistas** y la **anglicana** (Inglaterra).
- Defendían la lectura personal de la Biblia.

La Iglesia católica respondió con la **Contrarreforma** (Concilio de Trento, 1545–1563): reafirmó su doctrina y creó la orden de los **jesuitas**, que luego fundaron colegios en América.`,
          items: [
            sc('¿Quién inició la Reforma protestante en 1517?', ['Martín Lutero', 'Copérnico', 'Napoleón'], '**Martín Lutero**.'),
            sc('¿Qué criticaba Lutero?', ['La venta de indulgencias', 'La imprenta', 'Los viajes de Colón'], 'La **venta de indulgencias**.'),
            sc('¿Cómo respondió la Iglesia católica?', ['Con la Contrarreforma y el Concilio de Trento', 'Desapareciendo', 'Uniéndose a Lutero'], 'Con la **Contrarreforma**.'),
            sc('¿Qué orden religiosa nació con la Contrarreforma y fundó colegios en América?', ['Los jesuitas', 'Los templarios', 'Los vikingos'], 'Los **jesuitas**.'),
            tf('La Reforma dividió al cristianismo occidental.', true, 'Surgieron las **iglesias protestantes**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué significa "antropocentrismo"?', ['El ser humano como centro', 'Dios como centro', 'La Tierra como centro'], 'El **ser humano** como centro.'),
        sc('¿Qué teoría reemplazó la idea de que la Tierra era el centro del universo?', ['El heliocentrismo', 'El feudalismo', 'El mercantilismo'], 'El **heliocentrismo**.'),
        sc('¿En qué año publicó Lutero sus 95 tesis?', ['1517', '1492', '1789'], 'En **1517**.'),
        tf('La imprenta hizo que los libros fueran más accesibles.', true, 'Abarató y multiplicó los **libros**.'),
      ],
    },
    {
      key: 'expansion-europea-y-america',
      title: 'Expansión europea y América',
      lessons: [
        {
          key: 'expansion-europea',
          title: 'Causas y consecuencias',
          md: `## ¿Por qué salieron los europeos a explorar?

**Causas**: buscar nuevas rutas hacia Asia (especias, seda), el **mercantilismo** (acumular oro y plata), avances técnicos (**brújula**, **carabela**, **astrolabio**) y expandir la fe cristiana.

**Consecuencias en América**:
- Catástrofe demográfica de los pueblos indígenas.
- Llegada forzada de millones de **africanos esclavizados**.
- **Intercambio colombino**: a Europa llegaron maíz, papa, cacao, tomate; a América, trigo, caña, ganado, caballos… y enfermedades.
- Mestizaje biológico y cultural.`,
          items: [
            mc('¿Cuáles fueron causas de la expansión europea? (marca todas)', ['Buscar rutas hacia Asia', 'Acumular oro y plata', 'Avances en navegación'], ['Escapar del calentamiento global'], 'El cambio climático actual no tiene relación.'),
            sc('¿Qué fue el intercambio colombino?', ['El paso de plantas, animales y enfermedades entre América y Europa', 'Un tratado de paz', 'Una moneda'], 'Fue un **intercambio** biológico y cultural.'),
            sc('¿Qué alimento llegó de América a Europa?', ['La papa', 'El trigo', 'La uva'], 'La **papa** es americana.'),
            sc('¿Qué instrumento ayudó a la navegación?', ['La brújula', 'El microscopio', 'El telégrafo'], 'La **brújula**.'),
            tf('El mercantilismo consideraba que la riqueza dependía de acumular metales preciosos.', true, 'Por eso la búsqueda de **oro y plata**.'),
          ],
        },
        {
          key: 'geografia-de-america',
          title: 'Geografía de América',
          md: `## Un continente de extremos

- **Relieve**: la **cordillera de los Andes** (la más larga del mundo) al occidente; las **Montañas Rocosas** en el norte; grandes llanuras.
- **Ríos**: el **Amazonas** (el más caudaloso del mundo), el Misisipi, el Paraná, el Orinoco.
- **Climas**: tropical, desértico (Atacama, el más árido), templado y polar.
- **Población**: mezcla de pueblos indígenas, europeos, africanos y asiáticos.

América se divide en **Norteamérica**, **Centroamérica**, **el Caribe** y **Suramérica**.`,
          items: [
            sc('¿Cuál es la cordillera más larga del mundo?', ['Los Andes', 'Los Alpes', 'El Himalaya'], 'Los **Andes**.'),
            sc('¿Cuál es el río más caudaloso del mundo?', ['El Amazonas', 'El Nilo', 'El Misisipi'], 'El **Amazonas**.'),
            sc('¿Dónde está el desierto más árido del mundo?', ['En Atacama (Chile)', 'En La Guajira', 'En México'], 'En **Atacama**.'),
            match('Une cada río con el país o región por donde pasa principalmente.', [['Misisipi', 'Estados Unidos'], ['Orinoco', 'Venezuela y Colombia'], ['Paraná', 'Argentina, Brasil y Paraguay']], 'Grandes ríos de **América**.'),
            tf('La población americana es resultado de la mezcla de muchos pueblos.', true, 'Indígenas, europeos, **africanos** y asiáticos.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué animal llegó de Europa a América?', ['El caballo', 'La llama', 'El jaguar'], 'El **caballo** no existía en América antes de 1492.'),
        sc('¿Qué tipo de barco usaron los exploradores?', ['La carabela', 'El submarino', 'El trasatlántico de vapor'], 'La **carabela**.'),
        sc('¿En qué zona de América está Colombia?', ['Suramérica', 'Norteamérica', 'Centroamérica'], 'En **Suramérica**.'),
        tf('El intercambio colombino solo trajo beneficios a los pueblos indígenas.', false, 'También trajo **enfermedades** y sometimiento.'),
      ],
    },
    {
      key: 'derechos-humanos',
      title: 'Derechos humanos',
      lessons: [
        {
          key: 'declaracion-universal',
          title: 'La Declaración Universal',
          md: `## Derechos para toda persona

Después de la Segunda Guerra Mundial, la **ONU** aprobó la **Declaración Universal de los Derechos Humanos** (10 de diciembre de **1948**).

Los derechos humanos son:
- **Universales**: para todas las personas.
- **Inalienables**: nadie puede quitarlos ni renunciar a ellos.
- **Indivisibles e interdependientes**: todos son igual de importantes y se relacionan.

Ejemplos: derecho a la vida, a la libertad, a la igualdad ante la ley, a la educación, a la libertad de expresión.`,
          items: [
            sc('¿En qué año se aprobó la Declaración Universal de los Derechos Humanos?', ['1948', '1789', '1991'], 'En **1948**, por la ONU.'),
            sc('¿Qué significa que los derechos humanos son universales?', ['Que son para todas las personas', 'Que solo valen en Europa', 'Que se compran'], 'Son para **todas las personas**.'),
            sc('¿Qué significa "inalienables"?', ['Que no se pueden quitar ni renunciar a ellos', 'Que solo los tienen los adultos', 'Que cambian cada año'], 'No se pueden **quitar ni vender**.'),
            mc('¿Cuáles son derechos humanos? (marca todos)', ['A la vida', 'A la educación', 'A la libertad de expresión'], ['A no pagar impuestos nunca'], 'Pagar impuestos es un **deber** ciudadano.'),
            tf('La Declaración Universal fue aprobada después de la Segunda Guerra Mundial.', true, 'Como respuesta a los **horrores** de la guerra.'),
          ],
        },
        {
          key: 'derechos-y-deberes',
          title: 'Derechos y deberes',
          md: `## Una relación de doble vía

Tener derechos implica **respetar los derechos de los demás**. Por eso también tenemos **deberes**:

- Respetar la vida y la dignidad de otros.
- Cumplir las normas y la Constitución.
- Proteger el ambiente.
- Participar en la vida de la comunidad.

En Colombia, la **Defensoría del Pueblo** vela por la promoción y protección de los derechos humanos.`,
          items: [
            sc('¿Qué entidad colombiana promueve y protege los derechos humanos?', ['La Defensoría del Pueblo', 'La Registraduría', 'El Banco de la República'], 'La **Defensoría del Pueblo**.'),
            sc('Un estudiante dice: "Tengo derecho a la libre expresión, así que puedo insultar a mis compañeros". ¿Qué está mal?', ['Ignora el deber de respetar la dignidad de los demás.', 'Nada, tiene razón.', 'Que los estudiantes no tienen derechos.'], 'Los derechos tienen **límites** en los derechos de otros.'),
            match('Clasifica cada frase.', [['Recibir educación', 'derecho'], ['Cuidar el ambiente', 'deber']], 'Derechos y **deberes** van juntos.'),
            tf('Mis derechos terminan donde empiezan los derechos de los demás.', true, 'Es un principio de **convivencia**.'),
            sc('¿Cuál es un deber ciudadano?', ['Participar en la vida de la comunidad', 'Discriminar a otros', 'Destruir lo público'], '**Participar** es un deber.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué organización aprobó la Declaración Universal de los Derechos Humanos?', ['La ONU', 'La FIFA', 'La OEA únicamente'], 'La **ONU**.'),
        sc('¿Qué día se conmemoran los derechos humanos?', ['10 de diciembre', '20 de julio', '7 de agosto'], 'El **10 de diciembre**.'),
        tf('Los derechos humanos solo pertenecen a los ciudadanos de algunos países.', false, 'Son **universales**.'),
        sc('¿Qué implica tener derechos?', ['También respetar los derechos de los demás', 'Hacer lo que uno quiera', 'No tener deberes'], 'Derechos y **deberes** van juntos.'),
      ],
    },
  ],
  final: [
    sc('¿Qué sistema organizó la sociedad medieval en señores y vasallos?', ['El feudalismo', 'La democracia', 'El capitalismo'], 'El **feudalismo**.'),
    sc('¿Qué grupo surgió en las ciudades medievales?', ['La burguesía', 'Los faraones', 'Los encomenderos'], 'La **burguesía**.'),
    sc('¿Qué movimiento recuperó el saber de Grecia y Roma?', ['El Renacimiento', 'El feudalismo', 'La Contrarreforma'], 'El **Renacimiento**.'),
    sc('¿Quién pintó la Gioconda?', ['Leonardo da Vinci', 'Miguel Ángel', 'Galileo'], '**Leonardo da Vinci**.'),
    sc('¿Qué hecho dividió al cristianismo occidental en el siglo XVI?', ['La Reforma protestante', 'Las Cruzadas', 'La peste negra'], 'La **Reforma**.'),
    sc('¿Qué buscaban los europeos con la expansión del siglo XV?', ['Nuevas rutas comerciales y riquezas', 'Fundar la ONU', 'Escapar de la Revolución industrial'], 'Rutas a Asia y **metales preciosos**.'),
    sc('¿Qué alimento llegó de Europa a América?', ['El trigo', 'El maíz', 'El cacao'], 'El **trigo**.'),
    sc('¿Qué río es el más caudaloso del mundo?', ['El Amazonas', 'El Nilo', 'El Magdalena'], 'El **Amazonas**.'),
    sc('¿Qué característica tienen los derechos humanos?', ['Son universales e inalienables', 'Se venden', 'Solo valen en tiempos de paz'], 'Son **universales e inalienables**.'),
    sc('¿Qué entidad vela por los derechos humanos en Colombia?', ['La Defensoría del Pueblo', 'El Congreso', 'La Federación de Cafeteros'], 'La **Defensoría del Pueblo**.'),
    tf('La peste negra ocurrió en el siglo XIV.', true, 'Entre **1347 y 1351**.'),
    ord('Ordena estos periodos históricos.', ['Antigüedad', 'Edad Media', 'Renacimiento'], 'Antigüedad → Edad Media → **Renacimiento**.'),
  ],
}
