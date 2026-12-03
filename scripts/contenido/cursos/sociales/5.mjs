import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Independencia y Estado colombiano',
  summary: 'La Independencia, la formación de la República en el siglo XIX, la Constitución y las ramas del poder, los sectores económicos y las coordenadas geográficas para 5.º.',
  description: 'Un curso para **5.º** que cuenta cómo Colombia se **independizó** de España y se organizó como república, explica las **ramas del poder público**, los **sectores de la economía** y cómo ubicar cualquier lugar del planeta con **coordenadas**.',
  c: 'SC-1',
  objectives: ['Explicar causas y hechos de la Independencia.', 'Describir la formación de la República en el siglo XIX.', 'Identificar las ramas del poder público.', 'Clasificar actividades en sectores económicos.', 'Usar latitud y longitud para ubicar lugares.'],
  glossary: [['independencia', 'Proceso por el que un territorio deja de depender de otro país.'], ['república', 'Forma de gobierno en la que los gobernantes son elegidos por un tiempo limitado.'], ['latitud', 'Distancia de un punto al ecuador, medida en grados.'], ['longitud', 'Distancia de un punto al meridiano de Greenwich, en grados.']],
  modules: [
    {
      key: 'la-independencia',
      title: 'La Independencia',
      lessons: [
        {
          key: 'causas-de-la-independencia',
          title: 'Causas de la Independencia',
          md: `## ¿Por qué buscar la libertad?

**Causas internas**:
- Los **criollos** no podían ocupar los cargos más altos, reservados a los españoles.
- Altos **impuestos** y control del comercio por parte de España.
- La **Revolución de los Comuneros** (1781), en el Socorro, protestó contra los impuestos.

**Causas externas**:
- Las ideas de la **Ilustración** (libertad, igualdad, soberanía del pueblo).
- La **Independencia de Estados Unidos** (1776) y la **Revolución francesa** (1789).
- La invasión de **Napoleón** a España (1808), que debilitó a la Corona.`,
          items: [
            sc('¿Por qué estaban inconformes los criollos?', ['No podían ocupar los cargos más altos del gobierno.', 'No podían estudiar música.', 'No les gustaba el clima.'], 'Los altos cargos eran para **españoles peninsulares**.'),
            sc('¿Qué movimiento de 1781 protestó contra los impuestos en el Socorro?', ['La Revolución de los Comuneros', 'La Revolución francesa', 'La Guerra de los Mil Días'], 'La **Revolución de los Comuneros**.'),
            mc('¿Cuáles fueron causas externas de la Independencia? (marca todas)', ['La Revolución francesa', 'Las ideas de la Ilustración', 'La invasión de Napoleón a España'], ['La Constitución de 1991'], 'La Constitución de 1991 es **muy posterior**.'),
            tf('Las ideas de libertad e igualdad de la Ilustración influyeron en la Independencia.', true, 'Inspiraron a los **criollos** ilustrados.'),
          ],
        },
        {
          key: 'hechos-de-la-independencia',
          title: 'Del grito a la libertad',
          md: `## Fechas clave

- **20 de julio de 1810**: el **florero de Llorente** desata la protesta en Santafé; se firma el Acta de Independencia (aún con lealtad al rey).
- **1810–1816**: **Patria Boba**, conflicto entre centralistas (Nariño) y federalistas (Camilo Torres).
- **1816**: **Reconquista española** con Pablo Morillo; fusilamientos (Policarpa Salavarrieta, Francisco José de Caldas).
- **7 de agosto de 1819**: **Batalla de Boyacá**; Simón Bolívar y Francisco de Paula Santander derrotan a los españoles.`,
          items: [
            ord('Ordena estos hechos.', ['Grito de Independencia (1810)', 'Patria Boba', 'Reconquista española (1816)', 'Batalla de Boyacá (1819)'], 'Ese es el orden del proceso de **Independencia**.'),
            sc('¿Qué batalla selló la Independencia en 1819?', ['La Batalla de Boyacá', 'La Batalla de Waterloo', 'La Batalla de Ayacucho'], 'La **Batalla de Boyacá**, el 7 de agosto de 1819.'),
            sc('¿Por qué se llama "Patria Boba" al periodo 1810–1816?', ['Porque los criollos pelearon entre ellos en vez de unirse contra España.', 'Porque no había colegios.', 'Porque todos estaban de acuerdo.'], 'Centralistas y federalistas se **enfrentaron**.'),
            match('Une cada personaje con lo que hizo.', [['Policarpa Salavarrieta', 'heroína fusilada en la Reconquista'], ['Simón Bolívar', 'dirigió la campaña libertadora'], ['Antonio Nariño', 'tradujo los Derechos del Hombre']], 'Protagonistas de la **Independencia**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué se celebra el 20 de julio?', ['El Grito de Independencia', 'La Batalla de Boyacá', 'La Constitución de 1991'], 'El **Grito de Independencia** de 1810.'),
        sc('¿Qué se celebra el 7 de agosto?', ['La Batalla de Boyacá', 'El Día del Idioma', 'El descubrimiento de América'], 'La **Batalla de Boyacá** (1819).'),
        tf('La Reconquista española fue dirigida por Pablo Morillo.', true, 'Morillo encabezó la **Reconquista** en 1816.'),
      ],
    },
    {
      key: 'la-republica',
      title: 'La República en el siglo XIX',
      lessons: [
        {
          key: 'gran-colombia',
          title: 'La Gran Colombia',
          md: `## Una república grande… y breve

En **1819** se creó la **Gran Colombia**, con los territorios de las actuales **Colombia, Venezuela, Ecuador y Panamá**. Bolívar fue presidente y Santander vicepresidente.

La **Constitución de Cúcuta** (1821) la organizó. Pero las diferencias políticas y regionales llevaron a su disolución en **1830**.

Después, el país cambió de nombre varias veces: Nueva Granada, Confederación Granadina, Estados Unidos de Colombia y, desde **1886**, **República de Colombia**.`,
          items: [
            mc('¿Qué países actuales formaban la Gran Colombia? (marca todos)', ['Colombia', 'Venezuela', 'Ecuador', 'Panamá'], ['Perú', 'Chile'], 'Eran Colombia, Venezuela, Ecuador y **Panamá**.'),
            sc('¿En qué año se disolvió la Gran Colombia?', ['1830', '1810', '1991'], 'Se disolvió en **1830**.'),
            sc('¿Desde qué año el país se llama República de Colombia?', ['1886', '1819', '1950'], 'Desde la Constitución de **1886**.'),
            tf('Simón Bolívar fue presidente de la Gran Colombia.', true, 'Y **Santander** fue vicepresidente.'),
          ],
        },
        {
          key: 'partidos-y-guerras',
          title: 'Partidos y guerras civiles',
          md: `## Liberales y conservadores

A mediados del siglo XIX nacieron los dos partidos tradicionales:

| Partido Liberal (1848) | Partido Conservador (1849) |
|---|---|
| Federalismo | Centralismo |
| Separación Iglesia–Estado | Alianza con la Iglesia |
| Libertades individuales | Orden y tradición |

Sus enfrentamientos causaron **guerras civiles**. La más grave fue la **Guerra de los Mil Días** (1899–1902), tras la cual Colombia **perdió Panamá** (1903).

En **1851** se abolió la **esclavitud** en Colombia.`,
          items: [
            sc('¿Qué guerra civil terminó en 1902?', ['La Guerra de los Mil Días', 'La Guerra de Independencia', 'La Segunda Guerra Mundial'], 'La **Guerra de los Mil Días** (1899–1902).'),
            sc('¿En qué año se separó Panamá de Colombia?', ['1903', '1810', '1886'], 'En **1903**.'),
            sc('¿En qué año se abolió la esclavitud en Colombia?', ['1851', '1819', '1991'], 'En **1851**.'),
            match('Une cada partido con una de sus ideas en el siglo XIX.', [['Liberal', 'federalismo'], ['Conservador', 'centralismo']], 'Diferencias de los **partidos tradicionales**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué constitución organizó la Gran Colombia en 1821?', ['La Constitución de Cúcuta', 'La Constitución de 1991', 'La Constitución de Rionegro'], 'La **Constitución de Cúcuta**.'),
        sc('¿Qué consecuencia tuvo la Guerra de los Mil Días?', ['Facilitó la separación de Panamá.', 'Creó la Gran Colombia.', 'Abolió la esclavitud.'], 'Colombia quedó debilitada y **Panamá se separó** en 1903.'),
        tf('Los partidos Liberal y Conservador nacieron en el siglo XIX.', true, 'En **1848 y 1849**.'),
      ],
    },
    {
      key: 'estado-colombiano',
      title: 'El Estado colombiano',
      lessons: [
        {
          key: 'ramas-del-poder',
          title: 'Las ramas del poder público',
          md: `## Poder dividido para evitar abusos

La **Constitución Política de 1991** divide el poder en tres ramas:

| Rama | Qué hace | Quiénes |
|---|---|---|
| **Ejecutiva** | Gobierna y ejecuta las leyes | Presidente, ministros, gobernadores, alcaldes |
| **Legislativa** | Hace las leyes | Congreso: Senado y Cámara de Representantes |
| **Judicial** | Administra justicia | Cortes, jueces, Fiscalía |

También hay **órganos de control** (Procuraduría, Contraloría, Defensoría del Pueblo) y una **organización electoral** (Registraduría).`,
          items: deParejas((x) => `¿A qué rama del poder pertenece ${x}?`, [['el Congreso de la República', 'Legislativa'], ['el presidente de la República', 'Ejecutiva'], ['la Corte Constitucional', 'Judicial']], (x, r) => `${x[0].toUpperCase() + x.slice(1)} pertenece a la rama **${r.toLowerCase()}**.`).concat([
            tf('Dividir el poder en ramas ayuda a evitar abusos.', true, 'Cada rama **controla** a las otras.'),
          ]),
        },
        {
          key: 'constitucion-de-1991',
          title: 'La Constitución de 1991',
          md: `## La ley de leyes

La **Constitución** es la norma más importante: ninguna ley puede contradecirla.

La de **1991** (que reemplazó la de 1886):
- Define a Colombia como **Estado social de derecho**.
- Reconoce la **diversidad étnica y cultural**.
- Crea la **acción de tutela** para proteger los derechos fundamentales.
- Crea la **Corte Constitucional** y la **Fiscalía**.
- Amplía la **participación ciudadana**.`,
          items: [
            sc('¿Cuál es la norma más importante de Colombia?', ['La Constitución Política', 'El manual de convivencia', 'Un decreto municipal'], 'La **Constitución** es la ley de leyes.'),
            sc('¿Qué mecanismo creó la Constitución de 1991 para proteger los derechos fundamentales?', ['La acción de tutela', 'El himno', 'El voto obligatorio'], 'La **acción de tutela**.'),
            sc('¿Qué Constitución reemplazó la de 1991?', ['La de 1886', 'La de Cúcuta', 'Ninguna'], 'Reemplazó la Constitución de **1886**.'),
            tf('Una ley puede contradecir la Constitución si la aprueba el Congreso.', false, 'Ninguna ley puede ir **contra la Constitución**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué rama hace las leyes?', ['La legislativa', 'La ejecutiva', 'La judicial'], 'La rama **legislativa** (Congreso).'),
        sc('¿Qué rama administra justicia?', ['La judicial', 'La legislativa', 'La ejecutiva'], 'La rama **judicial**.'),
        tf('La Constitución de 1991 reconoce la diversidad étnica y cultural.', true, 'Colombia es **pluriétnica y multicultural**.'),
      ],
    },
    {
      key: 'economia-y-mapas',
      title: 'Economía y ubicación',
      lessons: [
        {
          key: 'sectores-economicos',
          title: 'Sectores de la economía',
          md: `## ¿Cómo se producen los bienes?

| Sector | Qué hace | Ejemplos |
|---|---|---|
| **Primario** | Obtiene recursos de la naturaleza | agricultura, ganadería, pesca, minería |
| **Secundario** | Transforma materias primas | fábricas, construcción |
| **Terciario** | Presta servicios | comercio, transporte, salud, educación, turismo |

El **café** pasa por los tres: se cultiva (primario), se tuesta y empaca (secundario) y se vende en una tienda (terciario).`,
          items: deParejas((a) => `¿A qué sector pertenece ${a}?`, [['cultivar papa', 'Primario'], ['fabricar zapatos', 'Secundario'], ['atender en un hospital', 'Terciario']], (a, s) => `${a[0].toUpperCase() + a.slice(1)} es del sector **${s.toLowerCase()}**.`).concat([
            ord('Ordena el recorrido del café por los sectores económicos.', ['Cultivar el café', 'Tostar y empacar', 'Vender en la tienda'], 'Primario → secundario → terciario.'),
          ]),
        },
        {
          key: 'coordenadas',
          title: 'Latitud y longitud',
          md: `## La dirección de un lugar en el planeta

- **Paralelos**: líneas horizontales. El principal es el **ecuador** (0°). La **latitud** mide de 0° a 90° al **norte** o al **sur**.
- **Meridianos**: líneas verticales de polo a polo. El principal es el de **Greenwich** (0°). La **longitud** mide de 0° a 180° al **este** o al **oeste**.

Colombia está cerca del ecuador: la mayor parte de su territorio está en el **hemisferio norte** y al **oeste** de Greenwich. Por eso no tenemos estaciones marcadas.`,
          items: [
            sc('¿Cuál es el paralelo principal?', ['El ecuador', 'El meridiano de Greenwich', 'El trópico de Cáncer'], 'El **ecuador** (0° de latitud).'),
            sc('¿Qué mide la longitud?', ['La distancia al meridiano de Greenwich', 'La distancia al ecuador', 'La altura de una montaña'], 'La **longitud** se mide desde Greenwich.'),
            sc('¿En qué hemisferios está la mayor parte de Colombia?', ['Norte y occidental', 'Sur y oriental', 'Norte y oriental'], 'Al **norte** del ecuador y al **oeste** de Greenwich.'),
            tf('Por estar cerca del ecuador, Colombia no tiene cuatro estaciones marcadas.', true, 'Tenemos temporadas de **lluvia y sequía**.'),
          ],
        },
      ],
      quiz: [
        sc('La pesca pertenece al sector…', ['primario', 'secundario', 'terciario'], 'Obtiene recursos de la naturaleza: **primario**.'),
        sc('El transporte de pasajeros pertenece al sector…', ['terciario', 'primario', 'secundario'], 'Es un servicio: **terciario**.'),
        sc('Las líneas verticales que van de polo a polo se llaman…', ['meridianos', 'paralelos', 'trópicos'], 'Son los **meridianos**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué hecho de 1810 se conoce como el florero de Llorente?', ['El inicio de la protesta del 20 de julio en Santafé', 'La Batalla de Boyacá', 'La fundación de Cartagena'], 'Desató el **Grito de Independencia**.'),
    sc('¿Quiénes vencieron en la Batalla de Boyacá?', ['Bolívar y Santander', 'Morillo y Sámano', 'Colón y Quesada'], '**Bolívar y Santander**.'),
    sc('¿Qué país actual NO formó parte de la Gran Colombia?', ['Perú', 'Venezuela', 'Ecuador'], '**Perú** no formó parte.'),
    sc('¿Qué guerra civil precedió la separación de Panamá?', ['La Guerra de los Mil Días', 'La Patria Boba', 'La Guerra de Independencia'], 'La **Guerra de los Mil Días**.'),
    sc('¿Quién encabeza la rama ejecutiva en Colombia?', ['El presidente de la República', 'El presidente del Senado', 'El fiscal general'], 'El **presidente**.'),
    sc('¿Qué hace el Congreso?', ['Hace las leyes', 'Juzga delitos', 'Dirige la Policía'], 'El Congreso **legisla**.'),
    sc('Fabricar muebles pertenece al sector…', ['secundario', 'primario', 'terciario'], 'Transforma materia prima: **secundario**.'),
    sc('¿Desde qué línea se mide la latitud?', ['El ecuador', 'Greenwich', 'El polo norte'], 'Desde el **ecuador**.'),
    tf('La acción de tutela protege los derechos fundamentales.', true, 'Fue creada por la Constitución de **1991**.'),
    mc('¿Cuáles son ramas del poder público? (marca todas)', ['Ejecutiva', 'Legislativa', 'Judicial'], ['Deportiva'], 'Son **tres** ramas.'),
  ],
}
