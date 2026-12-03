import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const caso = `> En un municipio, la alcaldía quiere construir una vía que conecte veredas aisladas con el casco urbano. Los campesinos la apoyan porque podrán sacar sus cosechas. Una comunidad indígena se opone porque la vía atravesaría un territorio sagrado y no fueron consultados. Un grupo ambientalista advierte que la obra afectaría un nacimiento de agua.`

export default {
  tema: 'Globalización, conflicto y paz',
  summary: 'Globalización y comercio internacional, ideologías políticas, el conflicto armado colombiano y la construcción de paz, diversidad cultural y análisis de perspectivas para 10.º.',
  description: 'Un curso para **10.º** que analiza la **globalización**, las grandes **ideologías políticas**, el **conflicto armado** colombiano y el **Acuerdo de Paz** de 2016, y entrena la capacidad de comprender distintas **perspectivas** frente a un problema, como en Saber 11.',
  c: 'SC-2',
  objectives: ['Explicar la globalización y sus efectos.', 'Diferenciar ideologías políticas.', 'Analizar causas y actores del conflicto armado.', 'Comprender el Acuerdo de Paz y los derechos de las víctimas.', 'Identificar intereses y perspectivas en un conflicto social.'],
  glossary: [['globalización', 'Proceso de creciente interconexión económica, cultural y tecnológica entre países.'], ['TLC', 'Tratado de libre comercio: acuerdo para reducir aranceles entre países.'], ['justicia transicional', 'Mecanismos para pasar de un conflicto a la paz garantizando verdad, justicia, reparación y no repetición.'], ['consulta previa', 'Derecho de los pueblos étnicos a ser consultados sobre medidas que los afectan.']],
  modules: [
    {
      key: 'globalizacion',
      title: 'Globalización',
      lessons: [
        {
          key: 'que-es-la-globalizacion',
          title: '¿Qué es la globalización?',
          md: `## Un mundo interconectado

La **globalización** es la creciente **interdependencia** entre países en:

- **Economía**: comercio internacional, empresas multinacionales, inversión extranjera.
- **Tecnología**: internet, telecomunicaciones.
- **Cultura**: música, cine, moda y costumbres que circulan por el mundo.
- **Política**: organismos internacionales (ONU, OMC, OEA).

Se aceleró desde los años **90**, tras el fin de la Guerra Fría y con la expansión de internet.`,
          items: [
            sc('¿Qué es la globalización?', ['La creciente interconexión entre países', 'El aislamiento de los países', 'Un tratado de paz'], 'Es la **interdependencia** creciente.'),
            sc('¿Desde cuándo se aceleró la globalización?', ['Desde los años 90', 'Desde la Edad Media', 'Desde 2050'], 'Tras el fin de la Guerra Fría, en los **90**.'),
            mc('¿Cuáles son dimensiones de la globalización? (marca todas)', ['Económica', 'Cultural', 'Tecnológica'], ['Feudal'], 'El feudalismo es un sistema **medieval**.'),
            sc('¿Qué organismo regula el comercio internacional?', ['La OMC', 'La FIFA', 'El ICBF'], 'La **Organización Mundial del Comercio**.'),
            tf('Escuchar música de otros países en plataformas digitales es una expresión de la globalización cultural.', true, 'Es circulación **cultural global**.'),
          ],
        },
        {
          key: 'efectos-de-la-globalizacion',
          title: 'Oportunidades y riesgos',
          md: `## Dos caras

| Oportunidades | Riesgos |
|---|---|
| Acceso a mercados para exportar | Competencia desigual para pequeños productores |
| Tecnología e información | Pérdida de identidades culturales |
| Inversión y empleo | Dependencia económica y desigualdad |
| Cooperación internacional | Problemas globales (pandemias, crisis financieras) |

Colombia ha firmado **TLC** con Estados Unidos (2012), la Unión Europea y otros países. Benefician a algunos sectores exportadores, pero afectan a productores que compiten con importaciones baratas.`,
          items: [
            sc('¿Qué es un TLC?', ['Un tratado para reducir aranceles entre países', 'Un canal de televisión', 'Un impuesto nuevo'], 'Un **tratado de libre comercio**.'),
            sc('¿Qué riesgo trae la globalización para pequeños productores?', ['Competir con importaciones más baratas', 'No poder sembrar', 'Perder el idioma'], 'Enfrentan **competencia desigual**.'),
            sc('¿Con qué país firmó Colombia un TLC vigente desde 2012?', ['Estados Unidos', 'Rusia', 'Australia'], 'Con **Estados Unidos**.'),
            sc('La pandemia de covid-19 mostró que…', ['los problemas pueden volverse globales rápidamente', 'los países están aislados', 'la globalización terminó'], 'Un problema local se volvió **global**.'),
            tf('La globalización tiene efectos positivos y negativos.', true, 'Tiene **oportunidades y riesgos**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué tipo de empresa opera en muchos países?', ['Multinacional', 'Familiar local', 'Feudal'], 'Es una **multinacional**.'),
        sc('¿Qué tecnología impulsó la globalización desde los 90?', ['Internet', 'La máquina de vapor', 'La imprenta'], '**Internet**.'),
        tf('Los TLC benefician por igual a todos los sectores de la economía.', false, 'Benefician a unos y **afectan a otros**.'),
        sc('Un riesgo cultural de la globalización es…', ['la pérdida de identidades locales', 'el aumento de lenguas indígenas', 'la desaparición de internet'], 'Puede **homogeneizar** culturas.'),
      ],
    },
    {
      key: 'ideologias-politicas',
      title: 'Ideologías políticas',
      lessons: [
        {
          key: 'grandes-ideologias',
          title: 'Liberalismo, socialismo y conservadurismo',
          md: `## Visiones de la sociedad

| Ideología | Idea central |
|---|---|
| **Liberalismo** | Libertades individuales, propiedad privada, mercado, Estado limitado |
| **Socialismo** | Igualdad, propiedad colectiva o fuerte papel del Estado en la economía |
| **Conservadurismo** | Tradición, orden, instituciones establecidas |
| **Socialdemocracia** | Economía de mercado con Estado de bienestar (salud, educación, pensiones) |
| **Anarquismo** | Rechazo a toda forma de Estado |

En la práctica, los partidos combinan ideas de varias corrientes.`,
          items: deParejas((x) => `¿Qué ideología defiende principalmente ${x}?`, [['las libertades individuales y el mercado con un Estado limitado', 'Liberalismo'], ['la igualdad y un fuerte control del Estado sobre la economía', 'Socialismo'], ['la tradición y las instituciones establecidas', 'Conservadurismo'], ['el mercado con un Estado de bienestar fuerte', 'Socialdemocracia'], ['la eliminación de toda forma de Estado', 'Anarquismo']], (x, i) => `Esa idea corresponde al **${i.toLowerCase()}**.`),
        },
        {
          key: 'izquierda-y-derecha',
          title: 'Izquierda, derecha y democracia',
          md: `## Un espectro, no dos cajas

Los términos **izquierda** y **derecha** nacieron en la Asamblea francesa de 1789:

- **Izquierda**: tiende a priorizar la **igualdad** y la intervención del Estado.
- **Derecha**: tiende a priorizar la **libertad económica**, el orden y la tradición.
- **Centro**: combina posiciones.

En una democracia, todas las corrientes que respetan las reglas y los derechos humanos pueden participar. Lo inaceptable es usar la **violencia** para imponer ideas.`,
          items: [
            sc('¿Dónde nacieron los términos "izquierda" y "derecha" en política?', ['En la Asamblea francesa de 1789', 'En la antigua Roma', 'En la Guerra Fría'], 'Por la ubicación de los diputados en **1789**.'),
            sc('¿Qué suele priorizar la izquierda?', ['La igualdad y la intervención del Estado', 'La monarquía', 'La eliminación de impuestos'], 'Prioriza la **igualdad**.'),
            sc('¿Qué es inaceptable en una democracia, sin importar la ideología?', ['Usar la violencia para imponer ideas', 'Votar', 'Debatir'], 'La **violencia** es inaceptable.'),
            tf('Las ideologías políticas forman un espectro con posiciones intermedias.', true, 'Existe el **centro** y matices.'),
            sc('Un partido propone bajar impuestos y reducir el tamaño del Estado. ¿Hacia dónde se ubica?', ['Hacia la derecha', 'Hacia la izquierda', 'Hacia el anarquismo puro'], 'Prioriza la **libertad económica**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué ideología combina mercado y Estado de bienestar?', ['Socialdemocracia', 'Anarquismo', 'Absolutismo'], 'La **socialdemocracia**.'),
        sc('¿Qué ideología rechaza toda forma de Estado?', ['Anarquismo', 'Liberalismo', 'Conservadurismo'], 'El **anarquismo**.'),
        tf('En democracia pueden convivir distintas ideologías.', true, 'Si respetan **las reglas y los derechos**.'),
        sc('¿Qué valor prioriza el liberalismo clásico?', ['La libertad individual', 'La propiedad colectiva', 'El poder absoluto del rey'], 'La **libertad individual**.'),
      ],
    },
    {
      key: 'conflicto-armado',
      title: 'El conflicto armado colombiano',
      lessons: [
        {
          key: 'causas-y-actores',
          title: 'Causas y actores',
          md: `## Un conflicto de más de 50 años

**Causas** (múltiples y relacionadas):
- **Desigualdad en la tenencia de la tierra**.
- **Exclusión política** (herencia del Frente Nacional).
- Débil presencia del Estado en muchas regiones.
- El **narcotráfico** como combustible desde los años 80.

**Actores**: guerrillas (**FARC**, **ELN**, M-19), grupos **paramilitares** (AUC), la fuerza pública y redes de narcotráfico. La **población civil** fue la más afectada: más de **9 millones de víctimas** registradas, la mayoría por **desplazamiento forzado**.`,
          items: [
            mc('¿Cuáles son causas del conflicto armado colombiano? (marca todas)', ['Desigualdad en la tenencia de la tierra', 'Exclusión política', 'Narcotráfico'], ['La Revolución industrial inglesa'], 'Son causas **internas** del país.'),
            sc('¿Qué hecho victimizante afectó a más personas en Colombia?', ['El desplazamiento forzado', 'Los terremotos', 'Las inundaciones'], 'El **desplazamiento forzado**.'),
            sc('¿Qué grupo armado ilegal se desmovilizó entre 2003 y 2006?', ['Las AUC (paramilitares)', 'El ELN', 'El ejército nacional'], 'Las **AUC**.'),
            sc('¿Qué guerrilla firmó la paz en 1990 y participó en la Asamblea Constituyente?', ['El M-19', 'Las FARC', 'El ELN'], 'El **M-19**.'),
            tf('La población civil fue la principal víctima del conflicto armado.', true, 'Hay más de **9 millones** de víctimas registradas.'),
          ],
        },
        {
          key: 'acuerdo-de-paz',
          title: 'El Acuerdo de Paz de 2016',
          md: `## Del conflicto a la construcción de paz

En **2016**, el Gobierno y las **FARC-EP** firmaron el **Acuerdo Final** tras negociar en La Habana. Sus puntos:

1. Reforma rural integral.
2. Participación política.
3. Fin del conflicto (dejación de armas).
4. Solución al problema de las drogas ilícitas.
5. **Víctimas**: Sistema Integral de Verdad, Justicia, Reparación y No Repetición (**JEP**, **Comisión de la Verdad**, Unidad de Búsqueda de Personas Desaparecidas).
6. Implementación y verificación.

Antes, en el **plebiscito** de octubre de 2016, ganó el "No" por estrecho margen; el acuerdo se renegoció y fue refrendado por el Congreso.`,
          items: [
            sc('¿En qué año se firmó el Acuerdo de Paz con las FARC?', ['2016', '1991', '1958'], 'En **2016**.'),
            sc('¿Qué es la JEP?', ['La Jurisdicción Especial para la Paz', 'Un partido político', 'Una empresa'], 'Es la **Jurisdicción Especial para la Paz**.'),
            sc('¿Qué ganó en el plebiscito de 2016?', ['El "No", por estrecho margen', 'El "Sí", por amplio margen', 'No hubo plebiscito'], 'Ganó el **"No"**; luego se renegoció.'),
            mc('¿Qué derechos busca garantizar el sistema para las víctimas? (marca todos)', ['Verdad', 'Justicia', 'Reparación', 'No repetición'], ['Olvido obligatorio'], 'Son los cuatro **derechos de las víctimas**.'),
            ord('Ordena estos hechos.', ['Negociación en La Habana', 'Plebiscito (octubre de 2016)', 'Renegociación y firma del Acuerdo', 'Implementación'], 'Así avanzó el proceso de **paz**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué punto del Acuerdo de Paz trata el campo?', ['Reforma rural integral', 'Participación deportiva', 'Política monetaria'], 'La **reforma rural integral**.'),
        sc('¿Qué entidad busca esclarecer lo ocurrido en el conflicto?', ['La Comisión de la Verdad', 'La DIAN', 'La Federación de Cafeteros'], 'La **Comisión de la Verdad**.'),
        tf('El narcotráfico financió a varios actores armados.', true, 'Fue un **combustible** del conflicto.'),
        sc('¿Qué es la justicia transicional?', ['Mecanismos para pasar del conflicto a la paz garantizando derechos de las víctimas', 'Una justicia solo para delitos de tránsito', 'Un tipo de impuesto'], 'Así se define.'),
      ],
    },
    {
      key: 'diversidad-cultural',
      title: 'Diversidad y derechos étnicos',
      lessons: [
        {
          key: 'pueblos-etnicos',
          title: 'Pueblos étnicos de Colombia',
          md: `## Un país pluriétnico

La Constitución de 1991 reconoce y protege la **diversidad étnica y cultural**:

- **Pueblos indígenas**: más de 100 pueblos, con **resguardos** y autoridades propias.
- **Comunidades negras, afrocolombianas, raizales y palenqueras**: la **Ley 70 de 1993** les reconoce territorios colectivos.
- **San Basilio de Palenque**: primer pueblo libre de América, con lengua propia (palenquero).
- **Pueblo Rrom** (gitano).

Derechos clave: **territorio**, **autonomía**, **lengua propia** (oficial en sus territorios) y **consulta previa**.`,
          items: [
            sc('¿Qué ley reconoce territorios colectivos a comunidades negras?', ['La Ley 70 de 1993', 'La Ley de Tránsito', 'El Código de Hammurabi'], 'La **Ley 70 de 1993**.'),
            sc('¿Qué pueblo es considerado el primer pueblo libre de América?', ['San Basilio de Palenque', 'Cartagena', 'Popayán'], '**San Basilio de Palenque**.'),
            sc('¿Qué es la consulta previa?', ['El derecho de los pueblos étnicos a ser consultados sobre proyectos que los afectan', 'Una encuesta comercial', 'Un examen escolar'], 'Es un **derecho fundamental colectivo**.'),
            sc('¿Cómo se llaman los territorios colectivos indígenas?', ['Resguardos', 'Feudos', 'Encomiendas'], '**Resguardos**.'),
            tf('Las lenguas indígenas son oficiales en sus territorios.', true, 'Lo establece el **artículo 10** de la Constitución.'),
          ],
        },
        {
          key: 'perspectivas-en-conflicto',
          title: 'Analizar perspectivas',
          md: `## Un problema, varios puntos de vista

${caso}

Para analizar un conflicto social:
1. Identifica a los **actores**.
2. Reconoce sus **intereses** y **argumentos**.
3. Detecta qué **derechos** están en juego.
4. Busca soluciones que **concilien** intereses (diálogo, consulta, alternativas).`,
          items: [
            sc(`${caso}\n\n¿Qué interés defienden los campesinos?`, ['Poder sacar sus cosechas al mercado', 'Proteger el territorio sagrado', 'Proteger el nacimiento de agua'], 'Buscan **conectividad** para sus productos.'),
            sc(`${caso}\n\n¿Qué derecho reclama la comunidad indígena?`, ['La consulta previa', 'El derecho al voto', 'La libertad de cultos únicamente'], 'No fueron **consultados**.'),
            sc(`${caso}\n\n¿Qué preocupación tiene el grupo ambientalista?`, ['La afectación de un nacimiento de agua', 'El precio del pasaje', 'El horario escolar'], 'Le preocupa el **agua**.'),
            sc(`${caso}\n\n¿Cuál sería una solución que busque conciliar intereses?`, ['Hacer la consulta previa y estudiar un trazado alternativo que proteja el agua', 'Construir la vía sin consultar a nadie', 'Cancelar todo sin escuchar a los campesinos'], 'Busca **equilibrar** derechos e intereses.'),
            tf(`${caso}\n\nEn este caso, solo uno de los actores tiene argumentos válidos.`, false, 'Todos tienen **intereses legítimos**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué artículo reconoce las lenguas indígenas como oficiales en sus territorios?', ['El artículo 10', 'El artículo 1', 'El artículo 103'], 'El **artículo 10**.'),
        sc('¿Qué lengua se habla en San Basilio de Palenque, además del español?', ['El palenquero', 'El creole', 'El wayuunaiki'], 'El **palenquero**.'),
        tf('Analizar un conflicto social implica reconocer los intereses de todos los actores.', true, 'Es la base del **análisis de perspectivas**.'),
        sc('¿Cuál es el primer paso para analizar un conflicto social?', ['Identificar a los actores', 'Elegir un culpable', 'Ignorar las diferencias'], 'Identificar a los **actores**.'),
      ],
    },
    {
      key: 'ciudadania-global',
      title: 'Ciudadanía y problemas globales',
      lessons: [
        {
          key: 'migraciones',
          title: 'Migraciones',
          md: `## Personas en movimiento

Las personas migran por **causas** económicas (buscar empleo), políticas (persecución), de violencia o ambientales (sequías, desastres).

- Colombia es país de **emigración** (millones de colombianos viven en el exterior) y, recientemente, de **inmigración**: recibió cerca de **3 millones de venezolanos**.
- En 2021 creó el **Estatuto Temporal de Protección** para regularizar a migrantes venezolanos.

Retos: integración, acceso a salud y educación, y prevenir la **xenofobia** (rechazo a los extranjeros).`,
          items: [
            mc('¿Cuáles son causas de la migración? (marca todas)', ['Buscar empleo', 'Huir de la violencia', 'Desastres ambientales'], ['El cambio de horario'], 'El cambio de horario no causa migraciones.'),
            sc('¿Qué es la xenofobia?', ['El rechazo o el odio hacia los extranjeros', 'El miedo a los aviones', 'El estudio de los idiomas'], 'Es el rechazo a los **extranjeros**.'),
            sc('¿Qué medida tomó Colombia en 2021 para migrantes venezolanos?', ['El Estatuto Temporal de Protección', 'Cerrar todas las fronteras para siempre', 'Prohibir la entrada de colombianos'], 'El **Estatuto Temporal de Protección**.'),
            sc('¿Cuántos migrantes venezolanos, aproximadamente, ha recibido Colombia?', ['Cerca de 3 millones', 'Cerca de 300', 'Ninguno'], 'Cerca de **3 millones**.'),
            tf('Colombia es a la vez un país de emigración e inmigración.', true, 'Muchos colombianos emigran y muchos venezolanos **llegan**.'),
          ],
        },
        {
          key: 'cambio-climatico',
          title: 'Cambio climático y responsabilidad',
          md: `## Un problema global, respuestas locales

El **cambio climático** es causado principalmente por los **gases de efecto invernadero** (CO₂, metano) de la quema de combustibles fósiles y la deforestación.

- El **Acuerdo de París** (2015) busca limitar el calentamiento global a menos de **2 °C**.
- Los países ricos han emitido históricamente la mayor parte de esos gases; los países pobres sufren muchos de sus efectos: **justicia climática**.
- En Colombia, la principal fuente de emisiones es la **deforestación** y el uso del suelo.

Acciones: transición energética, frenar la deforestación, consumo responsable.`,
          items: [
            sc('¿Qué acuerdo internacional de 2015 busca limitar el calentamiento global?', ['El Acuerdo de París', 'El Tratado de Versalles', 'El Acuerdo de La Habana'], 'El **Acuerdo de París**.'),
            sc('¿Cuál es la principal fuente de emisiones en Colombia?', ['La deforestación y el uso del suelo', 'Las fábricas de aviones', 'La energía nuclear'], 'La **deforestación**.'),
            sc('¿Qué plantea la justicia climática?', ['Que quienes más contaminaron tienen mayor responsabilidad', 'Que nadie es responsable', 'Que solo los pobres deben actuar'], 'La responsabilidad es **diferenciada**.'),
            mc('¿Cuáles son gases de efecto invernadero? (marca todos)', ['Dióxido de carbono (CO₂)', 'Metano'], ['Oxígeno puro del aire'], 'El oxígeno no es gas de efecto invernadero.'),
            tf('El cambio climático afecta más a las poblaciones vulnerables.', true, 'Por eso se habla de **justicia climática**.'),
          ],
        },
      ],
      quiz: [
        sc('Una persona que deja su país por persecución política es…', ['refugiada o solicitante de asilo', 'turista', 'empresario'], 'Huye de **persecución**.'),
        sc('¿Qué meta tiene el Acuerdo de París?', ['Limitar el calentamiento global a menos de 2 °C', 'Eliminar todos los árboles', 'Aumentar el uso de carbón'], 'Menos de **2 °C**.'),
        tf('La xenofobia es una forma de discriminación.', true, 'Rechaza a las personas por ser **extranjeras**.'),
        sc('¿Qué acción local ayuda contra el cambio climático en Colombia?', ['Frenar la deforestación', 'Talar más bosques', 'Quemar más carbón'], '**Frenar la deforestación**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué es la globalización?', ['La creciente interdependencia entre países', 'El aislamiento económico', 'Una ideología política'], 'Es la **interdependencia** global.'),
    sc('¿Qué riesgo de la globalización afecta a pequeños campesinos?', ['La competencia con importaciones baratas', 'El aumento de los aranceles', 'La desaparición de los mercados'], 'Compiten **en desventaja**.'),
    sc('¿Qué ideología defiende la propiedad colectiva y la igualdad?', ['Socialismo', 'Liberalismo', 'Conservadurismo'], 'El **socialismo**.'),
    sc('¿Qué ideología defiende la tradición y el orden?', ['Conservadurismo', 'Anarquismo', 'Socialismo'], 'El **conservadurismo**.'),
    sc('¿Cuál es una causa estructural del conflicto armado colombiano?', ['La desigualdad en la tenencia de la tierra', 'El clima tropical', 'La música vallenata'], 'La **concentración de la tierra**.'),
    sc('¿Con qué grupo firmó el Gobierno el Acuerdo de Paz de 2016?', ['Las FARC-EP', 'El M-19', 'Las AUC'], 'Con las **FARC-EP**.'),
    sc('¿Qué entidad juzga los crímenes más graves del conflicto según el Acuerdo?', ['La JEP', 'El Concejo municipal', 'La Registraduría'], 'La **JEP**.'),
    sc('¿Qué derecho tienen los pueblos étnicos frente a proyectos en sus territorios?', ['La consulta previa', 'El derecho al olvido', 'La revocatoria'], 'La **consulta previa**.'),
    sc(`${caso}\n\n¿Qué actores tienen intereses en este conflicto?`, ['Campesinos, comunidad indígena, ambientalistas y alcaldía', 'Solo la alcaldía', 'Solo los ambientalistas'], 'Son **cuatro actores** con intereses distintos.'),
    sc('¿Qué es la xenofobia?', ['Rechazo a los extranjeros', 'Amor por los viajes', 'Un tipo de migración'], 'Es **discriminación** contra extranjeros.'),
    sc('¿Qué acuerdo busca limitar el calentamiento global?', ['El Acuerdo de París', 'El Frente Nacional', 'El Pacto de Varsovia'], 'El **Acuerdo de París**.'),
    tf('El Acuerdo de Paz incluyó un punto sobre las víctimas.', true, 'El **punto 5**.'),
    mc('¿Qué derechos tienen las víctimas del conflicto? (marca todos)', ['Verdad', 'Justicia', 'Reparación'], ['Venganza'], 'Verdad, justicia, reparación y **no repetición**.'),
    match('Une cada término con su definición.', [['TLC', 'tratado para reducir aranceles'], ['Resguardo', 'territorio colectivo indígena'], ['JEP', 'tribunal de justicia transicional']], 'Conceptos clave del curso.'),
    ord('Ordena los pasos para analizar un conflicto social.', ['Identificar actores', 'Reconocer intereses', 'Detectar derechos en juego', 'Proponer soluciones'], 'Del diagnóstico a la **solución**.'),
  ],
}
