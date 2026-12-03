import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Plantas, animales y el sistema solar',
  summary: 'Fotosíntesis y reproducción de las plantas, vertebrados e invertebrados, mezclas y el sistema solar para 3.º.',
  description: 'Un curso para **3.º** que explica cómo las plantas **fabrican su alimento**, cómo se clasifican los animales en **vertebrados e invertebrados**, cómo se forman y separan las **mezclas**, y cómo es nuestro **sistema solar**.',
  c: 'CN-1',
  objectives: ['Explicar de forma sencilla la fotosíntesis.', 'Describir cómo se reproducen las plantas.', 'Clasificar animales vertebrados e invertebrados.', 'Reconocer mezclas y formas de separarlas.', 'Describir el Sol, los planetas y la Luna.'],
  glossary: [['fotosíntesis', 'Proceso con el que las plantas fabrican su alimento usando luz, agua y dióxido de carbono.'], ['vertebrado', 'Animal con columna vertebral.'], ['mezcla', 'Unión de dos o más sustancias que no se transforman.'], ['planeta', 'Cuerpo que gira alrededor de una estrella.']],
  modules: [
    {
      key: 'las-plantas',
      title: 'Las plantas',
      lessons: [
        {
          key: 'fotosintesis',
          title: 'Las plantas fabrican su alimento',
          md: `## La fotosíntesis

Las plantas no comen como los animales: **fabrican su propio alimento** en las hojas.

Necesitan:
- **Luz del sol** (energía).
- **Agua** (que sube por la raíz y el tallo).
- **Dióxido de carbono** (un gas del aire que entra por las hojas).

Producen:
- **Azúcar** (su alimento).
- **Oxígeno**, que sale al aire y que nosotros respiramos.

El color verde de las hojas se debe a la **clorofila**, que atrapa la luz.`,
          items: [
            sc('¿En qué parte de la planta ocurre principalmente la fotosíntesis?', ['En las hojas', 'En la raíz', 'En la semilla'], 'En las **hojas**.'),
            mc('¿Qué necesita una planta para hacer la fotosíntesis? (marca todos)', ['Luz del sol', 'Agua', 'Dióxido de carbono'], ['Leche'], 'Luz, agua y **dióxido de carbono**.'),
            sc('¿Qué gas liberan las plantas en la fotosíntesis?', ['Oxígeno', 'Humo', 'Gas de cocina'], 'Liberan **oxígeno**.'),
            tf('La clorofila da el color verde a las hojas.', true, 'Y **atrapa la luz** del sol.'),
          ],
        },
        {
          key: 'reproduccion-de-plantas',
          title: '¿Cómo nacen nuevas plantas?',
          md: `## Con semillas o sin ellas

- **Por semillas**: la flor es polinizada (abejas, colibríes, viento), se forma el **fruto** con **semillas**. Ejemplo: frijol, maíz, mango.
- **Sin semillas**: de un pedazo de la planta nace otra. Ejemplos: la **papa** (tubérculo), la **caña** y la **yuca** (estacas), el **plátano** (hijuelos).

Los **polinizadores** son clave: sin abejas, muchas plantas no darían frutos.`,
          items: [
            sc('¿Qué animales ayudan a polinizar las flores?', ['Las abejas y los colibríes', 'Los peces', 'Las vacas'], 'Abejas y colibríes **llevan el polen**.'),
            sc('¿Cómo se siembra la yuca?', ['Con un pedazo del tallo (estaca)', 'Con semillas de colores', 'Con hojas secas'], 'La yuca se siembra con **estacas**.'),
            tf('Sin polinización, muchas plantas no producirían frutos.', true, 'Por eso los **polinizadores** son tan importantes.'),
            ord('Ordena cómo se forma una nueva planta por semilla.', ['La flor es polinizada', 'Se forma el fruto', 'La semilla cae a la tierra', 'Germina una nueva planta'], 'Así se **reproducen** muchas plantas.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué producen las plantas como alimento en la fotosíntesis?', ['Azúcar', 'Sal', 'Agua salada'], 'Producen **azúcar**.'),
        sc('¿Cuál planta se reproduce por tubérculos?', ['La papa', 'El mango', 'El frijol'], 'La **papa**.'),
        tf('Las plantas toman el dióxido de carbono del aire.', true, 'Entra por las **hojas**.'),
      ],
    },
    {
      key: 'los-animales',
      title: 'Vertebrados e invertebrados',
      lessons: [
        {
          key: 'vertebrados',
          title: 'Los vertebrados',
          md: `## Animales con columna vertebral

Los **vertebrados** tienen **esqueleto interno** y **columna vertebral**. Hay cinco grupos:

| Grupo | Características | Ejemplo |
|---|---|---|
| Mamíferos | pelo, toman leche materna | perro, ballena, murciélago |
| Aves | plumas, pico, ponen huevos | cóndor, gallina |
| Reptiles | escamas, piel seca | babilla, tortuga, iguana |
| Anfibios | piel húmeda, viven en agua y tierra | rana, salamandra |
| Peces | escamas, aletas, respiran por branquias | bocachico, tiburón |`,
          items: deParejas((a) => `¿A qué grupo de vertebrados pertenece **${a}**?`, [['la ballena', 'Mamíferos'], ['la iguana', 'Reptiles'], ['la rana', 'Anfibios'], ['el bocachico', 'Peces']], (a, g) => `${a[0].toUpperCase() + a.slice(1)} pertenece a los **${g.toLowerCase()}**.`),
        },
        {
          key: 'invertebrados',
          title: 'Los invertebrados',
          md: `## Sin columna vertebral

La mayoría de los animales son **invertebrados**: no tienen columna vertebral.

- **Insectos**: 6 patas (hormiga, abeja, mariposa).
- **Arácnidos**: 8 patas (araña, alacrán).
- **Moluscos**: cuerpo blando, a veces con concha (caracol, pulpo).
- **Gusanos**: cuerpo alargado (lombriz de tierra).
- **Crustáceos**: caparazón (cangrejo, camarón).

> La **lombriz** es muy útil: airea y abona el suelo.`,
          items: [
            sc('¿Cuántas patas tiene un insecto?', ['6', '8', '4'], 'Los insectos tienen **6 patas**.'),
            sc('¿A qué grupo pertenece la araña?', ['Arácnidos', 'Insectos', 'Mamíferos'], 'Tiene 8 patas: **arácnido**.'),
            mc('¿Cuáles son invertebrados? (marca todos)', ['Caracol', 'Cangrejo', 'Lombriz'], ['Perro', 'Cóndor'], 'El perro y el cóndor tienen **columna vertebral**.'),
            tf('Hay más especies de invertebrados que de vertebrados.', true, 'La mayoría de los animales son **invertebrados**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué tienen todos los vertebrados?', ['Columna vertebral', 'Plumas', 'Ocho patas'], 'Tienen **columna vertebral**.'),
        sc('¿Qué animal es un mamífero que vuela?', ['El murciélago', 'La paloma', 'La mariposa'], 'El **murciélago** es mamífero.'),
        tf('El pulpo es un molusco.', true, 'Tiene cuerpo **blando**.'),
      ],
    },
    {
      key: 'materia-y-espacio',
      title: 'Mezclas y el sistema solar',
      lessons: [
        {
          key: 'mezclas',
          title: 'Mezclas y cómo separarlas',
          md: `## Juntar sin transformar

Una **mezcla** une dos o más sustancias:

- **Se ven las partes** (heterogénea): arena con piedras, arroz con lentejas.
- **No se distinguen** (homogénea): agua con sal, agua con azúcar.

**Separar mezclas**:
- **Tamizar** (colar con un cedazo): arena y piedras.
- **Filtrar**: agua y arena.
- **Evaporar**: agua con sal → queda la sal.
- **Imantar**: limaduras de hierro y arena.`,
          items: [
            sc('¿Cómo separas la sal del agua?', ['Evaporando el agua', 'Con un imán', 'Con un tamiz'], 'Al **evaporar** el agua, queda la sal.'),
            sc('¿Cómo separas limaduras de hierro mezcladas con arena?', ['Con un imán', 'Evaporando', 'Soplando'], 'El **imán** atrae el hierro.'),
            match('Une cada mezcla con la forma de separarla.', [['Arena y piedras', 'tamizar'], ['Agua y arena', 'filtrar'], ['Agua y sal', 'evaporar']], 'Cada mezcla tiene un **método** adecuado.'),
            tf('En el agua con azúcar no se distinguen las partes.', true, 'Es una mezcla **homogénea**.'),
          ],
        },
        {
          key: 'sistema-solar',
          title: 'El sistema solar',
          md: `## Nuestro vecindario en el espacio

El **Sol** es una **estrella**: da luz y calor. A su alrededor giran **8 planetas**:

Mercurio, Venus, **Tierra**, Marte, Júpiter (el más grande), Saturno (con anillos), Urano y Neptuno.

La **Luna** es el **satélite** de la Tierra: gira alrededor de ella y refleja la luz del Sol. Sus **fases** son: luna nueva, cuarto creciente, luna llena y cuarto menguante.`,
          items: [
            sc('¿Qué es el Sol?', ['Una estrella', 'Un planeta', 'Un satélite'], 'El Sol es una **estrella**.'),
            ord('Ordena los cuatro planetas más cercanos al Sol.', ['Mercurio', 'Venus', 'Tierra', 'Marte'], 'Del más cercano al más lejano de estos cuatro.'),
            sc('¿Cuál es el planeta más grande del sistema solar?', ['Júpiter', 'La Tierra', 'Mercurio'], '**Júpiter**.'),
            tf('La Luna produce su propia luz.', false, 'La Luna **refleja** la luz del Sol.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué tipo de mezcla es arroz con lentejas?', ['Heterogénea', 'Homogénea', 'No es mezcla'], 'Se ven las partes: **heterogénea**.'),
        sc('¿Qué planeta tiene anillos muy visibles?', ['Saturno', 'Marte', 'Venus'], '**Saturno**.'),
        sc('¿Qué es la Luna?', ['El satélite natural de la Tierra', 'Una estrella', 'Un planeta'], 'Es nuestro **satélite**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué gas necesitamos para respirar que producen las plantas?', ['Oxígeno', 'Dióxido de carbono', 'Humo'], 'El **oxígeno**.'),
    sc('¿Qué animal ayuda a polinizar las flores?', ['La abeja', 'El tiburón', 'La babilla'], 'La **abeja**.'),
    sc('¿Qué grupo de vertebrados tiene plumas?', ['Aves', 'Reptiles', 'Peces'], 'Las **aves**.'),
    sc('¿Cuántas patas tiene una araña?', ['8', '6', '4'], 'Tiene **8 patas**.'),
    sc('¿Cómo separas agua y arena?', ['Filtrando', 'Con un imán', 'Soplando'], '**Filtrando**.'),
    sc('¿Cuántos planetas tiene el sistema solar?', ['8', '5', '12'], 'Tiene **8 planetas**.'),
    tf('Los reptiles tienen la piel cubierta de escamas.', true, 'Como la **babilla** y la **iguana**.'),
    mc('¿Cuáles son vertebrados? (marca todos)', ['Tortuga', 'Gallina', 'Delfín'], ['Mariposa', 'Lombriz'], 'La mariposa y la lombriz son **invertebrados**.'),
  ],
}
