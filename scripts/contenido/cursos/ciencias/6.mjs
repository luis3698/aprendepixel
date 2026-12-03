import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Células, reinos y materia',
  summary: 'Células procariotas y eucariotas y sus organelos, los cinco reinos, propiedades de la materia y densidad, y fuerza y movimiento para 6.º.',
  description: 'Un curso para **6.º** que profundiza en la **célula** y sus organelos, clasifica la vida en **reinos**, estudia las **propiedades de la materia** (masa, volumen, densidad) y explica cómo las **fuerzas** producen movimiento.',
  c: 'CN-1',
  objectives: ['Diferenciar células procariotas y eucariotas.', 'Relacionar organelos con sus funciones.', 'Clasificar seres vivos en los cinco reinos.', 'Calcular la densidad y diferenciar sustancias puras y mezclas.', 'Describir movimiento, velocidad y fuerzas.'],
  glossary: [['procariota', 'Célula sin núcleo definido, como las bacterias.'], ['mitocondria', 'Organelo que produce energía para la célula (respiración celular).'], ['densidad', 'Relación entre la masa y el volumen de un cuerpo: d = m / V.'], ['velocidad', 'Distancia recorrida en una unidad de tiempo.']],
  modules: [
    {
      key: 'celula-y-organelos',
      title: 'La célula y sus organelos',
      lessons: [
        {
          key: 'procariotas-y-eucariotas',
          title: 'Procariotas y eucariotas',
          md: `## Dos grandes tipos de células

| Procariota | Eucariota |
|---|---|
| **Sin núcleo** definido (el ADN está suelto) | **Con núcleo** rodeado de membrana |
| Pequeña y sencilla | Más grande y compleja, con organelos |
| Bacterias | Animales, plantas, hongos, protistas |

Las primeras formas de vida en la Tierra fueron **procariotas**.

La **teoría celular** dice: todos los seres vivos están formados por células; la célula es la unidad de vida; toda célula proviene de otra célula.`,
          items: [
            sc('¿Qué tipo de célula tienen las bacterias?', ['Procariota', 'Eucariota', 'Vegetal'], 'Las bacterias son **procariotas**.'),
            sc('¿Qué diferencia principal tiene una célula eucariota?', ['Tiene núcleo definido', 'No tiene ADN', 'No tiene membrana'], 'Tiene **núcleo** rodeado de membrana.'),
            mc('¿Qué dice la teoría celular? (marca todo lo correcto)', ['Todos los seres vivos están formados por células', 'Toda célula proviene de otra célula'], ['Las piedras están formadas por células'], 'Las piedras **no** son seres vivos.'),
            tf('Las primeras formas de vida fueron procariotas.', true, 'Las **bacterias** fueron las primeras.'),
          ],
        },
        {
          key: 'organelos',
          title: 'Organelos y funciones',
          md: `## Una fábrica en miniatura

| Organelo | Función |
|---|---|
| **Núcleo** | Contiene el ADN; dirige la célula |
| **Mitocondria** | Produce energía (respiración celular) |
| **Cloroplasto** (vegetal) | Realiza la fotosíntesis |
| **Ribosomas** | Fabrican proteínas |
| **Vacuola** | Almacena agua y sustancias (grande en plantas) |
| **Pared celular** (vegetal) | Da rigidez y soporte |`,
          items: deParejas((o) => `¿Cuál es la función de **${o}**?`, [['la mitocondria', 'Producir energía para la célula'], ['los ribosomas', 'Fabricar proteínas'], ['el cloroplasto', 'Realizar la fotosíntesis'], ['la vacuola', 'Almacenar agua y sustancias']], (o, f) => `La función de ${o} es **${f.toLowerCase()}**.`),
        },
      ],
      quiz: [
        sc('¿Qué organelo se conoce como la "central de energía" de la célula?', ['La mitocondria', 'El ribosoma', 'La vacuola'], 'La **mitocondria**.'),
        sc('¿Dónde está el ADN en una célula eucariota?', ['En el núcleo', 'En la pared celular', 'En la vacuola'], 'En el **núcleo**.'),
        tf('Las células animales tienen pared celular.', false, 'La pared celular es de células **vegetales** (y hongos y bacterias).'),
        sc('¿Qué organelo fabrica proteínas?', ['Los ribosomas', 'Los cloroplastos', 'La pared celular'], 'Los **ribosomas**.'),
      ],
    },
    {
      key: 'clasificacion-de-los-seres-vivos',
      title: 'Los reinos de la naturaleza',
      lessons: [
        {
          key: 'cinco-reinos',
          title: 'Los cinco reinos',
          md: `## Clasificar para estudiar

| Reino | Células | Nutrición | Ejemplos |
|---|---|---|---|
| **Monera** | procariotas, unicelulares | variada | bacterias |
| **Protista** | eucariotas, casi todos unicelulares | variada | ameba, algas |
| **Fungi** | eucariotas | absorben materia orgánica | hongos, levaduras, mohos |
| **Plantae** | eucariotas, pluricelulares | fotosíntesis (autótrofos) | helechos, árboles |
| **Animalia** | eucariotas, pluricelulares | comen otros seres (heterótrofos) | insectos, aves, humanos |`,
          items: deParejas((x) => `¿A qué reino pertenece ${x}?`, [['un champiñón', 'Fungi'], ['una bacteria', 'Monera'], ['una ameba', 'Protista'], ['un helecho', 'Plantae']], (x, r) => `${x[0].toUpperCase() + x.slice(1)} pertenece al reino **${r}**.`),
        },
        {
          key: 'nutricion-y-taxonomia',
          title: 'Autótrofos, heterótrofos y nombres científicos',
          md: `## ¿Cómo obtienen su alimento?

- **Autótrofos**: fabrican su alimento (plantas, algas).
- **Heterótrofos**: lo obtienen de otros seres (animales, hongos).

## Nombres científicos

Cada especie tiene un **nombre científico** en latín, con dos palabras (**género** y **especie**), propuesto por **Linneo**:

- Ser humano: *Homo sapiens*.
- Oso de anteojos: *Tremarctos ornatus*.
- Cóndor andino: *Vultur gryphus*.`,
          items: [
            sc('¿Qué es un organismo autótrofo?', ['El que fabrica su propio alimento', 'El que come otros animales', 'El que no se alimenta'], 'Fabrica su alimento: **autótrofo**.'),
            sc('¿Cuál es el nombre científico del ser humano?', ['Homo sapiens', 'Tremarctos ornatus', 'Vultur gryphus'], '*Homo sapiens*.'),
            sc('¿Quién creó el sistema de nombres científicos de dos palabras?', ['Linneo', 'Darwin', 'Newton'], '**Carl von Linneo**.'),
            tf('Los hongos son heterótrofos.', true, 'Absorben **materia orgánica** de otros seres.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué reino agrupa a los seres que hacen fotosíntesis y son pluricelulares?', ['Plantae', 'Animalia', 'Fungi'], 'El reino **Plantae**.'),
        sc('¿Qué reino agrupa a seres procariotas?', ['Monera', 'Protista', 'Animalia'], 'El reino **Monera**.'),
        tf('Los nombres científicos se escriben en latín.', true, 'Así se entienden en **todo el mundo**.'),
        sc('Las levaduras usadas para hacer pan pertenecen al reino…', ['Fungi', 'Plantae', 'Monera'], 'Son **hongos**.'),
      ],
    },
    {
      key: 'propiedades-de-la-materia',
      title: 'Propiedades de la materia',
      lessons: [
        {
          key: 'masa-volumen-densidad',
          title: 'Masa, volumen y densidad',
          md: `## Propiedades generales y específicas

- **Masa**: cantidad de materia (gramos, kilogramos). Se mide con balanza.
- **Volumen**: espacio que ocupa (mL, L, cm³).
- **Densidad**: cuánta masa hay en cada unidad de volumen.

**d = m / V**

Un cuerpo de 200 g que ocupa 100 cm³ tiene densidad **2 g/cm³**.

El agua tiene densidad **1 g/cm³**: lo que es **menos denso flota**, lo que es **más denso se hunde**. Por eso el aceite flota sobre el agua.`,
          items: [
            sc('Un objeto tiene masa 300 g y volumen 150 cm³. ¿Cuál es su densidad?', ['2 g/cm³', '450 g/cm³', '0,5 g/cm³'], 'd = 300 / 150 = **2 g/cm³**.'),
            sc('¿Por qué el aceite flota sobre el agua?', ['Porque es menos denso que el agua', 'Porque es más pesado', 'Porque es caliente'], 'Menor densidad: **flota**.'),
            sc('¿Con qué instrumento se mide la masa?', ['La balanza', 'El termómetro', 'La regla'], 'Con la **balanza**.'),
            tf('Un objeto con densidad mayor que 1 g/cm³ se hunde en el agua.', true, 'Es **más denso** que el agua.'),
          ],
        },
        {
          key: 'sustancias-y-mezclas',
          title: 'Sustancias puras y mezclas',
          md: `## Clasificar la materia

- **Sustancias puras**: composición fija.
  - **Elementos**: un solo tipo de átomo (oxígeno, hierro, oro).
  - **Compuestos**: dos o más elementos combinados químicamente (agua H₂O, sal NaCl).
- **Mezclas**: unión física de sustancias.
  - **Homogéneas** (soluciones): agua con azúcar, aire.
  - **Heterogéneas**: agua con aceite, granito.

Métodos de separación: filtración, decantación, evaporación, destilación, imantación, tamizado.`,
          items: [
            match('Clasifica cada sustancia.', [['Oro', 'elemento'], ['Agua (H₂O)', 'compuesto'], ['Aire', 'mezcla homogénea']], 'Elemento, compuesto o **mezcla**.'),
            sc('¿Qué método separa agua y aceite?', ['Decantación', 'Imantación', 'Tamizado'], 'Se dejan reposar y se separan las capas: **decantación**.'),
            sc('¿Qué es un compuesto?', ['Dos o más elementos unidos químicamente', 'Una mezcla de arena y piedras', 'Un solo tipo de átomo'], 'Ejemplo: el **agua**.'),
            tf('El aire es una mezcla homogénea de gases.', true, 'Nitrógeno, oxígeno y otros gases **sin distinguirse**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué fórmula calcula la densidad?', ['d = m / V', 'd = m × V', 'd = V − m'], '**d = m / V**.'),
        sc('¿Qué es el hierro?', ['Un elemento', 'Un compuesto', 'Una mezcla'], 'Un solo tipo de átomo: **elemento**.'),
        sc('¿Qué método separa líquidos con distinto punto de ebullición?', ['Destilación', 'Tamizado', 'Imantación'], 'La **destilación**.'),
        tf('Una mezcla heterogénea tiene partes que se pueden distinguir.', true, 'Como agua con **arena**.'),
      ],
    },
    {
      key: 'fuerza-y-movimiento',
      title: 'Fuerza y movimiento',
      lessons: [
        {
          key: 'movimiento-y-velocidad',
          title: 'Movimiento y velocidad',
          md: `## ¿Qué tan rápido?

Un cuerpo se **mueve** cuando cambia de posición respecto a un punto de referencia.

**Velocidad = distancia / tiempo**

Un bus que recorre 120 km en 2 horas va a **60 km/h**.

- **Trayectoria**: el camino que sigue el cuerpo (recta, curva, circular).
- **Distancia**: longitud recorrida.`,
          items: [
            sc('Un ciclista recorre 30 km en 2 horas. ¿Cuál es su velocidad?', ['15 km/h', '60 km/h', '32 km/h'], '30 ÷ 2 = **15 km/h**.'),
            sc('¿Qué es la trayectoria?', ['El camino que sigue un cuerpo al moverse', 'El tiempo que tarda', 'La masa del cuerpo'], 'Es el **camino** recorrido.'),
            sc('Un carro va a 80 km/h durante 3 horas. ¿Qué distancia recorre?', ['240 km', '83 km', '26 km'], '80 × 3 = **240 km**.'),
            tf('Para saber si algo se mueve, se necesita un punto de referencia.', true, 'El movimiento es **relativo** a una referencia.'),
          ],
        },
        {
          key: 'tipos-de-fuerzas',
          title: 'Tipos de fuerzas',
          md: `## Fuerzas a nuestro alrededor

Una **fuerza** puede cambiar el movimiento o la forma de un cuerpo. Se mide en **newtons (N)** con un **dinamómetro**.

- **Peso** (gravedad): la Tierra atrae los cuerpos hacia su centro.
- **Rozamiento** (fricción): se opone al movimiento; por eso un balón termina deteniéndose.
- **Fuerza magnética**: los imanes atraen el hierro.
- **Fuerza elástica**: la de un resorte o una banda de caucho.`,
          items: [
            match('Une cada situación con la fuerza que actúa.', [['Una manzana cae del árbol', 'peso (gravedad)'], ['Un balón rodando se detiene', 'rozamiento'], ['Un imán atrae un clip', 'fuerza magnética']], 'Distintas **fuerzas** en la vida diaria.'),
            sc('¿En qué unidad se miden las fuerzas?', ['Newtons', 'Litros', 'Grados'], 'En **newtons (N)**.'),
            sc('¿Qué fuerza se opone al movimiento entre dos superficies?', ['El rozamiento', 'La gravedad', 'El magnetismo'], 'El **rozamiento**.'),
            tf('El peso de un cuerpo se debe a la atracción de la Tierra.', true, 'Es la fuerza de **gravedad**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué fórmula calcula la velocidad?', ['Distancia / tiempo', 'Tiempo / distancia', 'Masa × volumen'], '**v = d / t**.'),
        sc('¿Con qué instrumento se mide una fuerza?', ['El dinamómetro', 'El barómetro', 'El microscopio'], 'Con el **dinamómetro**.'),
        tf('El rozamiento hace que un objeto en movimiento se detenga.', true, 'Se opone al **movimiento**.'),
        sc('¿Qué fuerza ejerce un resorte estirado?', ['Elástica', 'Magnética', 'Eléctrica'], 'La fuerza **elástica**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué tipo de célula no tiene núcleo definido?', ['Procariota', 'Eucariota', 'Vegetal'], 'La **procariota**.'),
    sc('¿Qué organelo produce la energía de la célula?', ['La mitocondria', 'La vacuola', 'El cloroplasto'], 'La **mitocondria**.'),
    sc('¿A qué reino pertenecen los mohos?', ['Fungi', 'Plantae', 'Monera'], 'Son **hongos**.'),
    sc('¿Qué tipo de nutrición tienen los animales?', ['Heterótrofa', 'Autótrofa', 'Fotosintética'], 'Son **heterótrofos**.'),
    sc('Un bloque de 50 g ocupa 25 cm³. ¿Cuál es su densidad?', ['2 g/cm³', '75 g/cm³', '0,5 g/cm³'], '50 ÷ 25 = **2 g/cm³**.'),
    sc('¿Qué es la sal de cocina (NaCl)?', ['Un compuesto', 'Un elemento', 'Una mezcla heterogénea'], 'Sodio y cloro unidos: **compuesto**.'),
    sc('Una moto recorre 90 km en 1,5 horas. ¿Cuál es su velocidad?', ['60 km/h', '135 km/h', '45 km/h'], '90 ÷ 1,5 = **60 km/h**.'),
    sc('¿Qué fuerza hace que un objeto caiga al suelo?', ['La gravedad', 'El rozamiento', 'La fuerza elástica'], 'La **gravedad**.'),
    sc('¿Qué afirma la teoría celular?', ['Toda célula proviene de otra célula', 'Las células se forman de la nada', 'Solo los animales tienen células'], '**Toda célula proviene de otra**.'),
    sc('¿Qué método separa limaduras de hierro y azufre?', ['Imantación', 'Destilación', 'Evaporación'], 'El imán atrae el hierro: **imantación**.'),
    tf('Un objeto menos denso que el agua flota.', true, 'Como la **madera** o el **aceite**.'),
    mc('¿Cuáles organelos están solo en la célula vegetal? (marca todos)', ['Cloroplastos', 'Pared celular'], ['Núcleo', 'Mitocondria'], 'Núcleo y mitocondria están en **ambas**.'),
  ],
}
