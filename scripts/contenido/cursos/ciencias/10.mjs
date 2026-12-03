import { match, ord, sc, tf, mc, num, deParejas } from '../../dsl.mjs'

const grafica = `> Un estudiante midió la velocidad de una enzima digestiva (que funciona en el estómago) a distintos pH:
>
> | pH | Velocidad de reacción (unidades) |
> |---|---|
> | 1 | 40 |
> | 2 | 90 |
> | 4 | 50 |
> | 7 | 5 |`

export default {
  tema: 'Gases, soluciones, energía y la célula',
  summary: 'Leyes de los gases, soluciones y concentración, nomenclatura inorgánica, trabajo, energía y potencia, metabolismo y enzimas, mitosis y meiosis para 10.º.',
  description: 'Un curso para **10.º** que profundiza en **química** (gases, soluciones y compuestos inorgánicos), **física** (trabajo, energía y potencia) y **biología celular** (enzimas, metabolismo y división celular), con práctica de interpretación de datos experimentales.',
  c: 'CN-2',
  objectives: ['Aplicar las leyes de Boyle, Charles y la ecuación de los gases ideales.', 'Calcular concentraciones de soluciones.', 'Clasificar compuestos inorgánicos (óxidos, ácidos, bases y sales).', 'Calcular trabajo, energía y potencia.', 'Explicar el papel de las enzimas y diferenciar mitosis y meiosis.'],
  glossary: [['soluto', 'Sustancia que se disuelve (en menor cantidad) en una solución.'], ['pH', 'Escala de 0 a 14 que mide la acidez (menor de 7) o basicidad (mayor de 7).'], ['trabajo', 'Energía transferida cuando una fuerza mueve un cuerpo: W = F · d.'], ['enzima', 'Proteína que acelera reacciones químicas en los seres vivos.']],
  modules: [
    {
      key: 'gases',
      title: 'Los gases',
      lessons: [
        {
          key: 'leyes-de-los-gases',
          title: 'Leyes de Boyle y Charles',
          md: `## Presión, volumen y temperatura

- **Ley de Boyle** (T constante): P₁·V₁ = P₂·V₂. Si la presión **aumenta**, el volumen **disminuye**.
- **Ley de Charles** (P constante): V₁/T₁ = V₂/T₂ (T en **kelvin**). Si la temperatura **aumenta**, el volumen **aumenta**.
- **Gay-Lussac** (V constante): P₁/T₁ = P₂/T₂.

**Kelvin**: K = °C + 273.

Ejemplo (Boyle): 2 L a 1 atm se comprimen a 2 atm → V₂ = 2·1/2 = **1 L**.`,
          items: [
            num('Un gas ocupa 6 L a 1 atm. Si la presión sube a 3 atm (T constante), ¿qué volumen ocupa?', 2, 'Boyle: 6 × 1 = 3 × V₂ → V₂ = **2 L**.', { unit: 'L' }),
            num('Un gas ocupa 4 L a 200 K. Si se calienta a 400 K a presión constante, ¿qué volumen ocupa?', 8, 'Charles: 4/200 = V₂/400 → V₂ = **8 L**.', { unit: 'L' }),
            num('¿A cuántos kelvin equivalen 27 °C?', 300, '27 + 273 = **300 K**.', { unit: 'K' }),
            sc('¿Por qué una bomba inflada se encoge en el congelador?', ['Al bajar la temperatura, baja el volumen del gas', 'El gas se escapa siempre', 'La bomba se derrite'], 'Es la **ley de Charles**.'),
            tf('Según la ley de Boyle, a temperatura constante, presión y volumen son inversamente proporcionales.', true, 'Si uno sube, el otro **baja**.'),
          ],
        },
        {
          key: 'gases-ideales',
          title: 'Ecuación de los gases ideales',
          md: `## PV = nRT

- P: presión (atm) · V: volumen (L) · n: moles · T: temperatura (K)
- R = 0,082 atm·L/(mol·K)

Ejemplo: 1 mol de gas a 273 K y 1 atm ocupa V = nRT/P = 1 × 0,082 × 273 / 1 ≈ **22,4 L** (volumen molar en condiciones normales).

La **teoría cinética** explica el comportamiento: las partículas se mueven sin parar y chocan con las paredes (eso es la presión).`,
          items: [
            num('¿Qué volumen ocupa 1 mol de gas en condiciones normales (0 °C y 1 atm)? (redondea a una cifra decimal)', 22.4, 'V = 0,082 × 273 ≈ **22,4 L**.', { unit: 'L', tol: 0.1 }),
            num('¿Cuántos moles de gas hay en 44,8 L en condiciones normales?', 2, '44,8 / 22,4 = **2 mol**.', { unit: 'mol' }),
            sc('Según la teoría cinética, ¿qué produce la presión de un gas?', ['Los choques de las partículas contra las paredes', 'El color del gas', 'La masa del recipiente'], 'Los **choques** de las partículas.'),
            sc('¿En qué unidad debe estar la temperatura en PV = nRT?', ['Kelvin', 'Grados Celsius', 'Fahrenheit'], 'Siempre en **kelvin**.'),
            tf('Al calentar un gas en un recipiente cerrado, aumenta su presión.', true, 'Es la **ley de Gay-Lussac**.'),
          ],
        },
      ],
      quiz: [
        num('Un gas a 2 atm ocupa 10 L. ¿Qué volumen ocupa a 5 atm (T constante)?', 4, '2 × 10 = 5 × V₂ → **4 L**.', { unit: 'L' }),
        num('¿A cuántos °C equivalen 373 K?', 100, '373 − 273 = **100 °C**.', { unit: '°C' }),
        sc('¿Qué ley relaciona volumen y temperatura a presión constante?', ['Ley de Charles', 'Ley de Boyle', 'Ley de Ohm'], 'La **ley de Charles**.'),
        tf('El cero absoluto corresponde a 0 K (−273 °C).', true, 'Es la temperatura **más baja posible**.'),
      ],
    },
    {
      key: 'soluciones',
      title: 'Soluciones',
      lessons: [
        {
          key: 'concentracion',
          title: 'Concentración de soluciones',
          md: `## Soluto + solvente = solución

- **Soluto**: lo que se disuelve (sal).
- **Solvente**: lo que disuelve, generalmente en mayor cantidad (agua: "solvente universal").

**Formas de expresar la concentración**:
- **% m/m** = (masa de soluto / masa de solución) × 100
- **% m/v** = (g de soluto / mL de solución) × 100
- **Molaridad (M)** = moles de soluto / litros de solución

Ejemplo: 20 g de sal en 200 g de solución → 10 % m/m.
0,5 mol de NaOH en 2 L → **0,25 M**.`,
          items: [
            num('Se disuelven 15 g de azúcar en agua hasta tener 300 g de solución. ¿Cuál es el % m/m?', 5, '(15 / 300) × 100 = **5 %**.', { unit: '%' }),
            num('¿Cuál es la molaridad de una solución con 2 mol de soluto en 4 L?', 0.5, 'M = 2 / 4 = **0,5 M**.', { unit: 'M', tol: 0.001 }),
            num('¿Cuántos moles de soluto hay en 3 L de una solución 2 M?', 6, 'n = M × V = 2 × 3 = **6 mol**.', { unit: 'mol' }),
            sc('En una solución de sal en agua, ¿cuál es el solvente?', ['El agua', 'La sal', 'Ninguno'], 'El **agua**.'),
            tf('Si se agrega más solvente a una solución, su concentración disminuye.', true, 'Se **diluye**.'),
          ],
        },
        {
          key: 'acidos-y-bases',
          title: 'Ácidos, bases y pH',
          md: `## La escala de pH

| pH | Tipo | Ejemplos |
|---|---|---|
| 0 – 6 | **ácido** | jugo de limón (2), vinagre (3), jugo gástrico (1–2) |
| 7 | **neutro** | agua pura |
| 8 – 14 | **básico** (alcalino) | bicarbonato (9), jabón (10), soda cáustica (13–14) |

- **Neutralización**: ácido + base → sal + agua (HCl + NaOH → NaCl + H₂O).
- Los **indicadores** (como el repollo morado o el papel tornasol) cambian de color según el pH.
- La **lluvia ácida** (pH < 5,6) daña bosques y edificios.`,
          items: [
            sc('¿Qué pH tiene el agua pura?', ['7', '1', '14'], 'Es **neutra**: pH 7.'),
            sc('El jugo de limón tiene pH 2. ¿Qué tipo de sustancia es?', ['Ácida', 'Básica', 'Neutra'], 'pH menor que 7: **ácida**.'),
            sc('¿Qué se produce en una neutralización?', ['Sal y agua', 'Solo gas', 'Un metal'], 'Ácido + base → **sal + agua**.'),
            match('Une cada sustancia con su tipo.', [['Vinagre', 'ácido'], ['Jabón', 'básico'], ['Agua pura', 'neutro']], 'Según su **pH**.'),
            tf('Un antiácido es una base que neutraliza el exceso de ácido del estómago.', true, 'Es una **neutralización**.'),
          ],
        },
      ],
      quiz: [
        num('¿Cuántos gramos de sal hay en 500 g de una solución al 4 % m/m?', 20, '500 × 0,04 = **20 g**.', { unit: 'g' }),
        sc('Una sustancia tiene pH 12. ¿Qué es?', ['Básica', 'Ácida', 'Neutra'], 'pH mayor que 7: **básica**.'),
        sc('¿Qué expresa la molaridad?', ['Moles de soluto por litro de solución', 'Gramos de solvente', 'Temperatura de la solución'], '**mol/L**.'),
        tf('El agua se llama "solvente universal" porque disuelve muchas sustancias.', true, 'Por su **polaridad**.'),
      ],
    },
    {
      key: 'compuestos-inorganicos',
      title: 'Compuestos inorgánicos',
      lessons: [
        {
          key: 'funciones-quimicas',
          title: 'Funciones químicas inorgánicas',
          md: `## Familias de compuestos

| Función | Se forma con | Ejemplo |
|---|---|---|
| **Óxido básico** | metal + oxígeno | CaO (óxido de calcio, cal viva) |
| **Óxido ácido** | no metal + oxígeno | CO₂ (dióxido de carbono) |
| **Hidróxido** (base) | óxido básico + agua | NaOH (hidróxido de sodio) |
| **Ácido** (oxácido) | óxido ácido + agua | H₂SO₄ (ácido sulfúrico) |
| **Sal** | ácido + hidróxido | NaCl (cloruro de sodio) |

Los hidróxidos tienen el grupo **OH**; los ácidos empiezan con **H**.`,
          items: deParejas((f) => `¿A qué función química pertenece **${f}**?`, [['NaOH', 'Hidróxido'], ['CO₂', 'Óxido ácido'], ['H₂SO₄', 'Ácido'], ['CaO', 'Óxido básico'], ['NaCl', 'Sal']], (f, t) => `${f} es un **${t.toLowerCase()}**.`),
        },
        {
          key: 'nomenclatura',
          title: 'Nomenclatura básica',
          md: `## Nombrar compuestos

- **Óxidos**: "óxido de" + metal. Fe₂O₃ → **óxido de hierro (III)**.
- **Hidróxidos**: "hidróxido de" + metal. KOH → **hidróxido de potasio**.
- **Sales binarias**: no metal terminado en **-uro** + "de" + metal. KCl → **cloruro de potasio**.
- **Ácidos hidrácidos**: "ácido" + no metal + **-hídrico**. HCl → **ácido clorhídrico**.

Algunos nombres comunes: H₂O (agua), NH₃ (amoníaco), CH₄ (metano).`,
          items: [
            sc('¿Cómo se llama el KCl?', ['Cloruro de potasio', 'Óxido de potasio', 'Ácido clorhídrico'], 'Sal binaria: **cloruro de potasio**.'),
            sc('¿Cómo se llama el HCl disuelto en agua?', ['Ácido clorhídrico', 'Cloruro de hidrógeno sólido', 'Hidróxido de cloro'], '**Ácido clorhídrico**.'),
            sc('¿Qué fórmula corresponde al hidróxido de potasio?', ['KOH', 'K₂O', 'KCl'], '**KOH**.'),
            sc('¿Cuál es la fórmula del amoníaco?', ['NH₃', 'CH₄', 'H₂O'], '**NH₃**.'),
            tf('El ácido clorhídrico está presente en el jugo gástrico.', true, 'Ayuda a la **digestión**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué se forma al combinar un metal con oxígeno?', ['Un óxido básico', 'Un ácido', 'Una sal'], 'Un **óxido básico**.'),
        sc('¿Qué grupo caracteriza a los hidróxidos?', ['OH', 'H al inicio', 'O₂'], 'El grupo **OH**.'),
        sc('¿Qué se forma cuando reaccionan un ácido y un hidróxido?', ['Sal y agua', 'Óxido y gas', 'Metal puro'], 'Es la **neutralización**.'),
        tf('El CO₂ es un óxido ácido.', true, 'No metal (C) + oxígeno.'),
      ],
    },
    {
      key: 'trabajo-energia-potencia',
      title: 'Trabajo, energía y potencia',
      lessons: [
        {
          key: 'trabajo-y-energia',
          title: 'Trabajo y energía',
          md: `## W = F · d

El **trabajo** (en julios, J) es la energía transferida cuando una fuerza desplaza un cuerpo en su dirección.

- Empujar una caja con 50 N a lo largo de 4 m: W = 50 × 4 = **200 J**.
- Si la fuerza es perpendicular al movimiento (cargar una maleta caminando horizontalmente), el trabajo de esa fuerza es **0**.

**Energías**:
- Cinética: Ec = ½·m·v²
- Potencial gravitatoria: Ep = m·g·h

**Conservación**: sin rozamiento, la energía mecánica se conserva.`,
          items: [
            num('Se empuja una caja con 80 N a lo largo de 5 m. ¿Cuánto trabajo se realiza?', 400, 'W = 80 × 5 = **400 J**.', { unit: 'J' }),
            num('¿Cuál es la energía cinética de un balón de 2 kg que va a 3 m/s?', 9, 'Ec = ½ × 2 × 9 = **9 J**.', { unit: 'J' }),
            num('¿Cuál es la energía potencial de una piedra de 5 kg a 10 m de altura? (g = 10 m/s²)', 500, 'Ep = 5 × 10 × 10 = **500 J**.', { unit: 'J' }),
            sc('Una persona carga una maleta caminando en línea recta horizontal. ¿Cuánto trabajo hace la fuerza vertical con que la sostiene?', ['Cero', 'Mucho', 'Depende del color'], 'La fuerza es **perpendicular** al desplazamiento.'),
            tf('Sin rozamiento, la suma de la energía cinética y potencial se conserva.', true, 'Es la **conservación de la energía mecánica**.'),
          ],
        },
        {
          key: 'potencia',
          title: 'Potencia y eficiencia',
          md: `## ¿Qué tan rápido se hace el trabajo?

**Potencia = trabajo / tiempo** (en vatios, W).

- Subir una carga haciendo 600 J en 3 s → P = **200 W**.
- 1 kilovatio-hora (kWh) es la energía que consume un aparato de 1.000 W durante 1 hora; así se cobra la luz.

**Eficiencia** = (energía útil / energía consumida) × 100. Un bombillo LED es más eficiente que uno incandescente: convierte más energía en luz y menos en calor.`,
          items: [
            num('Un motor realiza 1.200 J de trabajo en 4 s. ¿Cuál es su potencia?', 300, 'P = 1.200 / 4 = **300 W**.', { unit: 'W' }),
            num('Un horno de 2.000 W funciona 3 horas. ¿Cuántos kWh consume?', 6, '2 kW × 3 h = **6 kWh**.', { unit: 'kWh' }),
            num('Una máquina recibe 500 J y entrega 400 J útiles. ¿Cuál es su eficiencia?', 80, '(400/500) × 100 = **80 %**.', { unit: '%' }),
            sc('¿Por qué un bombillo LED es más eficiente que uno incandescente?', ['Convierte más energía en luz y menos en calor', 'Porque es más grande', 'Porque usa más energía'], 'Desperdicia **menos calor**.'),
            tf('La potencia se mide en vatios.', true, '1 W = 1 J/s.'),
          ],
        },
      ],
      quiz: [
        num('Una grúa sube 1.000 N a 20 m de altura. ¿Qué trabajo realiza?', 20000, 'W = 1.000 × 20 = **20.000 J**.', { unit: 'J' }),
        sc('¿En qué unidad se cobra el consumo de energía eléctrica en las casas?', ['Kilovatio-hora (kWh)', 'Newton', 'Pascal'], 'En **kWh**.'),
        num('¿Cuál es la potencia de un aparato que consume 3.600 J en 60 s?', 60, '3.600 / 60 = **60 W**.', { unit: 'W' }),
        tf('Ninguna máquina real tiene eficiencia del 100 %.', true, 'Siempre hay **pérdidas** (calor, rozamiento).'),
      ],
    },
    {
      key: 'biologia-celular',
      title: 'Enzimas y división celular',
      lessons: [
        {
          key: 'enzimas-y-metabolismo',
          title: 'Enzimas y metabolismo',
          md: `## Las aceleradoras de la vida

El **metabolismo** es el conjunto de reacciones químicas de un ser vivo:
- **Anabolismo**: construye moléculas (fotosíntesis, síntesis de proteínas). Consume energía.
- **Catabolismo**: degrada moléculas (respiración celular, digestión). Libera energía.

Las **enzimas** son proteínas que **aceleran** reacciones sin gastarse. Cada una funciona mejor a cierta **temperatura** y **pH** (óptimos). Con mucho calor se **desnaturalizan** y dejan de funcionar.

${grafica}`,
          items: [
            sc(`${grafica}\n\n¿A qué pH funciona mejor la enzima?`, ['2', '7', '4'], 'Mayor velocidad: **pH 2**.'),
            sc(`${grafica}\n\n¿Qué se concluye de los datos?`, ['La enzima funciona mejor en medio ácido, como el del estómago', 'La enzima funciona mejor en medio neutro', 'El pH no influye'], 'Su óptimo es **ácido**.'),
            sc('¿Qué es el catabolismo?', ['Reacciones que degradan moléculas y liberan energía', 'Reacciones que construyen moléculas', 'La división celular'], 'Degrada y **libera energía**.'),
            sc('¿Qué les pasa a muchas enzimas con temperaturas muy altas?', ['Se desnaturalizan y pierden su función', 'Funcionan mejor siempre', 'Se multiplican'], 'Se **desnaturalizan**.'),
            tf('Las enzimas se consumen en las reacciones que aceleran.', false, 'Las enzimas **no se gastan**: pueden usarse muchas veces.'),
          ],
        },
        {
          key: 'mitosis-y-meiosis',
          title: 'Mitosis y meiosis',
          md: `## Dos formas de dividirse

| Mitosis | Meiosis |
|---|---|
| Forma **2 células** iguales | Forma **4 células** distintas |
| Conserva el número de cromosomas (46 → 46) | Lo reduce a la mitad (46 → 23) |
| Crecimiento y reparación de tejidos | Formación de **gametos** |
| Células del cuerpo (somáticas) | Ovarios y testículos |

Fases de la mitosis: **profase, metafase, anafase, telofase**.

El **cáncer** se relaciona con una división celular descontrolada.`,
          items: [
            sc('¿Qué tipo de división forma los gametos?', ['Meiosis', 'Mitosis', 'Fisión'], 'La **meiosis**.'),
            sc('¿Cuántas células hijas produce la mitosis?', ['2', '4', '8'], '**2** células idénticas.'),
            ord('Ordena las fases de la mitosis.', ['Profase', 'Metafase', 'Anafase', 'Telofase'], 'Ese es el orden de la **mitosis**.'),
            sc('¿Para qué sirve la mitosis en el cuerpo humano?', ['Crecimiento y reparación de tejidos', 'Formar óvulos y espermatozoides', 'Producir hormonas'], 'Para **crecer y reparar**.'),
            tf('La meiosis reduce a la mitad el número de cromosomas.', true, 'De 46 a **23**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué tipo de molécula son las enzimas?', ['Proteínas', 'Lípidos', 'Minerales'], 'Son **proteínas**.'),
        sc('¿Qué tipo de división tiene una célula de la piel al cicatrizar una herida?', ['Mitosis', 'Meiosis', 'Ninguna'], 'La **mitosis** repara tejidos.'),
        tf('La fotosíntesis es un proceso anabólico.', true, '**Construye** glucosa.'),
        sc('¿Con qué se relaciona el cáncer?', ['Con una división celular descontrolada', 'Con la fotosíntesis', 'Con la meiosis normal'], 'Una **división descontrolada**.'),
      ],
    },
  ],
  final: [
    num('Un gas ocupa 12 L a 1 atm. ¿Qué volumen ocupa a 4 atm si la temperatura no cambia?', 3, '12 × 1 = 4 × V₂ → **3 L**.', { unit: 'L' }),
    num('¿Cuál es la molaridad de 0,6 mol de soluto en 300 mL de solución?', 2, '0,6 / 0,3 = **2 M**.', { unit: 'M' }),
    sc('El vinagre tiene pH 3. ¿Qué tipo de sustancia es?', ['Ácida', 'Básica', 'Neutra'], 'pH menor que 7: **ácida**.'),
    sc('¿Qué función química es el Ca(OH)₂?', ['Hidróxido', 'Ácido', 'Óxido ácido'], 'Tiene el grupo **OH**.'),
    sc('¿Cómo se llama el NaCl?', ['Cloruro de sodio', 'Óxido de sodio', 'Hidróxido de sodio'], '**Cloruro de sodio**.'),
    num('Se aplica una fuerza de 25 N a lo largo de 8 m. ¿Qué trabajo se realiza?', 200, '25 × 8 = **200 J**.', { unit: 'J' }),
    num('¿Cuál es la energía cinética de un carro de 1.000 kg que va a 10 m/s?', 50000, 'Ec = ½ × 1.000 × 100 = **50.000 J**.', { unit: 'J' }),
    num('Una nevera de 200 W funciona 10 horas. ¿Cuántos kWh consume?', 2, '0,2 kW × 10 h = **2 kWh**.', { unit: 'kWh' }),
    sc('¿Qué tipo de división celular produce cuatro células con la mitad de cromosomas?', ['Meiosis', 'Mitosis', 'Bipartición'], 'La **meiosis**.'),
    sc(`${grafica}\n\n¿Por qué la enzima casi no funciona a pH 7?`, ['Está lejos de su pH óptimo', 'Porque el agua la destruye siempre', 'Porque no hay sustrato'], 'Su óptimo es **ácido** (pH 2).'),
    sc('¿Qué ley de los gases explica que una olla a presión cocine más rápido?', ['A mayor presión, mayor temperatura de ebullición (Gay-Lussac)', 'La ley de Ohm', 'La ley de Mendel'], 'Más presión → **más temperatura**.'),
    sc('¿Qué se forma en la reacción HCl + NaOH?', ['NaCl + H₂O', 'Cl₂ + Na', 'HNa + ClOH'], 'Sal y agua: **neutralización**.'),
    tf('Un aumento de temperatura a presión constante aumenta el volumen de un gas.', true, 'Es la **ley de Charles**.'),
    mc('¿Cuáles son sustancias básicas? (marca todas)', ['Jabón', 'Bicarbonato', 'Soda cáustica'], ['Jugo de limón'], 'El limón es **ácido**.'),
    match('Une cada magnitud con su unidad.', [['Trabajo', 'julio'], ['Potencia', 'vatio'], ['Presión', 'pascal']], 'Unidades del **Sistema Internacional**.'),
  ],
}
