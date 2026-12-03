import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Regiones y primeros pobladores',
  summary: 'Regiones naturales de Colombia, pueblos indígenas precolombinos, la Conquista y la Colonia, y los derechos de los niños para 4.º.',
  description: 'Un curso para **4.º** que recorre las **seis regiones naturales** de Colombia, conoce a los **pueblos indígenas** que vivían aquí antes de 1492, explica la **Conquista y la Colonia** y repasa los derechos de niños, niñas y adolescentes.',
  c: 'SC-1',
  objectives: ['Ubicar y describir las regiones naturales de Colombia.', 'Reconocer culturas indígenas precolombinas.', 'Explicar los cambios que trajo la Conquista.', 'Describir la sociedad colonial.', 'Identificar derechos de la niñez y quién los protege.'],
  glossary: [['región natural', 'Zona con relieve, clima y vegetación parecidos.'], ['precolombino', 'Anterior a la llegada de Cristóbal Colón a América (1492).'], ['encomienda', 'Sistema colonial en el que un español recibía indígenas para que le trabajaran y pagaran tributo.'], ['mestizaje', 'Mezcla de pueblos y culturas.']],
  modules: [
    {
      key: 'regiones-naturales',
      title: 'Regiones naturales de Colombia',
      lessons: [
        {
          key: 'seis-regiones',
          title: 'Las seis regiones',
          md: `## Un país diverso

| Región | Rasgos |
|---|---|
| **Andina** | Tres cordilleras, valles; allí vive la mayoría de la población. |
| **Caribe** | Llanuras, ciénagas, la Sierra Nevada de Santa Marta y el desierto de La Guajira. |
| **Pacífica** | Muy lluviosa, selvas y manglares; población mayoritariamente afrodescendiente. |
| **Orinoquía** | Llanos con ganadería y ríos que van al Orinoco. |
| **Amazonía** | La selva más grande del mundo, muchos pueblos indígenas. |
| **Insular** | Islas: San Andrés, Providencia, Gorgona, Malpelo. |`,
          items: deParejas((r) => `¿Qué región natural tiene ${r}?`, [['tres cordilleras y la mayor parte de la población', 'Andina'], ['grandes llanuras dedicadas a la ganadería', 'Orinoquía'], ['las islas de San Andrés y Providencia', 'Insular']], (r, n) => `Esa es la región **${n}**.`),
        },
        {
          key: 'recursos-y-cultura-regional',
          title: 'Riqueza de cada región',
          md: `## Cada región aporta algo

- **Andina**: café, flores, papa; grandes ciudades.
- **Caribe**: puertos, ganadería, carbón; vallenato y cumbia.
- **Pacífica**: pesca, madera, oro; currulao y marimba.
- **Orinoquía**: ganado, arroz, petróleo; joropo.
- **Amazonía**: biodiversidad, saberes indígenas.
- **Insular**: turismo; cultura raizal y lengua creole.

La **diversidad cultural** es una riqueza de Colombia.`,
          items: [
            match('Une cada región con un ritmo musical típico.', [['Caribe', 'vallenato'], ['Pacífica', 'currulao'], ['Orinoquía', 'joropo']], 'Cada región tiene su **música**.'),
            sc('¿En qué región se habla creole y vive el pueblo raizal?', ['Insular', 'Andina', 'Amazonía'], 'En **San Andrés y Providencia**.'),
            tf('La Amazonía es importante por su enorme biodiversidad.', true, 'Es una de las regiones con **más especies** del planeta.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué región es la más lluviosa?', ['Pacífica', 'Caribe', 'Orinoquía'], 'La región **Pacífica** es de las más lluviosas del mundo.'),
        sc('¿Dónde está el desierto de La Guajira?', ['Región Caribe', 'Región Amazonía', 'Región Insular'], 'En la región **Caribe**.'),
        sc('¿Cuántas regiones naturales tiene Colombia?', ['6', '3', '10'], 'Tiene **6** regiones naturales.'),
        tf('La diversidad cultural es una riqueza del país.', true, 'Cada región aporta **cultura y saberes**.'),
      ],
    },
    {
      key: 'pueblos-precolombinos',
      title: 'Pueblos precolombinos',
      lessons: [
        {
          key: 'culturas-indigenas',
          title: 'Culturas indígenas',
          md: `## Antes de 1492

Mucho antes de la llegada de los europeos, en el territorio que hoy es Colombia vivían pueblos con culturas avanzadas:

| Pueblo | Dónde | Qué destacaba |
|---|---|---|
| **Muiscas** | Altiplano cundiboyacense | Orfebrería, sal, comercio; la leyenda de El Dorado |
| **Taironas** | Sierra Nevada de Santa Marta | Ciudades de piedra (Ciudad Perdida), terrazas |
| **Zenúes** | Llanuras del Caribe | Canales para controlar las inundaciones |
| **San Agustín** | Alto Magdalena (Huila) | Grandes estatuas de piedra |`,
          items: deParejas((p) => `¿Por qué se reconoce a los **${p}**?`, [['muiscas', 'Orfebrería y la ceremonia de El Dorado'], ['taironas', 'Ciudades de piedra en la Sierra Nevada'], ['zenúes', 'Canales para controlar las inundaciones']], (p, r) => `Los ${p} son conocidos por **${r.toLowerCase()}**.`),
        },
        {
          key: 'herencia-indigena',
          title: 'Una herencia viva',
          md: `## Los pueblos indígenas hoy

En Colombia viven hoy más de **100 pueblos indígenas** que hablan unas **65 lenguas** propias: wayuu, nasa, emberá, kogui, arhuaco, entre muchos otros.

Su herencia está en:
- **Palabras**: chócolo, totuma, cancha.
- **Alimentos**: maíz, papa, yuca, cacao.
- **Saberes**: medicina tradicional, cuidado de la tierra.

La Constitución de 1991 reconoce a Colombia como un país **pluriétnico y multicultural**.`,
          items: [
            sc('¿Qué alimento de origen americano cultivaban los pueblos indígenas?', ['El maíz', 'El trigo', 'El arroz'], 'El **maíz** es originario de América.'),
            tf('Hoy en Colombia todavía viven muchos pueblos indígenas con sus lenguas.', true, 'Hay más de **100 pueblos** y unas **65 lenguas** nativas.'),
            sc('¿Qué significa que Colombia es pluriétnica y multicultural?', ['Que en ella conviven muchos pueblos y culturas', 'Que todos hablan la misma lengua', 'Que solo hay una cultura'], 'Reconoce la **diversidad** de pueblos y culturas.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué pueblo construyó Ciudad Perdida?', ['Los taironas', 'Los muiscas', 'Los zenúes'], 'Los **taironas**.'),
        sc('¿Dónde está el parque arqueológico de San Agustín?', ['En el Huila', 'En La Guajira', 'En Nariño'], 'En el **Huila**.'),
        sc('¿Con qué leyenda se relaciona a los muiscas?', ['El Dorado', 'La Llorona', 'El Mohán'], 'La ceremonia de **El Dorado** en la laguna de Guatavita.'),
        tf('Los pueblos indígenas llegaron a Colombia después de los españoles.', false, 'Vivían aquí **miles de años antes**.'),
      ],
    },
    {
      key: 'conquista-y-colonia',
      title: 'Conquista y Colonia',
      lessons: [
        {
          key: 'la-conquista',
          title: 'La llegada de los europeos',
          md: `## Un encuentro desigual

En **1492**, Cristóbal Colón llegó a América. Después llegaron los **conquistadores** españoles al territorio colombiano:

- **1525**: Rodrigo de Bastidas funda **Santa Marta**.
- **1533**: Pedro de Heredia funda **Cartagena**.
- **1538**: Gonzalo Jiménez de Quesada funda **Santafé de Bogotá**.

Consecuencias: muerte de muchos indígenas por **guerras** y **enfermedades** traídas de Europa (viruela, sarampión), pérdida de tierras y llegada de nuevas costumbres, el idioma español y la religión católica.`,
          items: [
            ord('Ordena la fundación de estas ciudades.', ['Santa Marta (1525)', 'Cartagena (1533)', 'Santafé de Bogotá (1538)'], 'Primero Santa Marta, luego Cartagena y después Bogotá.'),
            sc('¿Qué causó gran parte de las muertes de indígenas durante la Conquista?', ['Las guerras y las enfermedades traídas de Europa', 'Los terremotos', 'El frío'], 'Enfermedades como la **viruela** y las **guerras**.'),
            sc('¿Quién fundó Santafé de Bogotá?', ['Gonzalo Jiménez de Quesada', 'Cristóbal Colón', 'Simón Bolívar'], '**Gonzalo Jiménez de Quesada**, en 1538.'),
          ],
        },
        {
          key: 'la-colonia',
          title: 'La sociedad colonial',
          md: `## Tres siglos de Colonia

Durante la **Colonia** (siglos XVI a XVIII) el territorio fue gobernado por España (el **Nuevo Reino de Granada**).

La sociedad estaba dividida:
- **Españoles** (peninsulares) y **criollos** (hijos de españoles nacidos en América).
- **Mestizos** (mezcla de indígenas y europeos).
- **Indígenas**, obligados a trabajar en **encomiendas** y **mitas**.
- **Africanos esclavizados**, traídos a la fuerza, sobre todo por el puerto de **Cartagena**.

De esta mezcla nació la cultura **mestiza** colombiana.`,
          items: [
            sc('¿Cómo se llamaban los hijos de españoles nacidos en América?', ['Criollos', 'Mestizos', 'Peninsulares'], 'Se llamaban **criollos**.'),
            sc('¿Por qué puerto llegaron muchas personas africanas esclavizadas?', ['Cartagena', 'Buenaventura', 'Leticia'], 'Por **Cartagena**.'),
            tf('En la Colonia, todos los grupos sociales tenían los mismos derechos.', false, 'La sociedad colonial era **desigual**.'),
          ],
        },
      ],
      quiz: [
        sc('¿En qué año llegó Colón a América?', ['1492', '1810', '1991'], 'En **1492**.'),
        sc('¿Cómo se llamó el territorio colombiano durante la Colonia?', ['Nuevo Reino de Granada', 'República de Colombia', 'Gran Tolima'], 'Fue el **Nuevo Reino de Granada**.'),
        sc('¿Qué era la encomienda?', ['Un sistema en que indígenas debían trabajar y pagar tributo a un español', 'Un tipo de comida', 'Una fiesta religiosa'], 'Era un sistema de **trabajo forzado**.'),
        tf('El mestizaje es la mezcla de pueblos y culturas.', true, 'De él nace buena parte de la **cultura colombiana**.'),
      ],
    },
    {
      key: 'derechos-de-la-ninez',
      title: 'Derechos de la niñez',
      lessons: [
        {
          key: 'mis-derechos',
          title: 'Mis derechos',
          md: `## Derechos para todos los niños y niñas

La **Convención sobre los Derechos del Niño** (1989) y el **Código de Infancia y Adolescencia** de Colombia protegen a los menores de 18 años:

- Derecho a la **vida**, la **salud** y la **alimentación**.
- Derecho a la **educación** y al **juego**.
- Derecho a un **nombre** y una **nacionalidad**.
- Derecho a ser **protegidos** del maltrato y del trabajo infantil.
- Derecho a **expresar su opinión** y ser escuchados.

Los derechos de los niños **prevalecen** sobre los de los demás.`,
          items: [
            mc('¿Cuáles son derechos de la niñez? (marca todos)', ['Educación', 'Juego', 'Nombre y nacionalidad'], ['Trabajar para mantener a la familia'], 'El trabajo infantil **vulnera** los derechos de los niños.'),
            sc('¿Qué documento internacional protege a los niños desde 1989?', ['La Convención sobre los Derechos del Niño', 'El himno nacional', 'Un reglamento deportivo'], 'La **Convención sobre los Derechos del Niño**.'),
            tf('Los niños tienen derecho a expresar su opinión y ser escuchados.', true, 'Es el derecho a la **participación**.'),
          ],
        },
        {
          key: 'quien-me-protege',
          title: '¿Quién me protege?',
          md: `## La responsabilidad es compartida

Proteger los derechos de la niñez es deber de:

1. **La familia**: cuidar, alimentar, educar con amor.
2. **La sociedad**: vecinos, escuela, comunidad.
3. **El Estado**: con entidades como el **ICBF** (Instituto Colombiano de Bienestar Familiar), las **comisarías de familia** y la **Policía de Infancia y Adolescencia**.

Si un niño está en peligro, se puede llamar a la **línea 141** del ICBF (gratuita).`,
          items: [
            sc('¿Qué entidad del Estado protege a la niñez en Colombia?', ['El ICBF', 'Un banco', 'Un equipo de fútbol'], 'El **Instituto Colombiano de Bienestar Familiar**.'),
            sc('¿A qué línea gratuita se puede llamar si un niño está en peligro?', ['141', '123456', '000'], 'La **línea 141** del ICBF.'),
            tf('Solo el Estado debe proteger los derechos de los niños.', false, 'Es una responsabilidad **compartida**: familia, sociedad y Estado.'),
          ],
        },
      ],
      quiz: [
        sc('¿Quiénes deben proteger los derechos de la niñez?', ['La familia, la sociedad y el Estado', 'Solo los profesores', 'Solo los niños'], 'La responsabilidad es **compartida**.'),
        tf('El trabajo infantil está permitido si el niño quiere.', false, 'El trabajo infantil **vulnera** los derechos de los niños.'),
        sc('¿Qué significa que los derechos de los niños "prevalecen"?', ['Que están por encima de los derechos de los demás', 'Que son menos importantes', 'Que solo valen en el colegio'], '**Prevalecen**: tienen prioridad.'),
        sc('¿A qué edad termina la protección especial del Código de Infancia y Adolescencia?', ['A los 18 años', 'A los 10 años', 'A los 30 años'], 'Protege a los **menores de 18 años**.'),
      ],
    },
  ],
  final: [
    sc('¿En qué región natural está la mayoría de la población colombiana?', ['Andina', 'Amazonía', 'Insular'], 'La región **Andina**.'),
    sc('¿Qué región tiene manglares y una cultura afrodescendiente muy fuerte?', ['Pacífica', 'Orinoquía', 'Andina'], 'La región **Pacífica**.'),
    sc('¿Qué pueblo precolombino habitaba el altiplano cundiboyacense?', ['Los muiscas', 'Los taironas', 'Los zenúes'], 'Los **muiscas**.'),
    sc('¿Qué alimento es originario de América?', ['La papa', 'El trigo', 'La caña de azúcar'], 'La **papa** es americana.'),
    sc('¿Qué ciudad fundó Pedro de Heredia en 1533?', ['Cartagena', 'Santa Marta', 'Popayán'], '**Cartagena**.'),
    sc('¿Quiénes eran los mestizos en la Colonia?', ['Hijos de indígenas y europeos', 'Españoles nacidos en España', 'Africanos libres'], 'Los **mestizos** eran hijos de indígenas y europeos.'),
    sc('¿Qué entidad atiende la línea 141?', ['El ICBF', 'La Registraduría', 'El Banco de la República'], 'El **ICBF**.'),
    tf('La Constitución de 1991 reconoce a Colombia como un país pluriétnico y multicultural.', true, 'Reconoce la **diversidad** del país.'),
    match('Une cada región con un producto.', [['Andina', 'café'], ['Orinoquía', 'ganado'], ['Insular', 'turismo']], 'Cada región aporta a la **economía**.'),
    mc('¿Cuáles fueron consecuencias de la Conquista? (marca todas)', ['Muerte de muchos indígenas', 'Llegada del idioma español'], ['Invención del internet'], 'La Conquista transformó la **población y la cultura**.'),
  ],
}
