import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Revoluciones y participación',
  summary: 'Ilustración y Revolución francesa, Revolución industrial, independencias americanas, Colombia en el siglo XIX, mecanismos de participación y población para 8.º.',
  description: 'Un curso para **8.º** que analiza las **revoluciones** que crearon el mundo moderno (política e industrial), las **independencias** de América y la construcción de Colombia en el siglo XIX. También estudia los **mecanismos de participación** ciudadana y la dinámica de la población.',
  c: 'SC-2',
  objectives: ['Explicar las ideas de la Ilustración y la Revolución francesa.', 'Analizar las consecuencias de la Revolución industrial.', 'Comparar procesos de independencia en América.', 'Relacionar las constituciones del siglo XIX con los conflictos del país.', 'Usar los mecanismos de participación ciudadana.'],
  glossary: [['Ilustración', 'Movimiento del siglo XVIII que confiaba en la razón, la ciencia y la libertad.'], ['soberanía popular', 'Idea de que el poder reside en el pueblo.'], ['Revolución industrial', 'Cambio de la producción artesanal a la producción con máquinas y fábricas.'], ['mecanismo de participación', 'Herramienta para que los ciudadanos intervengan en las decisiones públicas.']],
  modules: [
    {
      key: 'ilustracion-y-revolucion-francesa',
      title: 'Ilustración y Revolución francesa',
      lessons: [
        {
          key: 'ideas-de-la-ilustracion',
          title: 'Las ideas de la Ilustración',
          md: `## La razón contra el absolutismo (siglo XVIII)

| Pensador | Idea |
|---|---|
| **Montesquieu** | División de poderes (ejecutivo, legislativo y judicial) |
| **Rousseau** | Soberanía popular y contrato social |
| **Voltaire** | Tolerancia religiosa y libertad de expresión |
| **Locke** | Derechos naturales: vida, libertad y propiedad |

Criticaban el **absolutismo** (el rey con todo el poder) y defendían la **razón**, la **ciencia** y la **libertad**.`,
          items: deParejas((p) => `¿Qué idea se asocia principalmente con **${p}**?`, [['Montesquieu', 'División de poderes'], ['Rousseau', 'Soberanía popular'], ['Voltaire', 'Tolerancia y libertad de expresión'], ['Locke', 'Derechos naturales a la vida, la libertad y la propiedad']], (p, i) => `${p}: **${i.toLowerCase()}**.`),
        },
        {
          key: 'revolucion-francesa',
          title: 'La Revolución francesa (1789)',
          md: `## Libertad, igualdad, fraternidad

**Causas**: crisis económica, impuestos que solo pagaba el tercer estado (burguesía y campesinos), ideas ilustradas y el absolutismo de Luis XVI.

**Hechos clave**:
- **14 de julio de 1789**: toma de la **Bastilla**.
- **Declaración de los Derechos del Hombre y del Ciudadano** (1789).
- Fin de la monarquía y ejecución del rey (1793); etapa del **Terror**.
- Ascenso de **Napoleón** (1799).

**Legado**: fin de privilegios, igualdad ante la ley, idea de **ciudadanía**.`,
          items: [
            sc('¿Qué hecho simboliza el inicio de la Revolución francesa?', ['La toma de la Bastilla', 'La Batalla de Boyacá', 'La caída de Roma'], 'El **14 de julio de 1789**.'),
            sc('¿Cuál era el lema de la Revolución francesa?', ['Libertad, igualdad, fraternidad', 'Orden y progreso', 'Dios, patria y rey'], '**Libertad, igualdad, fraternidad**.'),
            sc('¿Qué documento se aprobó en 1789?', ['La Declaración de los Derechos del Hombre y del Ciudadano', 'La Constitución de 1991', 'El Código de Hammurabi'], 'La **Declaración de los Derechos del Hombre**.'),
            tf('Antonio Nariño tradujo e imprimió en Santafé los Derechos del Hombre.', true, 'Lo hizo en **1793/1794**, y fue encarcelado por ello.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué es el absolutismo?', ['Un sistema en que el rey concentra todo el poder', 'Un tipo de democracia', 'Una religión'], 'El rey tiene **todo el poder**.'),
        sc('¿Quién propuso la división de poderes?', ['Montesquieu', 'Napoleón', 'Luis XVI'], '**Montesquieu**.'),
        sc('¿Qué grupo pagaba casi todos los impuestos en Francia antes de 1789?', ['El tercer estado', 'La nobleza', 'El clero'], 'El **tercer estado**.'),
        tf('La Revolución francesa influyó en las independencias de América.', true, 'Sus ideas inspiraron a los **criollos**.'),
      ],
    },
    {
      key: 'revolucion-industrial',
      title: 'La Revolución industrial',
      lessons: [
        {
          key: 'maquinas-y-fabricas',
          title: 'Máquinas y fábricas',
          md: `## De taller a fábrica (desde 1760, Inglaterra)

- La **máquina de vapor** (mejorada por James Watt) impulsó fábricas, trenes y barcos.
- La industria **textil** fue la primera en mecanizarse.
- El **carbón** y el **hierro** se volvieron clave.
- El **ferrocarril** acortó distancias.

Se pasó de producir a mano en talleres a producir **en serie** con máquinas, en grandes **fábricas**.`,
          items: [
            sc('¿En qué país comenzó la Revolución industrial?', ['Inglaterra', 'Colombia', 'Japón'], 'En **Inglaterra**, hacia 1760.'),
            sc('¿Qué invento fue clave en la Revolución industrial?', ['La máquina de vapor', 'El celular', 'La imprenta'], 'La **máquina de vapor**.'),
            sc('¿Qué industria se mecanizó primero?', ['La textil', 'La aeronáutica', 'La informática'], 'La **textil**.'),
            tf('La Revolución industrial cambió la producción artesanal por la producción con máquinas.', true, 'Ese es su **rasgo central**.'),
          ],
        },
        {
          key: 'consecuencias-sociales',
          title: 'Consecuencias sociales',
          md: `## Ciudades, obreros y nuevas ideas

- **Urbanización**: millones migraron del campo a las ciudades.
- **Proletariado**: obreros con jornadas de 14–16 horas, **trabajo infantil** y salarios bajos.
- **Burguesía industrial**: dueños de fábricas.
- Nacen los **sindicatos** y nuevas ideologías: **liberalismo económico** (Adam Smith), **socialismo** (Marx).
- **Contaminación** por el carbón: comienza el impacto ambiental industrial.`,
          items: [
            sc('¿Cómo se llamaba la clase de los obreros de las fábricas?', ['Proletariado', 'Nobleza', 'Clero'], 'El **proletariado**.'),
            sc('¿Qué organizaciones crearon los obreros para defender sus derechos?', ['Sindicatos', 'Feudos', 'Monasterios'], 'Los **sindicatos**.'),
            mc('¿Cuáles fueron consecuencias de la Revolución industrial? (marca todas)', ['Crecimiento de las ciudades', 'Trabajo infantil en fábricas', 'Contaminación'], ['Desaparición de las ciudades'], 'Las ciudades **crecieron**.'),
            match('Une cada pensador con su ideología.', [['Adam Smith', 'liberalismo económico'], ['Karl Marx', 'socialismo']], 'Respuestas distintas a la **industrialización**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué fenómeno ocurrió cuando la gente migró del campo a la ciudad?', ['Urbanización', 'Feudalización', 'Desertificación'], '**Urbanización**.'),
        sc('¿Qué combustible fue clave en la Revolución industrial?', ['El carbón', 'La energía solar', 'El hidrógeno'], 'El **carbón**.'),
        tf('Durante la Revolución industrial las jornadas laborales eran cortas.', false, 'Eran de **14 a 16 horas**.'),
        sc('¿Qué medio de transporte se expandió con la Revolución industrial?', ['El ferrocarril', 'El avión', 'El cohete'], 'El **ferrocarril**.'),
      ],
    },
    {
      key: 'independencias-americanas',
      title: 'Independencias americanas',
      lessons: [
        {
          key: 'procesos-de-independencia',
          title: 'Un continente que se libera',
          md: `## Distintos caminos (1776–1825)

| País | Año | Rasgo |
|---|---|---|
| **Estados Unidos** | 1776 | Primera independencia; república federal |
| **Haití** | 1804 | Revolución de personas esclavizadas; primera república negra |
| **Colombia** | 1810–1819 | Bolívar y Santander; Batalla de Boyacá |
| **México** | 1810–1821 | Hidalgo y el "Grito de Dolores" |
| **Argentina, Chile, Perú** | 1816–1824 | San Martín cruza los Andes |

La batalla de **Ayacucho** (1824) puso fin al dominio español en Suramérica.`,
          items: [
            sc('¿Qué país fue la primera república negra del mundo?', ['Haití', 'Cuba', 'Brasil'], '**Haití**, en 1804.'),
            sc('¿Qué libertador cruzó los Andes para liberar Chile y Perú?', ['José de San Martín', 'Napoleón', 'Policarpa Salavarrieta'], '**José de San Martín**.'),
            ord('Ordena estas independencias.', ['Estados Unidos (1776)', 'Haití (1804)', 'Colombia (1819)'], 'Ese es el orden **cronológico**.'),
            tf('La batalla de Ayacucho (1824) puso fin al dominio español en Suramérica.', true, 'Fue la **última gran batalla**.'),
          ],
        },
        {
          key: 'colombia-siglo-xix',
          title: 'Colombia en el siglo XIX',
          md: `## Constituciones y conflictos

- **1853**: Constitución liberal (sufragio universal masculino).
- **1863**: **Constitución de Rionegro**: federalismo radical (Estados Unidos de Colombia).
- **1886**: **Regeneración** (Rafael Núñez): centralismo, Iglesia católica como religión oficial; rigió hasta **1991**.

Conflicto central: **federalismo vs. centralismo** y el papel de la Iglesia, entre liberales y conservadores. Hubo muchas **guerras civiles**, que culminaron en la **Guerra de los Mil Días** (1899–1902).`,
          items: [
            match('Une cada constitución con su característica.', [['Rionegro (1863)', 'federalismo radical'], ['1886', 'centralismo y Regeneración'], ['1991', 'Estado social de derecho']], 'Así cambió la **organización del Estado**.'),
            sc('¿Quién lideró la Regeneración?', ['Rafael Núñez', 'Simón Bolívar', 'Jorge Eliécer Gaitán'], '**Rafael Núñez**.'),
            sc('¿Hasta qué año rigió la Constitución de 1886?', ['1991', '1910', '1953'], 'Hasta **1991**.'),
            tf('El debate entre federalismo y centralismo causó conflictos en el siglo XIX.', true, 'Fue uno de los **ejes** de las guerras civiles.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué país se independizó primero en América?', ['Estados Unidos', 'Colombia', 'Perú'], '**Estados Unidos** (1776).'),
        sc('¿Cómo se llamó Colombia con la Constitución de Rionegro?', ['Estados Unidos de Colombia', 'Gran Colombia', 'Nueva Granada'], '**Estados Unidos de Colombia**.'),
        sc('¿Qué sistema estableció la Constitución de 1886?', ['Centralismo', 'Federalismo radical', 'Monarquía'], '**Centralismo**.'),
        tf('La independencia de Haití fue liderada por personas que habían sido esclavizadas.', true, 'Fue una **revolución de esclavizados**.'),
      ],
    },
    {
      key: 'participacion-ciudadana',
      title: 'Participación ciudadana',
      lessons: [
        {
          key: 'mecanismos-de-participacion',
          title: 'Mecanismos de participación',
          md: `## La democracia no es solo votar

La **Constitución de 1991** (artículo 103) creó mecanismos para que los ciudadanos participen:

| Mecanismo | Para qué |
|---|---|
| **Voto** | Elegir gobernantes |
| **Plebiscito** | Aprobar o rechazar una decisión del presidente |
| **Referendo** | Aprobar o derogar una norma |
| **Consulta popular** | Decidir un asunto de interés nacional, departamental o local |
| **Cabildo abierto** | Discutir asuntos con el concejo municipal |
| **Iniciativa popular legislativa** | Presentar proyectos de ley |
| **Revocatoria del mandato** | Quitar el cargo a un alcalde o gobernador |`,
          items: deParejas((x) => `¿Qué mecanismo permite ${x}?`, [['quitarle el cargo a un alcalde que incumple', 'Revocatoria del mandato'], ['que los ciudadanos presenten un proyecto de ley', 'Iniciativa popular legislativa'], ['aprobar o derogar una norma mediante votación', 'Referendo'], ['discutir con el concejo un asunto del municipio', 'Cabildo abierto']], (x, m) => `Ese mecanismo es la **${m.toLowerCase()}**.`),
        },
        {
          key: 'proteger-derechos',
          title: 'Mecanismos para proteger derechos',
          md: `## Herramientas al alcance de todos

- **Acción de tutela**: protege **derechos fundamentales** (vida, salud, educación); el juez decide en **10 días**. No necesita abogado.
- **Derecho de petición**: solicitar información o actuaciones a una entidad; debe responder (en general en **15 días hábiles**).
- **Acción popular**: protege derechos **colectivos** (ambiente, espacio público).
- **Acción de cumplimiento**: exige que se cumpla una ley.`,
          items: [
            sc('A un estudiante le niegan el cupo escolar sin razón. ¿Qué mecanismo protege su derecho a la educación?', ['La acción de tutela', 'El plebiscito', 'El cabildo abierto'], 'La educación es un derecho fundamental: **tutela**.'),
            sc('¿Qué mecanismo sirve para pedir información a una entidad pública?', ['El derecho de petición', 'La revocatoria', 'El referendo'], 'El **derecho de petición**.'),
            sc('Una empresa contamina un río del municipio. ¿Qué acción protege ese derecho colectivo?', ['La acción popular', 'La tutela individual', 'El voto'], 'Los derechos **colectivos** se protegen con la **acción popular**.'),
            tf('Para presentar una tutela es obligatorio tener abogado.', false, 'Cualquier persona puede **presentarla directamente**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué artículo de la Constitución establece los mecanismos de participación?', ['El 103', 'El 1', 'El 500'], 'El **artículo 103**.'),
        sc('¿Cuánto tiempo tiene un juez para decidir una tutela?', ['10 días', '1 año', '6 meses'], '**10 días**.'),
        tf('El cabildo abierto permite discutir asuntos con el concejo municipal.', true, 'Es un espacio de **deliberación**.'),
        sc('¿Qué mecanismo permite al presidente consultar al pueblo sobre una decisión?', ['El plebiscito', 'La tutela', 'La acción popular'], 'El **plebiscito**.'),
      ],
    },
    {
      key: 'poblacion',
      title: 'La población',
      lessons: [
        {
          key: 'dinamica-de-la-poblacion',
          title: 'Dinámica de la población',
          md: `## ¿Cómo cambia la población?

- **Natalidad**: nacimientos por cada mil habitantes.
- **Mortalidad**: muertes por cada mil habitantes.
- **Crecimiento natural** = natalidad − mortalidad.
- **Migración**: llegada (inmigración) y salida (emigración) de personas.

En Colombia, según el **DANE**, la población supera los **52 millones**; más del **75 %** vive en zonas urbanas. En los últimos años llegaron millones de **migrantes venezolanos**.`,
          items: [
            sc('¿Cómo se calcula el crecimiento natural?', ['Natalidad menos mortalidad', 'Natalidad más mortalidad', 'Solo la migración'], '**Natalidad − mortalidad**.'),
            sc('¿Qué entidad hace los censos de población en Colombia?', ['El DANE', 'La Fiscalía', 'El ICBF'], 'El **DANE**.'),
            sc('¿Dónde vive la mayoría de la población colombiana?', ['En zonas urbanas', 'En zonas rurales', 'En islas'], 'Más del **75 %** vive en ciudades.'),
            tf('La emigración es la salida de personas de un país.', true, 'La **inmigración** es la llegada.'),
          ],
        },
        {
          key: 'piramides-de-poblacion',
          title: 'Pirámides de población',
          md: `## La forma dice mucho

Una **pirámide de población** muestra cuántas personas hay por **edad** y **sexo**.

- **Base ancha** (pirámide progresiva): muchos niños, alta natalidad → población joven.
- **Base estrecha** (regresiva): pocos nacimientos y muchos adultos mayores → población envejecida.

Colombia está pasando de una pirámide **progresiva** a una más **estacionaria**: nacen menos niños y la gente vive más.`,
          items: [
            sc('¿Qué indica una pirámide de población con base ancha?', ['Muchos nacimientos y población joven', 'Población envejecida', 'Que no hay niños'], 'Base ancha = **alta natalidad**.'),
            sc('¿Qué tendencia muestra Colombia?', ['Nacen menos niños y la población envejece', 'Cada vez nacen más niños', 'No hay cambios'], 'La población está **envejeciendo**.'),
            tf('Una pirámide de población muestra la cantidad de personas por edad y sexo.', true, 'Así se lee una **pirámide poblacional**.'),
            sc('¿Qué reto trae una población envejecida?', ['Garantizar pensiones y salud para adultos mayores', 'Construir más colegios infantiles', 'Ninguno'], 'Más adultos mayores demandan **pensiones y salud**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué es la natalidad?', ['El número de nacimientos en relación con la población', 'El número de migrantes', 'La cantidad de ciudades'], 'Mide los **nacimientos**.'),
        sc('Una pirámide de base estrecha indica…', ['población envejecida', 'población muy joven', 'alta natalidad'], 'Pocos nacimientos: **envejecida**.'),
        tf('Colombia ha recibido millones de migrantes venezolanos en los últimos años.', true, 'Es uno de los mayores **flujos migratorios** de la región.'),
        sc('¿Qué fenómeno es la llegada de personas a un país?', ['Inmigración', 'Emigración', 'Mortalidad'], 'La **inmigración**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué pensador defendió la soberanía popular?', ['Rousseau', 'Luis XVI', 'Adam Smith'], '**Rousseau**.'),
    sc('¿Qué hecho de 1789 marcó el inicio de la Revolución francesa?', ['La toma de la Bastilla', 'La Batalla de Boyacá', 'La invención del vapor'], 'La **toma de la Bastilla**.'),
    sc('¿Qué clase social trabajaba en las fábricas de la Revolución industrial?', ['El proletariado', 'La nobleza feudal', 'Los encomenderos'], 'El **proletariado**.'),
    sc('¿Qué país logró su independencia mediante una revolución de personas esclavizadas?', ['Haití', 'Estados Unidos', 'Argentina'], '**Haití**.'),
    sc('¿Qué constitución colombiana fue federalista radical?', ['La de Rionegro (1863)', 'La de 1886', 'La de 1991'], 'La de **Rionegro**.'),
    sc('¿Qué guerra civil terminó en 1902?', ['La Guerra de los Mil Días', 'La Guerra de Independencia', 'La Primera Guerra Mundial'], 'La **Guerra de los Mil Días**.'),
    sc('¿Qué mecanismo protege los derechos fundamentales de forma rápida?', ['La tutela', 'El referendo', 'El plebiscito'], 'La **tutela**.'),
    sc('¿Qué mecanismo permite quitarle el cargo a un gobernador?', ['La revocatoria del mandato', 'El derecho de petición', 'El cabildo abierto'], 'La **revocatoria del mandato**.'),
    sc('¿Qué entidad realiza el censo en Colombia?', ['El DANE', 'La Registraduría', 'El Congreso'], 'El **DANE**.'),
    sc('Una pirámide con base ancha corresponde a una población…', ['joven', 'envejecida', 'sin niños'], '**Joven**.'),
    tf('La Constitución de 1991 creó mecanismos de participación como el plebiscito y el referendo.', true, 'Están en el **artículo 103**.'),
    mc('¿Cuáles fueron consecuencias de la Revolución industrial? (marca todas)', ['Urbanización', 'Nacimiento de los sindicatos'], ['Fin de las fábricas', 'Regreso al feudalismo'], 'Crecieron las ciudades y los **obreros se organizaron**.'),
    match('Une cada mecanismo con su uso.', [['Derecho de petición', 'solicitar información a una entidad'], ['Acción popular', 'proteger derechos colectivos'], ['Voto', 'elegir gobernantes']], 'Herramientas de la **ciudadanía**.'),
    ord('Ordena estos hechos.', ['Independencia de Estados Unidos', 'Revolución francesa', 'Batalla de Boyacá', 'Constitución de 1886'], '1776, 1789, 1819 y 1886.'),
  ],
}
