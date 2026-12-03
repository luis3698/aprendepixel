import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Mi municipio y mi departamento',
  summary: 'Municipio y departamento, autoridades y gobierno escolar, relieve y pisos térmicos, y símbolos patrios para 3.º.',
  description: 'Un curso para **3.º** que explica cómo se organiza el lugar donde vives: el **municipio** y el **departamento**, sus autoridades y el **gobierno escolar**. También el relieve, el clima según la altura y los símbolos que nos identifican como colombianos.',
  c: 'SC-1',
  objectives: ['Diferenciar municipio y departamento.', 'Reconocer las autoridades y el gobierno escolar.', 'Relacionar el relieve con los pisos térmicos.', 'Conocer los símbolos patrios de Colombia.'],
  glossary: [['municipio', 'Territorio con un alcalde y un concejo; tiene una cabecera y zonas rurales.'], ['departamento', 'Unión de varios municipios, gobernada por un gobernador.'], ['piso térmico', 'Franja de altura con un clima parecido.'], ['personero estudiantil', 'Estudiante elegido para promover los derechos y deberes en el colegio.']],
  modules: [
    {
      key: 'municipio-y-departamento',
      title: 'Municipio y departamento',
      lessons: [
        {
          key: 'el-municipio',
          title: 'El municipio',
          md: `## Donde vivimos

El **municipio** es la división básica del territorio colombiano. Tiene:

- Una **cabecera municipal** (el casco urbano).
- **Zona rural**, dividida en **veredas** y **corregimientos**.
- Un **alcalde** o **alcaldesa**, elegido por voto popular, que administra.
- Un **concejo municipal**, que hace los acuerdos (normas) del municipio.

Colombia tiene más de **1.100 municipios**.`,
          items: [
            sc('¿Quién administra un municipio?', ['El alcalde o la alcaldesa', 'El gobernador', 'El presidente'], 'El municipio lo administra el **alcalde**.'),
            sc('¿Cómo se llama el casco urbano de un municipio?', ['Cabecera municipal', 'Vereda', 'Departamento'], 'Es la **cabecera municipal**.'),
            tf('Las veredas forman parte de la zona rural del municipio.', true, 'La zona rural se divide en **veredas y corregimientos**.'),
            sc('¿Quién elige al alcalde?', ['Los ciudadanos con su voto', 'El rector del colegio', 'El presidente'], 'Se elige por **voto popular**.'),
          ],
        },
        {
          key: 'el-departamento',
          title: 'El departamento',
          md: `## Muchos municipios juntos

Un **departamento** agrupa varios municipios. Tiene:

- Un **gobernador** o **gobernadora**, elegido por voto.
- Una **asamblea departamental**.
- Una **capital**: el municipio donde está la gobernación.

Colombia tiene **32 departamentos** y un **Distrito Capital** (Bogotá).

| Departamento | Capital |
|---|---|
| Antioquia | Medellín |
| Atlántico | Barranquilla |
| Valle del Cauca | Cali |
| Santander | Bucaramanga |`,
          items: [
            ...deParejas((d) => `¿Cuál es la capital de **${d}**?`, [['Antioquia', 'Medellín'], ['Atlántico', 'Barranquilla'], ['Santander', 'Bucaramanga']], (d, c) => `La capital de ${d} es **${c}**.`),
            sc('¿Quién gobierna un departamento?', ['El gobernador', 'El alcalde', 'El concejal'], 'El **gobernador**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cuántos departamentos tiene Colombia?', ['32', '11', '100'], '**32 departamentos** y el Distrito Capital.'),
        match('Une cada territorio con su autoridad.', [['Municipio', 'alcalde'], ['Departamento', 'gobernador']], 'Cada nivel tiene su **autoridad**.'),
        sc('¿Cuál es la capital del Valle del Cauca?', ['Cali', 'Pasto', 'Neiva'], '**Cali**.'),
      ],
    },
    {
      key: 'gobierno-y-participacion',
      title: 'Gobierno escolar y participación',
      lessons: [
        {
          key: 'gobierno-escolar',
          title: 'El gobierno escolar',
          md: `## Participamos en el colegio

El **gobierno escolar** permite que estudiantes, profesores y familias participen en las decisiones del colegio:

- **Personero estudiantil**: un estudiante de grado 11 que promueve los derechos y deberes.
- **Representante de curso**: lleva la voz de su grupo.
- **Consejo estudiantil**: reúne a los representantes.
- **Consejo directivo**: rector, profesores, padres, estudiantes y exalumnos.

Se elige por **votación**, como en la democracia del país.`,
          items: [
            sc('¿Qué hace el personero estudiantil?', ['Promueve los derechos y deberes de los estudiantes', 'Califica los exámenes', 'Cocina en el restaurante escolar'], 'El **personero** vela por derechos y deberes.'),
            sc('¿Cómo se elige al representante de curso?', ['Por votación de los compañeros', 'Por sorteo del rector', 'Por ser el más alto'], 'Se elige **votando**.'),
            tf('En el gobierno escolar participan estudiantes, profesores y familias.', true, 'Es un espacio **democrático**.'),
            mc('¿Quiénes forman parte del gobierno escolar? (marca todos)', ['El personero estudiantil', 'El consejo estudiantil'], ['El alcalde', 'El gobernador'], 'El alcalde y el gobernador son autoridades del **municipio y el departamento**.'),
          ],
        },
        {
          key: 'votar-y-elegir',
          title: 'Votar y elegir',
          md: `## La democracia

**Democracia** significa que el poder viene del **pueblo**. Las personas eligen a sus gobernantes con el **voto**.

Reglas de una buena elección:
1. Conocer las **propuestas** de los candidatos.
2. Votar de forma **libre** y **secreta**.
3. **Respetar** el resultado.
4. Hacer **seguimiento** a quien fue elegido.`,
          items: [
            ord('Ordena los pasos de una elección escolar.', ['Conocer las propuestas', 'Votar en secreto', 'Contar los votos', 'Respetar el resultado'], 'Así funciona una **elección democrática**.'),
            sc('¿Qué significa democracia?', ['El poder viene del pueblo', 'Manda una sola persona para siempre', 'No hay reglas'], 'Democracia: **gobierno del pueblo**.'),
            tf('El voto debe ser secreto.', true, 'El voto **secreto** protege la libertad de elegir.'),
            sc('Tu candidato perdió la elección. ¿Qué es lo correcto?', ['Respetar el resultado', 'Romper los tarjetones', 'Insultar al ganador'], 'En democracia se **respeta** el resultado.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué estudiante defiende los derechos de los demás en el colegio?', ['El personero', 'El monitor de deportes', 'El bibliotecario'], 'El **personero**.'),
        tf('Antes de votar es bueno conocer las propuestas de los candidatos.', true, 'Así se vota **con información**.'),
        sc('¿Con qué elegimos a nuestros representantes?', ['Con el voto', 'Con una pelea', 'Con un sorteo'], 'Con el **voto**.'),
      ],
    },
    {
      key: 'relieve-y-simbolos',
      title: 'Relieve, clima y símbolos',
      lessons: [
        {
          key: 'relieve-y-pisos-termicos',
          title: 'Relieve y pisos térmicos',
          md: `## Entre más alto, más frío

El **relieve** son las formas del terreno: montañas, valles, llanuras, mesetas.

En Colombia, por estar cerca de la línea del ecuador, el clima depende sobre todo de la **altura**:

| Piso térmico | Altura aprox. | Ejemplo | Cultivos |
|---|---|---|---|
| Cálido | 0 – 1.000 m | Cartagena | plátano, cacao |
| Templado | 1.000 – 2.000 m | Medellín | café |
| Frío | 2.000 – 3.000 m | Bogotá | papa |
| Páramo | más de 3.000 m | Sumapaz | frailejones |`,
          items: [
            sc('¿En qué piso térmico se cultiva mucho café?', ['Templado', 'Páramo', 'Cálido extremo'], 'El café crece bien en clima **templado**.'),
            sc('¿Qué pasa con la temperatura cuando subimos una montaña?', ['Baja', 'Sube', 'No cambia'], 'A mayor altura, **más frío**.'),
            match('Une cada ciudad con su piso térmico.', [['Cartagena', 'cálido'], ['Bogotá', 'frío'], ['Medellín', 'templado']], 'Depende de la **altura** de cada ciudad.'),
            tf('El páramo es el piso térmico más frío de los mencionados.', true, 'Está por encima de los **3.000 m**.'),
          ],
        },
        {
          key: 'simbolos-patrios',
          title: 'Símbolos patrios',
          md: `## Lo que nos identifica

Colombia tiene tres **símbolos patrios**:

1. **La bandera**: amarillo (riqueza), azul (mares y ríos) y rojo (la sangre de quienes lucharon por la independencia).
2. **El escudo**: tiene un **cóndor**, una granada, cuernos de la abundancia, un gorro frigio y el **istmo de Panamá**.
3. **El himno nacional**: letra de **Rafael Núñez** y música de **Oreste Sindici**.

Los símbolos se **respetan**: nos ponemos de pie al escuchar el himno.`,
          items: [
            ord('Ordena los colores de la bandera de Colombia de arriba hacia abajo.', ['Amarillo', 'Azul', 'Rojo'], 'Amarillo, azul y rojo.'),
            sc('¿Qué ave aparece en el escudo de Colombia?', ['El cóndor', 'El colibrí', 'La garza'], 'El **cóndor de los Andes**.'),
            sc('¿Qué representa el color azul de la bandera?', ['Los mares y ríos', 'La sangre', 'El oro'], 'Representa **los mares y los ríos**.'),
            tf('Al escuchar el himno nacional nos ponemos de pie en señal de respeto.', true, 'Es una forma de **respeto** a los símbolos.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cuáles son los tres símbolos patrios de Colombia?', ['Bandera, escudo e himno', 'Café, flores y esmeraldas', 'Río, montaña y mar'], 'Son la **bandera, el escudo y el himno**.'),
        sc('¿Qué cultivo es típico del clima frío?', ['La papa', 'El cacao', 'El banano'], 'La **papa** se da en clima frío.'),
        tf('En Colombia el clima depende mucho de la altura.', true, 'Por eso hay **pisos térmicos**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué autoridad tiene el municipio?', ['Alcalde', 'Gobernador', 'Rey'], 'El **alcalde**.'),
    sc('¿Cuál es la capital de Atlántico?', ['Barranquilla', 'Santa Marta', 'Montería'], '**Barranquilla**.'),
    sc('¿Qué cargo del gobierno escolar ocupa un estudiante de grado 11?', ['Personero estudiantil', 'Rector', 'Gobernador'], 'El **personero**.'),
    sc('¿Qué es la democracia?', ['El gobierno en el que el pueblo elige', 'Un tipo de clima', 'Un símbolo patrio'], 'El poder viene **del pueblo**.'),
    sc('Medellín tiene clima templado porque…', ['está a una altura media', 'está junto al mar', 'está en el páramo'], 'Su **altura** (cerca de 1.500 m) le da clima templado.'),
    sc('¿Qué color de la bandera representa la sangre de los patriotas?', ['Rojo', 'Azul', 'Amarillo'], 'El **rojo**.'),
    tf('El departamento agrupa varios municipios.', true, 'Por eso tiene un **gobernador**.'),
    mc('¿Qué aparece en el escudo de Colombia? (marca todos)', ['Un cóndor', 'El istmo de Panamá'], ['Un colibrí', 'Un frailejón'], 'El escudo tiene **cóndor, granada, cuernos de la abundancia, gorro frigio e istmo**.'),
  ],
}
