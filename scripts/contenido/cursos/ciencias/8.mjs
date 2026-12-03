import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Reproducción, control y reacciones',
  summary: 'Reproducción sexual y asexual, ADN y herencia, sistemas nervioso y endocrino, enlaces y reacciones químicas, y presión en fluidos para 8.º.',
  description: 'Un curso para **8.º** sobre cómo se **reproducen** los seres vivos y cómo heredan sus características (**ADN**), cómo el cuerpo se **regula** con los sistemas nervioso y endocrino, cómo se unen los átomos y ocurren las **reacciones químicas**, y cómo actúa la **presión** en líquidos y gases.',
  c: 'CN-2',
  objectives: ['Comparar la reproducción sexual y asexual.', 'Explicar la relación entre ADN, genes y cromosomas.', 'Describir el control nervioso y hormonal.', 'Diferenciar enlaces iónicos y covalentes y balancear ecuaciones sencillas.', 'Aplicar el concepto de presión en fluidos.'],
  glossary: [['gen', 'Fragmento de ADN que contiene la información para una característica.'], ['hormona', 'Sustancia química que viaja por la sangre y regula funciones del cuerpo.'], ['enlace covalente', 'Unión entre átomos que comparten electrones.'], ['presión', 'Fuerza aplicada sobre una superficie: P = F / A.']],
  modules: [
    {
      key: 'reproduccion',
      title: 'Reproducción',
      lessons: [
        {
          key: 'sexual-y-asexual',
          title: 'Sexual y asexual',
          md: `## Dos estrategias

| Asexual | Sexual |
|---|---|
| Un solo progenitor | Dos progenitores |
| Descendientes **idénticos** (clones) | Descendientes **diferentes** (variación) |
| Rápida | Más lenta, pero genera diversidad |
| Bacterias (bipartición), levaduras (gemación), papa (tubérculos) | Animales y plantas con flores |

En la reproducción sexual se unen dos **gametos** (óvulo y espermatozoide) en la **fecundación** y se forma un **cigoto**.`,
          items: [
            sc('¿Qué tipo de reproducción produce descendientes idénticos?', ['Asexual', 'Sexual', 'Ninguna'], 'La **asexual** produce clones.'),
            sc('¿Qué ventaja tiene la reproducción sexual?', ['Genera variación entre los descendientes', 'Es más rápida', 'Necesita un solo progenitor'], 'La **variación** ayuda a adaptarse.'),
            match('Une cada organismo con su forma de reproducción.', [['Bacteria', 'bipartición'], ['Levadura', 'gemación'], ['Papa', 'tubérculos']], 'Formas de reproducción **asexual**.'),
            tf('El cigoto se forma por la unión de un óvulo y un espermatozoide.', true, 'Ocurre en la **fecundación**.'),
          ],
        },
        {
          key: 'reproduccion-humana',
          title: 'Reproducción humana y salud sexual',
          md: `## Responsabilidad y cuidado

- En la **pubertad** las hormonas producen cambios físicos y emocionales.
- El **ciclo menstrual** dura aproximadamente 28 días.
- La fecundación ocurre en las **trompas de Falopio**; el embrión se desarrolla en el **útero** durante unos **9 meses**.

**Salud sexual**: conocer el cuerpo, respetar las decisiones propias y ajenas, prevenir **infecciones de transmisión sexual** (ITS) y el **embarazo adolescente**, y buscar orientación en servicios de salud amigables para jóvenes.`,
          items: [
            sc('¿Dónde ocurre normalmente la fecundación en el ser humano?', ['En las trompas de Falopio', 'En el estómago', 'En los ovarios únicamente'], 'En las **trompas de Falopio**.'),
            sc('¿Cuánto dura aproximadamente el embarazo humano?', ['9 meses', '3 meses', '2 años'], 'Unos **9 meses**.'),
            sc('¿Qué produce los cambios de la pubertad?', ['Las hormonas', 'La comida chatarra', 'El ejercicio'], 'Las **hormonas sexuales**.'),
            tf('La salud sexual incluye respetar las decisiones propias y las de los demás.', true, 'El **respeto** y el consentimiento son fundamentales.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué son los gametos?', ['Células sexuales: óvulo y espermatozoide', 'Células de la piel', 'Hormonas'], 'Son las **células sexuales**.'),
        sc('¿Qué tipo de reproducción tiene una estrella de mar que regenera un brazo y forma otro individuo?', ['Asexual (fragmentación)', 'Sexual', 'Fotosíntesis'], 'Es **fragmentación**, asexual.'),
        tf('La reproducción asexual genera mucha variación genética.', false, 'Produce **clones**.'),
        sc('¿En qué órgano se desarrolla el embrión humano?', ['El útero', 'El ovario', 'La vejiga'], 'En el **útero**.'),
      ],
    },
    {
      key: 'herencia',
      title: 'ADN y herencia',
      lessons: [
        {
          key: 'adn-genes-cromosomas',
          title: 'ADN, genes y cromosomas',
          md: `## La información de la vida

- El **ADN** (ácido desoxirribonucleico) contiene las instrucciones de cada ser vivo. Tiene forma de **doble hélice** (Watson y Crick, 1953).
- Un **gen** es un fragmento de ADN con la información para una característica.
- Los **cromosomas** son el ADN enrollado. Los humanos tenemos **46** (23 pares) en cada célula, excepto en los gametos, que tienen **23**.
- El sexo biológico se determina por los cromosomas **XX** o **XY**.`,
          items: [
            sc('¿Qué forma tiene la molécula de ADN?', ['Doble hélice', 'Esfera', 'Cubo'], 'Una **doble hélice**.'),
            sc('¿Cuántos cromosomas tiene una célula humana del cuerpo?', ['46', '23', '100'], '**46** (23 pares).'),
            sc('¿Cuántos cromosomas tiene un óvulo humano?', ['23', '46', '92'], 'Los gametos tienen **23**.'),
            tf('Un gen es un fragmento de ADN con información para una característica.', true, 'Así se define el **gen**.'),
          ],
        },
        {
          key: 'caracteres-heredados',
          title: 'Caracteres heredados',
          md: `## ¿Por qué me parezco a mi familia?

Heredamos **un alelo** (versión de un gen) de cada progenitor.

- **Dominante** (mayúscula, A): se manifiesta aunque haya solo uno.
- **Recesivo** (minúscula, a): solo se manifiesta si hay dos (aa).

Ejemplo: si A = ojos oscuros y a = ojos claros:
- AA u Aa → ojos oscuros.
- aa → ojos claros.

Algunas características dependen también del **ambiente** (por ejemplo, la estatura depende de la nutrición).`,
          items: [
            sc('Si A (dominante) = ojos oscuros, ¿qué color de ojos tiene una persona Aa?', ['Oscuros', 'Claros', 'Mitad y mitad'], 'El alelo **dominante** se manifiesta.'),
            sc('¿Qué combinación produce el carácter recesivo?', ['aa', 'AA', 'Aa'], 'Solo con **dos alelos recesivos**.'),
            sc('¿Cuántos alelos de cada gen heredamos de cada progenitor?', ['Uno', 'Dos', 'Ninguno'], 'Uno del padre y **uno de la madre**.'),
            tf('Algunas características dependen de los genes y también del ambiente.', true, 'Como la **estatura**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Quiénes describieron la estructura del ADN en 1953?', ['Watson y Crick', 'Newton y Galileo', 'Mendeléiev y Dalton'], '**Watson y Crick** (con datos de Rosalind Franklin).'),
        sc('¿Qué combinación de cromosomas sexuales tiene un hombre?', ['XY', 'XX', 'YY'], '**XY**.'),
        tf('Un alelo recesivo se manifiesta aunque solo haya uno.', false, 'Necesita **dos copias**.'),
        sc('¿Qué es un alelo?', ['Una versión de un gen', 'Un tipo de célula', 'Una hormona'], 'Una **versión** de un gen.'),
      ],
    },
    {
      key: 'control-y-regulacion',
      title: 'Control y regulación',
      lessons: [
        {
          key: 'sistema-nervioso',
          title: 'El sistema nervioso',
          md: `## Comunicación rápida

- **Sistema nervioso central**: **encéfalo** (cerebro, cerebelo, tronco encefálico) y **médula espinal**.
- **Sistema nervioso periférico**: los **nervios** que conectan con todo el cuerpo.

| Parte | Función |
|---|---|
| Cerebro | pensamiento, memoria, movimientos voluntarios |
| Cerebelo | equilibrio y coordinación |
| Tronco encefálico | funciones vitales (respiración, ritmo cardiaco) |

Las **neuronas** transmiten impulsos eléctricos; se comunican en la **sinapsis**.`,
          items: deParejas((p) => `¿Qué función cumple **${p}**?`, [['el cerebelo', 'Equilibrio y coordinación'], ['el cerebro', 'Pensamiento, memoria y movimientos voluntarios'], ['el tronco encefálico', 'Controlar la respiración y el ritmo cardiaco'], ['la médula espinal', 'Conducir mensajes y coordinar los reflejos']], (p, f) => `${p[0].toUpperCase() + p.slice(1)}: **${f.toLowerCase()}**.`),
        },
        {
          key: 'sistema-endocrino',
          title: 'El sistema endocrino',
          md: `## Comunicación química

Las **glándulas endocrinas** producen **hormonas** que viajan por la sangre:

| Glándula | Hormona | Función |
|---|---|---|
| Hipófisis | hormona del crecimiento | controla otras glándulas y el crecimiento |
| Tiroides | tiroxina | metabolismo |
| Páncreas | **insulina** | baja el azúcar en la sangre |
| Suprarrenales | adrenalina | respuesta ante el peligro |
| Ovarios / testículos | estrógenos / testosterona | caracteres sexuales |

La **diabetes** se relaciona con problemas en la producción o el uso de la insulina.`,
          items: [
            sc('¿Qué hormona regula el azúcar en la sangre?', ['La insulina', 'La adrenalina', 'La testosterona'], 'La **insulina**, del páncreas.'),
            sc('¿Qué hormona prepara al cuerpo ante un susto?', ['La adrenalina', 'La insulina', 'La tiroxina'], 'La **adrenalina**.'),
            sc('¿Qué glándula controla a muchas otras glándulas?', ['La hipófisis', 'La tiroides', 'El páncreas'], 'La **hipófisis**.'),
            tf('Las hormonas viajan por la sangre.', true, 'Así llegan a **todo el cuerpo**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se llama la comunicación entre dos neuronas?', ['Sinapsis', 'Mitosis', 'Fotosíntesis'], 'La **sinapsis**.'),
        sc('¿Qué enfermedad se relaciona con la insulina?', ['La diabetes', 'La gripa', 'La caries'], 'La **diabetes**.'),
        tf('El sistema nervioso actúa más rápido que el endocrino.', true, 'Usa **impulsos eléctricos**.'),
        sc('¿Qué parte del sistema nervioso coordina el equilibrio?', ['El cerebelo', 'La tiroides', 'El páncreas'], 'El **cerebelo**.'),
      ],
    },
    {
      key: 'enlaces-y-reacciones',
      title: 'Enlaces y reacciones químicas',
      lessons: [
        {
          key: 'enlaces-quimicos',
          title: 'Enlaces químicos',
          md: `## ¿Cómo se unen los átomos?

- **Enlace iónico**: un átomo **cede** electrones y otro los **gana** (metal + no metal). Ejemplo: NaCl (sal de cocina).
- **Enlace covalente**: los átomos **comparten** electrones (no metales). Ejemplos: H₂O, CO₂, O₂.
- **Enlace metálico**: entre átomos de metales; explica que conduzcan electricidad.

Los átomos se unen para alcanzar una configuración **más estable** (regla del octeto: 8 electrones en el último nivel).`,
          items: [
            sc('¿Qué tipo de enlace tiene la sal de cocina (NaCl)?', ['Iónico', 'Covalente', 'Metálico'], 'Metal (Na) + no metal (Cl): **iónico**.'),
            sc('¿Qué tipo de enlace tiene la molécula de agua?', ['Covalente', 'Iónico', 'Metálico'], 'Comparten electrones: **covalente**.'),
            sc('¿Qué ocurre en un enlace iónico?', ['Un átomo cede electrones y otro los gana', 'Los átomos comparten electrones', 'Los átomos se separan'], 'Hay **transferencia** de electrones.'),
            tf('La regla del octeto dice que los átomos tienden a tener 8 electrones en su último nivel.', true, 'Así alcanzan **estabilidad**.'),
          ],
        },
        {
          key: 'reacciones-quimicas',
          title: 'Reacciones y ecuaciones químicas',
          md: `## Reactivos → productos

En una reacción química, los **reactivos** se transforman en **productos**:

2H₂ + O₂ → 2H₂O

**Ley de conservación de la masa** (Lavoisier): la masa no se crea ni se destruye; por eso las ecuaciones deben estar **balanceadas** (mismo número de átomos de cada elemento a cada lado).

Tipos: **síntesis** (A + B → AB), **descomposición** (AB → A + B), **combustión** (combustible + O₂ → CO₂ + H₂O).`,
          items: [
            sc('En 2H₂ + O₂ → 2H₂O, ¿cuáles son los reactivos?', ['H₂ y O₂', 'H₂O', 'Solo O₂'], 'Los que están **antes de la flecha**.'),
            sc('¿Qué ley explica por qué se balancean las ecuaciones?', ['La conservación de la masa', 'La ley de Ohm', 'La ley de la gravedad'], 'La **ley de Lavoisier**.'),
            sc('¿Cuántos átomos de hidrógeno hay en el lado de los productos de 2H₂ + O₂ → 2H₂O?', ['4', '2', '1'], '2 moléculas × 2 átomos = **4**.'),
            match('Une cada reacción con su tipo.', [['A + B → AB', 'síntesis'], ['AB → A + B', 'descomposición'], ['CH₄ + 2O₂ → CO₂ + 2H₂O', 'combustión']], 'Tipos de **reacciones**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué tipo de enlace se forma al compartir electrones?', ['Covalente', 'Iónico', 'Metálico'], 'El **covalente**.'),
        sc('¿Qué productos se forman en una combustión completa?', ['Dióxido de carbono y agua', 'Oxígeno e hidrógeno', 'Sal y azúcar'], '**CO₂ y H₂O**.'),
        tf('En una reacción química la masa total se conserva.', true, 'Ley de **conservación de la masa**.'),
        sc('¿Quién formuló la ley de conservación de la masa?', ['Lavoisier', 'Darwin', 'Mendel'], '**Antoine Lavoisier**.'),
      ],
    },
    {
      key: 'presion-y-fluidos',
      title: 'Presión y fluidos',
      lessons: [
        {
          key: 'presion',
          title: 'La presión',
          md: `## Fuerza sobre una superficie

**P = F / A** (se mide en pascales, Pa = N/m²)

- Con la **misma fuerza**, menor área → **más presión**: un cuchillo afilado corta mejor; los tacones se hunden en el pasto.
- Mayor área → **menos presión**: las raquetas de nieve, las llantas anchas de un tractor.

Ejemplo: una fuerza de 200 N sobre 0,5 m² ejerce una presión de **400 Pa**.`,
          items: [
            sc('Una fuerza de 100 N actúa sobre 2 m². ¿Cuál es la presión?', ['50 Pa', '200 Pa', '102 Pa'], 'P = 100 / 2 = **50 Pa**.'),
            sc('¿Por qué un cuchillo afilado corta mejor?', ['Porque concentra la fuerza en un área pequeña', 'Porque pesa más', 'Porque es de metal'], 'Menor área → **mayor presión**.'),
            sc('¿Por qué los tractores tienen llantas anchas?', ['Para repartir el peso y no hundirse', 'Para ir más rápido', 'Por estética'], 'Mayor área → **menor presión**.'),
            tf('La presión se mide en pascales.', true, '1 Pa = 1 N/m².'),
          ],
        },
        {
          key: 'principios-de-fluidos',
          title: 'Pascal, Arquímedes y la atmósfera',
          md: `## Líquidos y gases

- **Presión hidrostática**: aumenta con la **profundidad**. Por eso los oídos duelen al bucear hondo.
- **Principio de Pascal**: la presión en un líquido encerrado se transmite igual en todas direcciones → **gato hidráulico**, frenos.
- **Principio de Arquímedes**: un cuerpo sumergido recibe un **empuje** hacia arriba igual al peso del líquido que desaloja → por eso flotan los barcos.
- **Presión atmosférica**: el peso del aire. Es **menor en la montaña** que en la costa.`,
          items: [
            sc('¿Qué principio explica que un barco de acero flote?', ['El principio de Arquímedes', 'El principio de Pascal', 'La ley de Ohm'], 'El **empuje** de Arquímedes.'),
            sc('¿Qué principio usa un gato hidráulico?', ['El principio de Pascal', 'El principio de Arquímedes', 'La gravitación'], 'El de **Pascal**.'),
            sc('¿Dónde es menor la presión atmosférica?', ['En la cima de una montaña', 'En la playa', 'Bajo el mar'], 'Hay **menos aire** encima.'),
            tf('La presión de un líquido aumenta con la profundidad.', true, 'Es la **presión hidrostática**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué fórmula define la presión?', ['P = F / A', 'P = m × v', 'P = d / t'], '**P = F / A**.'),
        sc('¿Por qué duelen los oídos al bucear a gran profundidad?', ['Porque aumenta la presión del agua', 'Porque el agua está fría', 'Porque baja la presión'], 'Aumenta la **presión hidrostática**.'),
        tf('El empuje que recibe un cuerpo sumergido es igual al peso del líquido que desaloja.', true, 'Es el **principio de Arquímedes**.'),
        sc('¿Dónde hierve antes el agua, en Bogotá o en Cartagena?', ['En Bogotá, por la menor presión atmosférica', 'En Cartagena', 'Igual en ambas'], 'Menor presión: **menor punto de ebullición**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué ventaja tiene la reproducción asexual?', ['Es rápida y no necesita pareja', 'Genera mucha variación', 'Requiere dos progenitores'], 'Es **rápida**.'),
    sc('¿Qué contiene la información hereditaria?', ['El ADN', 'La clorofila', 'La insulina'], 'El **ADN**.'),
    sc('Padres Aa × Aa. ¿Qué combinación puede tener un hijo con el carácter recesivo?', ['aa', 'AA', 'Aa'], 'Debe heredar **a** de cada uno.'),
    sc('¿Qué glándula produce la insulina?', ['El páncreas', 'La tiroides', 'La hipófisis'], 'El **páncreas**.'),
    sc('¿Qué parte del encéfalo controla la respiración?', ['El tronco encefálico', 'El cerebelo', 'La corteza visual'], 'El **tronco encefálico**.'),
    sc('¿Qué tipo de enlace hay en el CO₂?', ['Covalente', 'Iónico', 'Metálico'], 'No metales que **comparten** electrones.'),
    sc('¿Qué indica una ecuación química balanceada?', ['Que hay igual número de átomos de cada elemento a ambos lados', 'Que la reacción no ocurre', 'Que sobran átomos'], 'Se **conserva la masa**.'),
    sc('Una persona de 600 N se apoya en 0,03 m² (dos pies). ¿Qué presión ejerce?', ['20.000 Pa', '18 Pa', '600 Pa'], '600 / 0,03 = **20.000 Pa**.'),
    sc('¿Qué principio explica los frenos hidráulicos?', ['Pascal', 'Arquímedes', 'Newton'], 'El de **Pascal**.'),
    sc('¿Qué tipo de reacción es la quema de gas natural en una estufa?', ['Combustión', 'Descomposición', 'Síntesis'], 'Es una **combustión**.'),
    tf('Los gametos humanos tienen 46 cromosomas.', false, 'Los gametos tienen **23**.'),
    mc('¿Cuáles son glándulas endocrinas? (marca todas)', ['Tiroides', 'Páncreas', 'Hipófisis'], ['Corazón'], 'El corazón es del sistema **circulatorio**.'),
    match('Une cada científico con su aporte.', [['Lavoisier', 'conservación de la masa'], ['Arquímedes', 'principio del empuje'], ['Pascal', 'transmisión de la presión en líquidos']], 'Aportes clave a la **ciencia**.'),
    ord('Ordena de lo más pequeño a lo más grande.', ['Gen', 'Cromosoma', 'Núcleo', 'Célula'], 'El gen está en el cromosoma, que está en el **núcleo** de la célula.'),
  ],
}
