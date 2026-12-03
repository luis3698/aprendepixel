import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const situacion = `> El concejo de un municipio aprobó cobrar una tarifa a los turistas que visitan una laguna para financiar su conservación. Los hoteleros dicen que la medida espantará a los visitantes y reducirá sus ingresos. Los pescadores la apoyan, porque la contaminación ha disminuido la pesca. Un grupo de jóvenes propone que la tarifa sea menor para los habitantes del departamento.`

const fuente = `> "Las mujeres colombianas no tienen derecho al voto porque su función natural está en el hogar; la política las alejaría de sus deberes."
>
> *Fragmento de un discurso en el Congreso, 1946*`

export default {
  tema: 'Sociales y Ciudadanas para Saber 11',
  summary: 'Organización del Estado, mecanismos de protección, análisis de perspectivas, pensamiento sistémico, fuentes históricas y problemas contemporáneos, como en la prueba de Sociales y Ciudadanas.',
  description: 'Un curso para **11.º** que entrena las tres competencias de la prueba de **Sociales y Ciudadanas** de Saber 11: **pensamiento social** (conceptos de historia, geografía y Constitución), **interpretación y análisis de perspectivas**, y **pensamiento reflexivo y sistémico** (dimensiones de un problema y consecuencias de las decisiones).',
  c: 'SC-3',
  objectives: ['Aplicar conocimientos sobre la organización del Estado y la Constitución.', 'Usar los mecanismos de protección de derechos en situaciones concretas.', 'Analizar perspectivas e intereses de distintos actores.', 'Identificar dimensiones y consecuencias de problemas sociales.', 'Evaluar fuentes históricas y su contexto.'],
  glossary: [['pensamiento sistémico', 'Capacidad de ver un problema como un conjunto de dimensiones relacionadas (económica, política, ambiental, cultural).'], ['fuente primaria', 'Documento producido en la época que se estudia.'], ['sesgo', 'Inclinación que distorsiona la interpretación.'], ['control político', 'Función del Congreso de vigilar al Gobierno (debates, moción de censura).']],
  modules: [
    {
      key: 'organizacion-del-estado',
      title: 'Organización del Estado',
      lessons: [
        {
          key: 'ramas-y-organos',
          title: 'Ramas, órganos de control y organización electoral',
          md: `## ¿Quién hace qué?

| Institución | Función |
|---|---|
| **Congreso** (Senado y Cámara) | Hacer leyes, reformar la Constitución, control político |
| **Presidente** | Jefe de Estado, de Gobierno y suprema autoridad administrativa |
| **Corte Constitucional** | Guardar la integridad de la Constitución |
| **Corte Suprema de Justicia** | Máximo tribunal de la justicia ordinaria |
| **Consejo de Estado** | Máximo tribunal de lo contencioso administrativo |
| **Fiscalía** | Investigar delitos y acusar ante los jueces |
| **Procuraduría** | Vigilar la conducta de los servidores públicos |
| **Contraloría** | Vigilar el uso de los recursos públicos |
| **Defensoría del Pueblo** | Promover y proteger los derechos humanos |
| **Registraduría** | Organizar elecciones e identificar a las personas |`,
          items: deParejas((x) => `¿Qué institución se encarga de ${x}?`, [['vigilar el uso de los recursos públicos', 'La Contraloría'], ['investigar a un alcalde por mala conducta como servidor público (disciplinariamente)', 'La Procuraduría'], ['decidir si una ley es contraria a la Constitución', 'La Corte Constitucional'], ['investigar delitos y acusar ante los jueces', 'La Fiscalía'], ['organizar las elecciones', 'La Registraduría']], (x, i) => `${i} se encarga de ${x}.`),
        },
        {
          key: 'pesos-y-contrapesos',
          title: 'Pesos y contrapesos',
          md: `## Ninguna rama manda sola

El sistema de **pesos y contrapesos** evita abusos de poder:

- El Congreso puede hacer **control político** al Gobierno (debates, **moción de censura** a ministros).
- La Corte Constitucional puede **declarar inexequible** una ley.
- El presidente puede **objetar** proyectos de ley.
- El Senado juzga al presidente (con acusación de la Cámara).
- Los ciudadanos controlan con el **voto** y los mecanismos de participación.

**Descentralización**: departamentos y municipios tienen **autonomía** para administrar sus asuntos.`,
          items: [
            sc('Un ministro hace una mala gestión. ¿Qué herramienta tiene el Congreso?', ['La moción de censura', 'La acción de tutela', 'El derecho de petición'], 'Es un instrumento de **control político**.'),
            sc('¿Qué puede hacer la Corte Constitucional con una ley contraria a la Constitución?', ['Declararla inexequible', 'Aprobarla de nuevo', 'Convertirla en decreto'], 'La declara **inexequible** (sin efecto).'),
            sc('¿Para qué sirve el sistema de pesos y contrapesos?', ['Para evitar abusos de poder', 'Para que una rama mande sobre las demás', 'Para eliminar las elecciones'], 'Las ramas **se controlan** mutuamente.'),
            tf('La descentralización da autonomía a departamentos y municipios.', true, 'Pueden administrar sus **propios asuntos**.'),
            sc('Un presidente quiere aprobar una ley sin pasar por el Congreso. ¿Qué principio vulnera?', ['La separación de poderes', 'La libertad de cultos', 'La consulta previa'], 'Las leyes las hace el **Congreso**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué institución vigila la conducta de los servidores públicos?', ['La Procuraduría', 'La Contraloría', 'La Registraduría'], 'La **Procuraduría**.'),
        sc('¿Qué institución vigila el uso del dinero público?', ['La Contraloría', 'La Fiscalía', 'El Congreso'], 'La **Contraloría**.'),
        sc('¿Quién investiga los delitos?', ['La Fiscalía', 'La Defensoría', 'El Concejo'], 'La **Fiscalía**.'),
        tf('La Corte Constitucional protege la integridad de la Constitución.', true, 'Es su **función principal**.'),
        sc('¿Qué principio permite que un municipio decida sobre asuntos locales?', ['La descentralización', 'El centralismo absoluto', 'El absolutismo'], 'La **descentralización**.'),
      ],
    },
    {
      key: 'proteccion-de-derechos',
      title: 'Protección de derechos',
      lessons: [
        {
          key: 'mecanismo-adecuado',
          title: 'Elegir el mecanismo adecuado',
          md: `## Situación → mecanismo

| Situación | Mecanismo |
|---|---|
| EPS niega un tratamiento urgente | **Acción de tutela** (derecho a la salud) |
| Una entidad no responde una solicitud | **Derecho de petición** (y si no responde, tutela) |
| Una fábrica contamina el río del pueblo | **Acción popular** (derecho colectivo) |
| Una autoridad no cumple una ley | **Acción de cumplimiento** |
| Grupo afectado por un mismo daño quiere indemnización | **Acción de grupo** |

La tutela procede cuando **no hay otro medio** eficaz o para evitar un perjuicio irremediable.`,
          items: deParejas((x) => `${x} ¿Qué mecanismo es el más adecuado?`, [['Una EPS niega una cirugía urgente a una paciente.', 'Acción de tutela'], ['Una curtiembre contamina el río del que se abastece todo el municipio.', 'Acción popular'], ['La alcaldía no responde una solicitud de información después de varias semanas.', 'Derecho de petición'], ['Una autoridad se niega a aplicar una ley vigente que la obliga a actuar.', 'Acción de cumplimiento'], ['Cien familias sufrieron daños por la misma inundación causada por una obra y piden indemnización.', 'Acción de grupo']], (x, m) => `Corresponde la **${m.toLowerCase()}**.`),
        },
        {
          key: 'derechos-en-tension',
          title: 'Derechos en tensión',
          md: `## Cuando dos derechos chocan

A veces dos derechos legítimos entran en conflicto y hay que **ponderar**:

- **Libertad de expresión** vs. **buen nombre**: una publicación en redes que acusa sin pruebas.
- **Libre desarrollo de la personalidad** vs. **normas del manual de convivencia** (por ejemplo, el corte de cabello: la Corte ha protegido la libertad de los estudiantes).
- **Derecho al trabajo** de vendedores informales vs. **espacio público**.

La Corte Constitucional busca soluciones que **no anulen** del todo ninguno de los derechos.`,
          items: [
            sc('Un colegio sanciona a un estudiante por su corte de cabello. ¿Qué derecho podría invocar?', ['El libre desarrollo de la personalidad', 'El derecho al voto', 'La libertad de cultos'], 'La Corte ha protegido el **libre desarrollo de la personalidad**.'),
            sc('Una persona publica en redes que su vecino es ladrón, sin pruebas. ¿Qué derecho del vecino se afecta?', ['El buen nombre y la honra', 'El derecho al trabajo', 'El derecho a la educación'], 'Se afecta su **buen nombre**.'),
            sc('La alcaldía desaloja a vendedores informales del espacio público. ¿Qué tensión hay?', ['Derecho al trabajo vs. espacio público', 'Derecho al voto vs. salud', 'Libertad de cultos vs. educación'], 'El **mínimo vital** y el **espacio público**.'),
            tf('Cuando dos derechos chocan, se busca una solución que no anule completamente ninguno.', true, 'Se hace una **ponderación**.'),
            sc('¿Qué debería hacer la alcaldía para equilibrar los derechos de los vendedores?', ['Ofrecer alternativas de reubicación antes del desalojo', 'Desalojar sin aviso', 'Prohibir toda venta en la ciudad'], 'La jurisprudencia exige **alternativas** (confianza legítima).'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué mecanismo protege derechos colectivos como el ambiente?', ['Acción popular', 'Acción de tutela', 'Plebiscito'], 'La **acción popular**.'),
        sc('¿Cuándo procede la tutela?', ['Cuando no hay otro medio eficaz o hay un perjuicio irremediable', 'Siempre, para cualquier asunto', 'Solo para asuntos de dinero'], 'Es un mecanismo **subsidiario**.'),
        tf('La libertad de expresión no tiene ningún límite.', false, 'Tiene límites en los **derechos de los demás** (buen nombre, honra).'),
        sc('¿Qué derecho se invoca para pedir un tratamiento médico negado?', ['El derecho a la salud', 'El derecho a la propiedad', 'El derecho a la recreación'], 'La salud es **derecho fundamental**.'),
        sc('¿Qué es ponderar derechos?', ['Equilibrar dos derechos en conflicto', 'Eliminar uno de ellos', 'Votar por uno'], 'Es **equilibrarlos**.'),
      ],
    },
    {
      key: 'analisis-de-perspectivas',
      title: 'Análisis de perspectivas',
      lessons: [
        {
          key: 'intereses-y-argumentos',
          title: 'Intereses y argumentos de cada actor',
          md: `## La competencia con más peso (40 %)

En Saber 11, la competencia de **interpretación y análisis de perspectivas** pide:

- Reconocer **quién** dice algo y **desde qué posición**.
- Identificar **intereses** detrás de una opinión.
- Encontrar **puntos en común** entre posturas.
- Evaluar si un argumento se basa en **prejuicios**.

${situacion}`,
          items: [
            sc(`${situacion}\n\n¿Por qué se oponen los hoteleros?`, ['Temen que bajen los visitantes y sus ingresos', 'Quieren proteger la laguna', 'No les gusta el turismo'], 'Tienen un **interés económico**.'),
            sc(`${situacion}\n\n¿Por qué apoyan la medida los pescadores?`, ['La contaminación ha reducido la pesca', 'Quieren cobrar la tarifa ellos', 'No pescan en la laguna'], 'Su sustento depende de una **laguna sana**.'),
            sc(`${situacion}\n\n¿Qué busca la propuesta de los jóvenes?`, ['Que la medida no afecte tanto a los habitantes de la región', 'Eliminar la tarifa', 'Cerrar la laguna'], 'Busca una **tarifa diferenciada**.'),
            sc(`${situacion}\n\n¿En qué podrían coincidir hoteleros y pescadores?`, ['En que una laguna conservada atrae turistas y mantiene la pesca', 'En que hay que contaminar más', 'En que no se debe hacer nada'], 'Ambos se benefician de una **laguna sana** a largo plazo.'),
            tf(`${situacion}\n\nLos intereses de los actores son todos económicos.`, false, 'También hay intereses **ambientales y de equidad**.'),
          ],
        },
        {
          key: 'prejuicios-y-estereotipos',
          title: 'Prejuicios y estereotipos',
          md: `## Argumentos que discriminan

Un **estereotipo** es una idea simplificada sobre un grupo ("los jóvenes son irresponsables"). Un **prejuicio** es un juicio negativo previo, sin conocer. Pueden llevar a la **discriminación**.

En una pregunta de Saber, si una opinión se basa en un estereotipo, **no es un argumento válido**.

La Constitución (art. 13) establece la **igualdad** y prohíbe la discriminación por sexo, raza, origen, lengua, religión u opinión.`,
          items: [
            sc('"No contrates a esa persona porque las personas de su región son perezosas." ¿Qué hay detrás de esta afirmación?', ['Un estereotipo que lleva a discriminar', 'Un dato verificable', 'Un argumento científico'], 'Generaliza sobre un grupo: **estereotipo**.'),
            sc('¿Qué artículo de la Constitución consagra la igualdad?', ['El 13', 'El 103', 'El 79'], 'El **artículo 13**.'),
            sc(`${fuente}\n\n¿En qué se basa el argumento del discurso?`, ['En un estereotipo sobre el papel de las mujeres', 'En datos estadísticos', 'En la Constitución de 1991'], 'Asigna a las mujeres un "**rol natural**": estereotipo de género.'),
            mc('¿Cuáles son motivos de discriminación prohibidos por la Constitución? (marca todos)', ['Sexo', 'Origen nacional', 'Religión'], ['Ninguno, todo está permitido'], 'El artículo 13 los **prohíbe**.'),
            tf('Un argumento basado en un estereotipo es válido si mucha gente lo cree.', false, 'La popularidad no lo **valida**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué competencia tiene más peso en la prueba de Sociales y Ciudadanas?', ['Interpretación y análisis de perspectivas', 'Pensamiento social', 'Pensamiento reflexivo y sistémico'], 'Cerca del **40 %**.'),
        sc('¿Qué es un estereotipo?', ['Una idea simplificada y generalizada sobre un grupo', 'Un dato oficial', 'Una ley'], 'Así se define.'),
        sc(`${situacion}\n\n¿Qué actor defiende sobre todo un interés ambiental y de sustento?`, ['Los pescadores', 'Los hoteleros', 'Ninguno'], 'Los **pescadores**.'),
        tf('Reconocer los intereses de un actor ayuda a entender su postura.', true, 'Es clave en el **análisis de perspectivas**.'),
        sc('¿Qué puede producir un prejuicio?', ['Discriminación', 'Igualdad', 'Justicia'], 'Lleva a **discriminar**.'),
      ],
    },
    {
      key: 'pensamiento-sistemico',
      title: 'Pensamiento reflexivo y sistémico',
      lessons: [
        {
          key: 'dimensiones-de-un-problema',
          title: 'Las dimensiones de un problema',
          md: `## Mirar el problema completo

Un problema social tiene varias **dimensiones** que se relacionan:

- **Económica**: empleo, ingresos, costos.
- **Política**: decisiones del Estado, participación.
- **Ambiental**: recursos naturales, contaminación.
- **Cultural**: costumbres, identidades.
- **Social**: salud, educación, convivencia.

Ejemplo: la **minería ilegal** tiene dimensión económica (ingresos), ambiental (mercurio en ríos), política (presencia de grupos armados) y social (salud de las comunidades).`,
          items: [
            sc('La minería ilegal contamina los ríos con mercurio. ¿Qué dimensión del problema es esta?', ['Ambiental', 'Cultural', 'Deportiva'], 'Afecta los **recursos naturales**.'),
            sc('Una medida busca reducir el desempleo juvenil. ¿Qué dimensión atiende principalmente?', ['Económica', 'Ambiental', 'Religiosa'], 'El empleo es **económico**.'),
            mc('¿Qué dimensiones tiene el problema de la deforestación en la Amazonía? (marca todas)', ['Ambiental', 'Económica', 'Política'], ['Ninguna, es solo un tema de árboles'], 'Involucra ganadería, tierras, grupos armados y **ecosistemas**.'),
            sc(`${situacion}\n\n¿Qué dimensiones involucra la tarifa a turistas?`, ['Económica y ambiental', 'Solo deportiva', 'Solo religiosa'], 'Ingresos del turismo y **conservación**.'),
            tf('Un problema social suele tener varias dimensiones relacionadas.', true, 'Por eso se habla de pensamiento **sistémico**.'),
          ],
        },
        {
          key: 'consecuencias-de-decisiones',
          title: 'Consecuencias de las decisiones',
          md: `## Pensar antes de decidir

Las decisiones públicas tienen **consecuencias** previstas y no previstas, a corto y largo plazo, para distintos actores.

Ejemplo: **prohibir las motos** en una ciudad para reducir accidentes:
- Consecuencia prevista: menos accidentes.
- No prevista: personas que trabajan como mensajeros pierden su ingreso; aumenta la demanda de transporte público.

En Saber 11 se pregunta: *¿qué efecto tendría esta medida sobre X?* o *¿qué actor se vería más afectado?*`,
          items: [
            sc('Una ciudad sube mucho el precio del transporte público. ¿Qué consecuencia es probable?', ['Más personas usan moto o carro particular', 'Disminuye el tráfico de carros', 'No pasa nada'], 'Las personas buscan **alternativas** más baratas.'),
            sc('Se prohíbe la pesca en una ciénaga para recuperar especies. ¿Qué actor se vería más afectado a corto plazo?', ['Los pescadores artesanales', 'Los turistas', 'Los estudiantes de otra ciudad'], 'Pierden su **sustento** inmediato.'),
            sc('Un municipio ofrece becas a jóvenes rurales. ¿Qué efecto de largo plazo se esperaría?', ['Más jóvenes con educación superior', 'Menos colegios', 'Más deforestación'], 'Aumenta el **acceso a la educación**.'),
            sc('¿Qué es una consecuencia no prevista?', ['Un efecto que no se buscaba con la decisión', 'El objetivo principal de la medida', 'Un dato falso'], 'Es un efecto **no buscado**.'),
            tf('Una misma decisión puede beneficiar a unos actores y perjudicar a otros.', true, 'Por eso se analizan **todos los actores**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué evalúa el pensamiento sistémico?', ['Las dimensiones y relaciones de un problema', 'La memoria de fechas', 'La ortografía'], 'Evalúa **dimensiones y relaciones**.'),
        sc('La construcción de una represa desplaza comunidades. ¿Qué dimensión es esta?', ['Social', 'Matemática', 'Deportiva'], 'Afecta a las **personas**.'),
        sc('Prohibir el plástico de un solo uso podría afectar a…', ['fabricantes de plástico y comerciantes', 'nadie', 'solo a los peces'], 'Toda medida tiene **actores afectados**.'),
        tf('Las decisiones públicas solo tienen consecuencias previstas.', false, 'También tienen **consecuencias no previstas**.'),
        sc('¿Qué pregunta es típica del pensamiento reflexivo?', ['¿Qué efecto tendría esta medida sobre los campesinos?', '¿En qué año nació Bolívar?', '¿Cuál es la capital de Francia?'], 'Pregunta por **efectos**.'),
      ],
    },
    {
      key: 'fuentes-y-contexto',
      title: 'Fuentes y contexto histórico',
      lessons: [
        {
          key: 'evaluar-fuentes',
          title: 'Evaluar fuentes',
          md: `## ¿De dónde viene la información?

- **Fuente primaria**: producida en la época (un discurso, una carta, una fotografía, una ley).
- **Fuente secundaria**: análisis posterior (un libro de historia, un artículo académico).

Para evaluar una fuente:
1. **¿Quién** la produjo y con qué interés?
2. **¿Cuándo** y en qué contexto?
3. **¿Para quién** fue escrita?
4. ¿Qué **sesgos** puede tener?

${fuente}`,
          items: [
            sc(`${fuente}\n\n¿Qué tipo de fuente es?`, ['Primaria', 'Secundaria', 'Ficción'], 'Es un discurso de **la época**: primaria.'),
            sc(`${fuente}\n\n¿Qué refleja este discurso sobre su contexto?`, ['Las ideas que restringían los derechos políticos de las mujeres en los años cuarenta', 'Que las mujeres votaban desde 1810', 'La Constitución de 1991'], 'Muestra las **ideas de la época**.'),
            sc(`${fuente}\n\n¿Qué cambió en 1954 respecto a lo que defiende el discurso?`, ['Se reconoció el voto femenino', 'Se prohibió votar a los hombres', 'Se eliminó el Congreso'], 'Se reconoció el **voto femenino** (ejercido en 1957).'),
            sc('Un libro escrito en 2020 que analiza la Independencia es una fuente…', ['secundaria', 'primaria', 'oral directa'], 'Analiza hechos pasados: **secundaria**.'),
            tf('Toda fuente primaria es objetiva por haber sido escrita en la época.', false, 'También tiene **intereses y sesgos** de su autor.'),
          ],
        },
        {
          key: 'procesos-historicos',
          title: 'Relacionar procesos históricos',
          md: `## Continuidades y cambios

El pensamiento social pide relacionar hechos con **procesos**:

- La **concentración de la tierra** (desde la Colonia) → conflictos agrarios → conflicto armado → reforma rural del Acuerdo de 2016.
- La **exclusión política** del Frente Nacional → surgimiento de guerrillas → apertura con la Constitución de 1991.
- La **lucha por derechos** de las mujeres: voto (1954) → igualdad en la Constitución (1991) → ley de cuotas (2000).

Preguntas útiles: ¿qué **cambió** y qué **continuó**? ¿qué **causas** tiene un hecho actual en el pasado?`,
          items: [
            sc('¿Qué problema histórico conecta la Colonia con el punto 1 del Acuerdo de Paz?', ['La concentración de la tierra', 'El clima', 'La música'], 'La **tenencia de la tierra**.'),
            ord('Ordena estos avances en los derechos de las mujeres en Colombia.', ['Reconocimiento del voto femenino (1954)', 'Igualdad en la Constitución (1991)', 'Ley de cuotas en cargos públicos (2000)'], 'Así avanzaron sus **derechos políticos**.'),
            sc('¿Qué relación hay entre el Frente Nacional y la Constitución de 1991?', ['La de 1991 abrió espacios políticos que el Frente Nacional había cerrado', 'Ninguna', 'La de 1991 restableció el Frente Nacional'], 'Amplió la **participación política**.'),
            sc('Analizar qué permanece igual a lo largo del tiempo es estudiar…', ['las continuidades', 'las coincidencias', 'las fantasías'], 'Son las **continuidades** históricas.'),
            tf('Muchos problemas actuales tienen raíces en procesos históricos.', true, 'Por eso la historia ayuda a **comprender el presente**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué es una fuente primaria?', ['Un documento producido en la época estudiada', 'Un resumen de internet', 'Una opinión actual'], 'Es de **la época**.'),
        sc('¿Qué pregunta ayuda a evaluar una fuente?', ['¿Quién la produjo y con qué interés?', '¿Qué color tiene?', '¿Cuántas páginas tiene?'], 'El **autor y su interés**.'),
        tf('La ley de cuotas busca mayor participación de las mujeres en cargos públicos.', true, 'Es la **Ley 581 de 2000**.'),
        sc('¿Qué competencia evalúa relacionar hechos históricos con conceptos?', ['Pensamiento social', 'Análisis de perspectivas', 'Lectura literal'], 'Es el **pensamiento social**.'),
        sc('Un diario personal de un soldado de la Guerra de los Mil Días es una fuente…', ['primaria', 'secundaria', 'ficticia'], 'Es de **la época**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué institución puede declarar inexequible una ley?', ['La Corte Constitucional', 'La Procuraduría', 'La Registraduría'], 'La **Corte Constitucional**.'),
    sc('¿Qué institución vigila el gasto de los recursos públicos?', ['La Contraloría', 'La Fiscalía', 'La Defensoría'], 'La **Contraloría**.'),
    sc('Un hospital se niega a atender a un niño en una urgencia. ¿Qué mecanismo procede?', ['La acción de tutela', 'El cabildo abierto', 'El referendo'], 'Protege el derecho **fundamental** a la salud.'),
    sc('Una empresa contamina el aire de todo un barrio. ¿Qué acción protege el derecho colectivo?', ['La acción popular', 'El derecho de petición', 'La revocatoria'], 'Es un derecho **colectivo**.'),
    sc(`${situacion}\n\n¿Qué medida podría equilibrar los intereses de hoteleros y pescadores?`, ['Destinar la tarifa a recuperar la laguna y promocionarla como destino ecológico', 'Eliminar la tarifa y permitir la contaminación', 'Prohibir el turismo y la pesca'], 'Une **conservación y turismo**.'),
    sc('"Los migrantes vienen a quitarnos el trabajo" es una afirmación basada en…', ['un prejuicio generalizador', 'un dato del DANE', 'la Constitución'], 'Generaliza sobre un grupo: **prejuicio**.'),
    sc('La deforestación afecta el clima, la economía campesina y la presencia de grupos armados. Esto muestra que el problema es…', ['multidimensional', 'solo económico', 'solo cultural'], 'Tiene **varias dimensiones**.'),
    sc('Se construye una autopista que reduce los tiempos de viaje pero divide una vereda. ¿Qué tipo de consecuencia es la división?', ['Una consecuencia no prevista o negativa', 'El objetivo principal', 'Un beneficio económico'], 'Es un efecto **no buscado**.'),
    sc(`${fuente}\n\n¿Por qué el argumento del discurso no es válido hoy?`, ['Se basa en un estereotipo de género contrario al principio de igualdad', 'Porque es muy corto', 'Porque lo dijo un congresista'], 'Contradice la **igualdad** del artículo 13.'),
    sc('Una carta de Bolívar es una fuente…', ['primaria', 'secundaria', 'audiovisual'], 'Es de **la época**.'),
    sc('¿Qué competencia evalúa preguntar por los intereses de los actores de un conflicto?', ['Interpretación y análisis de perspectivas', 'Pensamiento social', 'Ortografía'], 'Es el **análisis de perspectivas**.'),
    sc('¿Qué competencia evalúa preguntar por las consecuencias de una medida?', ['Pensamiento reflexivo y sistémico', 'Contenidos locales', 'Cálculo'], 'Es el **pensamiento sistémico**.'),
    tf('El Congreso puede hacer control político a los ministros.', true, 'Incluso con **moción de censura**.'),
    mc('¿Cuáles son órganos de control? (marca todos)', ['Procuraduría', 'Contraloría'], ['Congreso', 'Presidencia'], 'Los órganos de control son **autónomos** frente a las ramas.'),
    match('Une cada competencia de Sociales y Ciudadanas con lo que evalúa.', [['Pensamiento social', 'usar conceptos de historia, geografía y Constitución'], ['Interpretación y análisis de perspectivas', 'reconocer intereses y posturas de los actores'], ['Pensamiento reflexivo y sistémico', 'identificar dimensiones y consecuencias de un problema']], 'Así se describen las tres competencias en la Guía de orientación Saber 11.'),
    ord('Ordena el análisis de un problema social.', ['Identificar actores e intereses', 'Reconocer las dimensiones', 'Prever consecuencias', 'Proponer una solución'], 'Del diagnóstico a la **propuesta**.'),
  ],
}
