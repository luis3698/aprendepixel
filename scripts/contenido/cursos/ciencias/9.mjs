import { match, ord, sc, tf, mc, num, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Genética, evolución y leyes del movimiento',
  summary: 'Leyes de Mendel y cruces genéticos, evolución y selección natural, el mol y la estequiometría, movimiento y leyes de Newton, y biodiversidad para 9.º.',
  description: 'Un curso para **9.º** que resuelve **cruces genéticos** con las leyes de Mendel, explica la **evolución** por selección natural, introduce el **mol** y los cálculos químicos, estudia el **movimiento** y las **leyes de Newton**, y analiza la **biodiversidad** de Colombia y cómo conservarla.',
  c: 'CN-2',
  objectives: ['Resolver cruces monohíbridos con el cuadro de Punnett.', 'Explicar la evolución por selección natural.', 'Calcular masas molares y cantidades de sustancia.', 'Aplicar las leyes de Newton y las ecuaciones del movimiento.', 'Analizar amenazas a la biodiversidad y estrategias de conservación.'],
  glossary: [['genotipo', 'Combinación de alelos de un individuo (AA, Aa, aa).'], ['fenotipo', 'Característica que se observa (ojos oscuros).'], ['selección natural', 'Proceso por el que sobreviven y se reproducen más los individuos mejor adaptados.'], ['mol', 'Cantidad de sustancia que contiene 6,02 × 10²³ partículas.']],
  modules: [
    {
      key: 'genetica-mendeliana',
      title: 'Genética mendeliana',
      lessons: [
        {
          key: 'leyes-de-mendel',
          title: 'Las leyes de Mendel',
          md: `## El padre de la genética

**Gregor Mendel** cruzó plantas de arveja y descubrió patrones de herencia:

1. **Primera ley (uniformidad)**: al cruzar dos razas puras (AA × aa), toda la primera generación es **Aa** y muestra el carácter dominante.
2. **Segunda ley (segregación)**: al cruzar dos híbridos (Aa × Aa), los alelos se separan y reaparece el carácter recesivo en **1 de cada 4** descendientes.
3. **Tercera ley (transmisión independiente)**: caracteres distintos se heredan de forma independiente.

- **Genotipo**: los alelos (AA, Aa, aa).
- **Fenotipo**: lo que se ve.`,
          items: [
            sc('¿Con qué planta trabajó Mendel?', ['La arveja', 'El maíz', 'El café'], 'Con la **arveja**.'),
            sc('Al cruzar AA × aa, ¿cómo es toda la descendencia?', ['Aa', 'AA', 'aa'], 'Todos **Aa**: primera ley.'),
            sc('¿Qué es el fenotipo?', ['La característica que se observa', 'La combinación de alelos', 'El número de cromosomas'], 'Lo que **se ve**.'),
            tf('Según la segunda ley de Mendel, en un cruce Aa × Aa el carácter recesivo aparece en 1 de cada 4 descendientes.', true, 'Proporción **3:1**.'),
          ],
        },
        {
          key: 'cuadro-de-punnett',
          title: 'El cuadro de Punnett',
          md: `## Predecir probabilidades

Cruce **Aa × Aa** (A = flor morada dominante, a = flor blanca):

|  | A | a |
|---|---|---|
| **A** | AA | Aa |
| **a** | Aa | aa |

- Genotipos: 1 AA : 2 Aa : 1 aa.
- Fenotipos: **3 moradas : 1 blanca** (75 % y 25 %).

Cruce **Aa × aa**: 50 % Aa (moradas) y 50 % aa (blancas).`,
          items: [
            num('En un cruce Aa × Aa, ¿qué porcentaje de descendientes muestra el carácter recesivo?', 25, '1 de 4 es aa: **25 %**.', { unit: '%' }),
            num('En un cruce Aa × aa, ¿qué porcentaje de descendientes es aa?', 50, 'La mitad recibe a de ambos: **50 %**.', { unit: '%' }),
            sc('En un cruce Aa × Aa, ¿cuál es la proporción de fenotipos?', ['3 dominantes : 1 recesivo', '1 : 1', 'Todos dominantes'], 'Proporción **3:1**.'),
            sc('Dos padres de ojos oscuros tienen un hijo de ojos claros (recesivo). ¿Qué genotipo tienen los padres?', ['Ambos Aa', 'Ambos AA', 'AA y aa'], 'Ambos deben portar **a**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se llama un individuo con dos alelos iguales (AA o aa)?', ['Homocigoto', 'Heterocigoto', 'Híbrido'], '**Homocigoto**.'),
        sc('¿Cómo se llama un individuo Aa?', ['Heterocigoto', 'Homocigoto', 'Recesivo puro'], '**Heterocigoto**.'),
        num('En un cruce AA × aa, ¿qué porcentaje de la descendencia muestra el carácter dominante?', 100, 'Todos son Aa: **100 %**.', { unit: '%' }),
        tf('El genotipo es la combinación de alelos de un individuo.', true, 'Por ejemplo AA, Aa o aa.'),
        sc('¿Qué herramienta permite predecir los resultados de un cruce?', ['El cuadro de Punnett', 'La tabla periódica', 'El termómetro'], 'El **cuadro de Punnett**.'),
      ],
    },
    {
      key: 'evolucion',
      title: 'Evolución',
      lessons: [
        {
          key: 'seleccion-natural',
          title: 'Darwin y la selección natural',
          md: `## Las especies cambian

**Charles Darwin** (y Alfred Wallace) propusieron la **selección natural** (1859):

1. Los individuos de una especie tienen **variaciones**.
2. Muchas variaciones se **heredan**.
3. Nacen más individuos de los que pueden sobrevivir: hay **competencia**.
4. Los mejor **adaptados** sobreviven y se reproducen más.
5. Con el tiempo, las características ventajosas se vuelven **más comunes**.

Ejemplo actual: bacterias **resistentes a los antibióticos**.`,
          items: [
            sc('¿Quién propuso la teoría de la evolución por selección natural?', ['Charles Darwin', 'Gregor Mendel', 'Isaac Newton'], '**Charles Darwin** (y Wallace).'),
            sc('¿Qué individuos tienen más probabilidad de reproducirse según la selección natural?', ['Los mejor adaptados a su ambiente', 'Los más grandes siempre', 'Los que nacen primero'], 'Los mejor **adaptados**.'),
            sc('¿Por qué aparecen bacterias resistentes a los antibióticos?', ['Las resistentes sobreviven y se reproducen', 'Los antibióticos las fortalecen a propósito', 'Las bacterias deciden cambiar'], 'Es **selección natural**.'),
            tf('La variación entre individuos es necesaria para que actúe la selección natural.', true, 'Sin variación **no hay selección**.'),
          ],
        },
        {
          key: 'evidencias-de-la-evolucion',
          title: 'Evidencias de la evolución',
          md: `## ¿Cómo sabemos que ocurrió?

- **Fósiles**: muestran organismos del pasado y cambios en el tiempo.
- **Anatomía comparada**: **órganos homólogos** (mismo origen, distinta función: brazo humano, ala de murciélago, aleta de ballena).
- **Embriología**: embriones de vertebrados se parecen en etapas tempranas.
- **ADN**: entre más parecido el ADN, más cercano el parentesco.
- **Biogeografía**: especies de islas cercanas parecidas (pinzones de Galápagos).`,
          items: deParejas((e) => `¿Qué tipo de evidencia de la evolución es ${e}?`, [['comparar el ala de un murciélago con el brazo humano', 'Anatomía comparada'], ['encontrar restos de un animal extinto en una roca', 'Fósiles'], ['comparar secuencias genéticas de dos especies', 'Molecular (ADN)'], ['observar especies parecidas en islas cercanas', 'Biogeografía']], (e, t) => `Es una evidencia de **${t.toLowerCase()}**.`),
        },
      ],
      quiz: [
        sc('¿Qué son los órganos homólogos?', ['Órganos con el mismo origen pero distinta función', 'Órganos idénticos en todo', 'Órganos que no sirven'], 'Mismo **origen**, distinta función.'),
        sc('¿En qué islas estudió Darwin los pinzones?', ['Galápagos', 'San Andrés', 'Canarias'], 'En las **Galápagos**.'),
        tf('Los fósiles son una evidencia de la evolución.', true, 'Muestran **cambios** a lo largo del tiempo.'),
        sc('¿Qué indica que dos especies tengan ADN muy parecido?', ['Que están emparentadas de cerca', 'Que son la misma especie siempre', 'Nada'], 'Parentesco **cercano**.'),
        sc('¿En qué año publicó Darwin *El origen de las especies*?', ['1859', '1953', '1789'], 'En **1859**.'),
      ],
    },
    {
      key: 'quimica-cuantitativa',
      title: 'El mol y la estequiometría',
      lessons: [
        {
          key: 'masa-molar',
          title: 'El mol y la masa molar',
          md: `## Contar partículas pesando

Un **mol** contiene **6,02 × 10²³** partículas (número de Avogadro).

La **masa molar** es la masa de un mol (g/mol). Se calcula sumando las masas atómicas:

- H = 1, C = 12, O = 16, N = 14, Na = 23, Cl = 35,5
- **H₂O**: 2(1) + 16 = **18 g/mol**
- **CO₂**: 12 + 2(16) = **44 g/mol**

**Moles = masa / masa molar**: 36 g de agua son 36/18 = **2 mol**.`,
          items: [
            num('¿Cuál es la masa molar del agua (H₂O)? (H = 1, O = 16)', 18, '2(1) + 16 = **18 g/mol**.', { unit: 'g/mol' }),
            num('¿Cuál es la masa molar del CO₂? (C = 12, O = 16)', 44, '12 + 2(16) = **44 g/mol**.', { unit: 'g/mol' }),
            num('¿Cuántos moles hay en 54 g de agua? (masa molar 18 g/mol)', 3, '54 / 18 = **3 mol**.', { unit: 'mol' }),
            sc('¿Cuántas partículas hay en un mol?', ['6,02 × 10²³', '100', '1.000'], 'El **número de Avogadro**.'),
          ],
        },
        {
          key: 'estequiometria',
          title: 'Cálculos con ecuaciones',
          md: `## Proporciones en las reacciones

En **2H₂ + O₂ → 2H₂O**, los coeficientes indican **proporciones en moles**:

- 2 mol de H₂ reaccionan con 1 mol de O₂ y producen 2 mol de H₂O.
- Si reaccionan 4 mol de H₂, se necesitan **2 mol** de O₂ y se forman **4 mol** de H₂O.

**Reactivo límite**: el que se acaba primero y determina cuánto producto se forma.`,
          items: [
            num('En 2H₂ + O₂ → 2H₂O, ¿cuántos moles de O₂ reaccionan con 6 mol de H₂?', 3, 'La proporción es 2:1 → 6/2 = **3 mol**.', { unit: 'mol' }),
            num('En 2H₂ + O₂ → 2H₂O, ¿cuántos moles de agua se forman con 5 mol de O₂ (con H₂ suficiente)?', 10, 'Proporción O₂:H₂O = 1:2 → **10 mol**.', { unit: 'mol' }),
            sc('¿Qué es el reactivo límite?', ['El que se agota primero y limita el producto', 'El que sobra', 'El producto final'], 'Determina **cuánto producto** se forma.'),
            tf('Los coeficientes de una ecuación balanceada indican proporciones en moles.', true, 'Así se hacen los **cálculos estequiométricos**.'),
          ],
        },
      ],
      quiz: [
        num('¿Cuál es la masa molar del NaCl? (Na = 23, Cl = 35,5)', 58.5, '23 + 35,5 = **58,5 g/mol**.', { unit: 'g/mol', tol: 0.01 }),
        num('¿Cuántos gramos son 2 mol de CO₂? (44 g/mol)', 88, '2 × 44 = **88 g**.', { unit: 'g' }),
        sc('¿Qué número representa la cantidad de partículas en un mol?', ['El número de Avogadro', 'El número atómico', 'El número de masa'], 'El **número de Avogadro**.'),
        tf('Moles = masa / masa molar.', true, 'Es la relación **básica** de la estequiometría.'),
        num('En N₂ + 3H₂ → 2NH₃, ¿cuántos moles de H₂ reaccionan con 2 mol de N₂?', 6, 'Proporción 1:3 → **6 mol**.', { unit: 'mol' }),
      ],
    },
    {
      key: 'movimiento-y-newton',
      title: 'Movimiento y leyes de Newton',
      lessons: [
        {
          key: 'mru-y-mrua',
          title: 'Movimiento uniforme y acelerado',
          md: `## Describir el movimiento

- **MRU** (velocidad constante): **d = v · t**.
- **Aceleración**: cambio de velocidad por unidad de tiempo: **a = (v_f − v_i) / t** (m/s²).
- **MRUA** (aceleración constante): **v_f = v_i + a·t**.

Ejemplo: un carro pasa de 0 a 20 m/s en 5 s: a = 20/5 = **4 m/s²**.

**Caída libre**: los cuerpos caen con aceleración g ≈ **9,8 m/s²** (sin aire, todos caen igual).`,
          items: [
            num('Un carro pasa de 0 a 30 m/s en 6 s. ¿Cuál es su aceleración?', 5, 'a = 30 / 6 = **5 m/s²**.', { unit: 'm/s²' }),
            num('Un ciclista va a 8 m/s constantes durante 25 s. ¿Qué distancia recorre?', 200, 'd = 8 × 25 = **200 m**.', { unit: 'm' }),
            num('Un objeto parte del reposo con a = 2 m/s². ¿Qué velocidad tiene a los 7 s?', 14, 'v = 0 + 2 × 7 = **14 m/s**.', { unit: 'm/s' }),
            tf('Sin resistencia del aire, una pluma y un martillo caen con la misma aceleración.', true, 'Todos caen con **g**.'),
          ],
        },
        {
          key: 'leyes-de-newton',
          title: 'Las tres leyes de Newton',
          md: `## Fuerza y movimiento

1. **Inercia**: un cuerpo sigue en reposo o en movimiento uniforme si no actúa una fuerza neta. (Por eso usamos cinturón de seguridad.)
2. **F = m · a**: la aceleración es proporcional a la fuerza e inversamente proporcional a la masa.
3. **Acción y reacción**: a toda fuerza le corresponde otra igual y opuesta. (Un cohete expulsa gases hacia abajo y sube.)

**Peso**: P = m · g. Una persona de 60 kg pesa 60 × 9,8 = **588 N**.`,
          items: [
            num('¿Qué fuerza se necesita para que un objeto de 10 kg acelere a 3 m/s²?', 30, 'F = m · a = 10 × 3 = **30 N**.', { unit: 'N' }),
            match('Une cada situación con la ley de Newton que explica.', [['Al frenar el bus, los pasajeros se van hacia adelante', 'inercia'], ['Un cohete sube al expulsar gases hacia abajo', 'acción y reacción'], ['Empujar más fuerte un carrito lo acelera más', 'F = m·a']], 'Las **tres leyes** en la vida diaria.'),
            num('¿Cuánto pesa una persona de 50 kg? (g = 9,8 m/s²)', 490, 'P = 50 × 9,8 = **490 N**.', { unit: 'N' }),
            sc('Con la misma fuerza, ¿qué objeto acelera más?', ['El de menor masa', 'El de mayor masa', 'Ambos igual'], 'a = F/m: **menor masa**, más aceleración.'),
          ],
        },
      ],
      quiz: [
        num('Un balón de 0,5 kg recibe una fuerza de 10 N. ¿Cuál es su aceleración?', 20, 'a = 10 / 0,5 = **20 m/s²**.', { unit: 'm/s²' }),
        sc('¿Qué ley explica el uso del cinturón de seguridad?', ['Ley de inercia', 'Ley de acción y reacción', 'Ley de la gravitación'], 'La **inercia**.'),
        sc('¿Cuál es la aceleración de la gravedad en la Tierra?', ['Aproximadamente 9,8 m/s²', '1 m/s²', '100 m/s²'], 'Cerca de **9,8 m/s²**.'),
        tf('Masa y peso son lo mismo.', false, 'La masa es materia (kg); el peso es una **fuerza** (N).'),
        sc('Al remar hacia atrás, la canoa avanza. ¿Qué ley lo explica?', ['Acción y reacción', 'Inercia', 'Conservación de la masa'], 'La **tercera ley**.'),
      ],
    },
    {
      key: 'biodiversidad',
      title: 'Biodiversidad y conservación',
      lessons: [
        {
          key: 'colombia-megadiversa',
          title: 'Colombia megadiversa',
          md: `## Uno de los países más biodiversos

Colombia es el **primer país** del mundo en especies de **aves** y **orquídeas**, y está entre los primeros en anfibios, mariposas y plantas.

¿Por qué? Por su ubicación en el **trópico**, sus **tres cordilleras**, dos océanos, la Amazonía y la gran variedad de pisos térmicos.

**Especies endémicas**: solo viven en un lugar. Ejemplo: el **tití cabeciblanco** (solo en el norte de Colombia).`,
          items: [
            sc('¿En qué grupo es Colombia el primer país del mundo en número de especies?', ['Aves', 'Pingüinos', 'Osos polares'], 'Colombia es primera en **aves** y orquídeas.'),
            sc('¿Qué es una especie endémica?', ['Una especie que solo vive en un lugar', 'Una especie que vive en todo el mundo', 'Una especie extinta'], 'Solo existe en **una región**.'),
            mc('¿Qué factores explican la biodiversidad de Colombia? (marca todos)', ['Ubicación en el trópico', 'Tres cordilleras', 'Variedad de pisos térmicos'], ['Tener estaciones muy frías'], 'El trópico, las montañas y los climas **variados**.'),
            tf('El tití cabeciblanco es endémico de Colombia.', true, 'Vive solo en el **norte de Colombia**.'),
          ],
        },
        {
          key: 'amenazas-y-conservacion',
          title: 'Amenazas y conservación',
          md: `## ¿Por qué se pierden especies?

**Amenazas**: pérdida y fragmentación del hábitat (deforestación), **tráfico de fauna**, contaminación, **especies invasoras** (como el pez león en el Caribe o los hipopótamos del Magdalena Medio) y el cambio climático.

**Estrategias**: **Parques Nacionales Naturales** (Colombia tiene más de 60 áreas), corredores biológicos, restauración ecológica, educación ambiental, no comprar animales silvestres.`,
          items: [
            sc('¿Cuál es la principal amenaza para la biodiversidad en Colombia?', ['La pérdida del hábitat por deforestación', 'El exceso de parques naturales', 'La lluvia'], 'La **pérdida de hábitat**.'),
            sc('¿Qué especie invasora afecta el Magdalena Medio?', ['El hipopótamo', 'El cóndor', 'El oso de anteojos'], 'Los **hipopótamos**, descendientes de animales traídos ilegalmente.'),
            sc('¿Qué puedes hacer contra el tráfico de fauna?', ['No comprar animales silvestres y denunciar', 'Comprar loros en la carretera', 'Tener monos como mascota'], 'No comprar y **denunciar**.'),
            tf('Los parques nacionales ayudan a conservar la biodiversidad.', true, 'Protegen **ecosistemas completos**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué es una especie invasora?', ['Una especie introducida que afecta a las nativas', 'Una especie endémica', 'Una especie en peligro'], 'Llega de fuera y **desplaza** a las nativas.'),
        sc('¿Qué figura protege áreas naturales en Colombia?', ['Los Parques Nacionales Naturales', 'Los centros comerciales', 'Las autopistas'], 'Los **Parques Nacionales Naturales**.'),
        tf('Colombia es uno de los países más biodiversos del mundo.', true, 'Es un país **megadiverso**.'),
        sc('¿Qué es la fragmentación del hábitat?', ['La división de un ecosistema en parches aislados', 'El crecimiento de un bosque', 'La migración de aves'], 'Aísla poblaciones.'),
        sc('¿Qué especie invasora afecta los arrecifes del Caribe?', ['El pez león', 'El tiburón ballena', 'La tortuga carey'], 'El **pez león**.'),
      ],
    },
  ],
  final: [
    num('En un cruce Aa × Aa, ¿qué porcentaje de descendientes es heterocigoto (Aa)?', 50, '2 de 4 son Aa: **50 %**.', { unit: '%' }),
    sc('Al cruzar dos razas puras (AA × aa), ¿qué fenotipo tiene la primera generación?', ['El dominante', 'El recesivo', 'Mitad y mitad'], 'Todos Aa: **dominante**.'),
    sc('¿Qué explica la teoría de la selección natural?', ['Cómo cambian las especies a lo largo del tiempo', 'Cómo se forman los átomos', 'Por qué llueve'], 'Explica la **evolución**.'),
    sc('El ala de un ave y el brazo humano son órganos…', ['homólogos', 'idénticos', 'sin relación'], 'Mismo **origen** evolutivo.'),
    num('¿Cuál es la masa molar del CH₄? (C = 12, H = 1)', 16, '12 + 4(1) = **16 g/mol**.', { unit: 'g/mol' }),
    num('¿Cuántos moles hay en 88 g de CO₂? (44 g/mol)', 2, '88 / 44 = **2 mol**.', { unit: 'mol' }),
    num('Un tren recorre 300 m en 15 s a velocidad constante. ¿Cuál es su velocidad?', 20, 'v = 300 / 15 = **20 m/s**.', { unit: 'm/s' }),
    num('¿Qué fuerza neta acelera a 2 m/s² a una moto de 150 kg?', 300, 'F = 150 × 2 = **300 N**.', { unit: 'N' }),
    sc('Un patinador empuja una pared y se mueve hacia atrás. ¿Qué ley lo explica?', ['Acción y reacción', 'Inercia', 'Ley de Mendel'], 'La **tercera ley de Newton**.'),
    sc('¿Qué es una especie endémica?', ['Una especie exclusiva de una región', 'Una especie invasora', 'Una especie doméstica'], 'Exclusiva de **un lugar**.'),
    sc('¿Cuál es una estrategia de conservación?', ['Crear corredores biológicos', 'Talar bosques', 'Introducir especies exóticas'], 'Los **corredores** conectan hábitats.'),
    tf('El peso de un cuerpo se calcula como P = m · g.', true, 'Masa por **gravedad**.'),
    mc('¿Cuáles son evidencias de la evolución? (marca todas)', ['Fósiles', 'Comparación del ADN', 'Órganos homólogos'], ['Los horóscopos'], 'Las evidencias son **científicas**.'),
    ord('Ordena los pasos de la selección natural.', ['Hay variación entre individuos', 'Hay competencia por recursos', 'Los mejor adaptados sobreviven y se reproducen', 'La característica ventajosa se vuelve más común'], 'Así actúa la **selección natural**.'),
  ],
}
