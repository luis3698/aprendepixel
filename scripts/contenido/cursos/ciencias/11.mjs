import { match, ord, sc, tf, mc, num, deParejas } from '../../dsl.mjs'

const indagacion = `> Para saber si un fertilizante aumenta la producción de tomate, un agricultor dividió su cultivo en dos lotes iguales en suelo, riego y variedad. Al lote A le aplicó el fertilizante y al lote B no. Tras tres meses cosechó:
>
> | Lote | Kilogramos de tomate |
> |---|---|
> | A (con fertilizante) | 420 |
> | B (sin fertilizante) | 300 |`

const circuito = `> Una batería de 12 V alimenta dos resistencias de 4 Ω y 2 Ω conectadas **en serie**.`

export default {
  tema: 'Ciencias Naturales para Saber 11',
  summary: 'Química orgánica, ondas, electricidad, genética molecular y biotecnología, ecología y ciencia, tecnología y sociedad, con práctica de indagación como en Saber 11.',
  description: 'Un curso para **11.º** que integra biología, química y física con las tres competencias de la prueba de **Ciencias Naturales** de Saber 11: **uso comprensivo del conocimiento científico**, **explicación de fenómenos** e **indagación** (la de mayor peso, 40 %). Incluye el componente **Ciencia, Tecnología y Sociedad**.',
  c: 'CN-3',
  objectives: ['Reconocer grupos funcionales de la química orgánica.', 'Explicar fenómenos ondulatorios: sonido y luz.', 'Aplicar la ley de Ohm en circuitos.', 'Explicar la síntesis de proteínas y aplicaciones de la biotecnología.', 'Diseñar y analizar experimentos y evaluar el impacto social de la ciencia.'],
  glossary: [['hidrocarburo', 'Compuesto formado solo por carbono e hidrógeno.'], ['frecuencia', 'Número de oscilaciones de una onda por segundo (hercios, Hz).'], ['resistencia eléctrica', 'Oposición de un material al paso de la corriente; se mide en ohmios (Ω).'], ['transgénico', 'Organismo al que se le ha introducido un gen de otra especie.']],
  modules: [
    {
      key: 'quimica-organica',
      title: 'Química orgánica',
      lessons: [
        {
          key: 'el-carbono',
          title: 'El carbono y los hidrocarburos',
          md: `## La química de la vida

La **química orgánica** estudia los compuestos del **carbono**. El carbono forma **4 enlaces** y cadenas largas, por eso hay millones de compuestos.

**Hidrocarburos** (solo C e H):
- **Alcanos**: enlaces simples (–ano): metano CH₄, propano C₃H₈ (gas de cilindro).
- **Alquenos**: un doble enlace (–eno): eteno (etileno), que madura las frutas.
- **Alquinos**: un triple enlace (–ino): etino (acetileno), usado para soldar.

Fuentes: el **petróleo** y el **gas natural**. Al quemarse producen CO₂ y agua.`,
          items: [
            sc('¿Cuántos enlaces forma normalmente un átomo de carbono?', ['4', '2', '1'], 'El carbono es **tetravalente**.'),
            sc('¿Qué terminación tienen los alcanos?', ['-ano', '-eno', '-ino'], 'Metano, etano, propano: **-ano**.'),
            sc('¿Qué hidrocarburo se usa en los cilindros de gas de cocina?', ['Propano', 'Etino', 'Benceno'], 'El **propano** (y butano).'),
            match('Une cada tipo de hidrocarburo con su enlace característico.', [['Alcano', 'enlaces simples'], ['Alqueno', 'un doble enlace'], ['Alquino', 'un triple enlace']], 'Así se clasifican los **hidrocarburos**.'),
            tf('El petróleo es una fuente de hidrocarburos.', true, 'Es una mezcla de **hidrocarburos**.'),
          ],
        },
        {
          key: 'grupos-funcionales',
          title: 'Grupos funcionales y biomoléculas',
          md: `## Familias orgánicas

| Grupo funcional | Ejemplo | Uso |
|---|---|---|
| **Alcohol** (–OH) | etanol | bebidas, desinfectante, biocombustible |
| **Ácido carboxílico** (–COOH) | ácido acético | vinagre |
| **Éster** | acetato de etilo | aromas, quitaesmalte |
| **Amina** (–NH₂) | aminoácidos | proteínas |

**Biomoléculas**: carbohidratos (energía), lípidos (reserva y membranas), **proteínas** (estructura y enzimas) y ácidos nucleicos (ADN, ARN).

El **etanol** de caña se mezcla con la gasolina en Colombia.`,
          items: deParejas((x) => `¿Qué grupo funcional tiene ${x}?`, [['el etanol', 'Alcohol (–OH)'], ['el ácido acético del vinagre', 'Ácido carboxílico (–COOH)'], ['un aminoácido (en su grupo amino)', 'Amina (–NH₂)']], (x, g) => `${x[0].toUpperCase() + x.slice(1)}: **${g}**.`).concat([
            sc('¿Qué biomolécula forma las enzimas?', ['Proteínas', 'Lípidos', 'Carbohidratos'], 'Las enzimas son **proteínas**.'),
            tf('Los carbohidratos son la principal fuente de energía inmediata de los seres vivos.', true, 'Como la **glucosa**.'),
          ]),
        },
      ],
      quiz: [
        sc('¿Qué estudia la química orgánica?', ['Los compuestos del carbono', 'Solo los metales', 'Los gases nobles'], 'Los compuestos del **carbono**.'),
        sc('¿Qué compuesto orgánico se obtiene de la caña y se mezcla con la gasolina?', ['Etanol', 'Metano', 'Acetileno'], 'El **etanol**.'),
        sc('¿Qué hidrocarburo es el principal componente del gas natural?', ['Metano', 'Propino', 'Benceno'], 'El **metano**.'),
        tf('El ADN es un ácido nucleico.', true, 'Junto con el **ARN**.'),
        sc('¿Qué gas se produce al quemar hidrocarburos?', ['Dióxido de carbono', 'Oxígeno', 'Helio'], '**CO₂** (y agua).'),
      ],
    },
    {
      key: 'ondas',
      title: 'Ondas: sonido y luz',
      lessons: [
        {
          key: 'caracteristicas-de-las-ondas',
          title: 'Características de las ondas',
          md: `## Energía que viaja

Una **onda** transporta energía sin transportar materia.

- **Mecánicas**: necesitan un medio (sonido, olas). No viajan en el vacío.
- **Electromagnéticas**: no necesitan medio (luz, radio, rayos X).

Magnitudes:
- **Longitud de onda (λ)**: distancia entre dos crestas.
- **Frecuencia (f)**: oscilaciones por segundo (Hz).
- **Velocidad**: **v = λ · f**.

Ejemplo: una onda con λ = 2 m y f = 170 Hz viaja a 340 m/s (como el sonido en el aire).`,
          items: [
            num('Una onda tiene longitud de 3 m y frecuencia de 50 Hz. ¿Cuál es su velocidad?', 150, 'v = 3 × 50 = **150 m/s**.', { unit: 'm/s' }),
            num('El sonido viaja a 340 m/s. Si su frecuencia es 680 Hz, ¿cuál es su longitud de onda?', 0.5, 'λ = 340 / 680 = **0,5 m**.', { unit: 'm', tol: 0.001 }),
            sc('¿Qué tipo de onda puede viajar en el vacío?', ['Electromagnética, como la luz', 'Mecánica, como el sonido', 'Ninguna'], 'La **luz** viaja en el vacío.'),
            sc('¿Por qué en el espacio no se escucha el sonido?', ['Porque el sonido necesita un medio material', 'Porque hace frío', 'Porque no hay luz'], 'El sonido es una onda **mecánica**.'),
            tf('Las ondas transportan energía, no materia.', true, 'Así se definen.'),
          ],
        },
        {
          key: 'fenomenos-ondulatorios',
          title: 'Fenómenos ondulatorios',
          md: `## Lo que hacen las ondas

- **Reflexión**: la onda rebota (eco, espejo).
- **Refracción**: la onda cambia de dirección al pasar de un medio a otro (el lápiz que parece quebrado en un vaso con agua; el arcoíris).
- **Difracción**: la onda rodea obstáculos (oímos a alguien detrás de una pared).
- **Efecto Doppler**: el tono de una sirena se oye más agudo al acercarse y más grave al alejarse.

**Tono**: depende de la frecuencia (agudo = alta frecuencia). **Intensidad** (volumen): depende de la amplitud (dB).`,
          items: deParejas((x) => `¿Qué fenómeno ondulatorio explica que ${x}?`, [['se escuche el eco en una montaña', 'Reflexión'], ['un lápiz parezca quebrado dentro de un vaso con agua', 'Refracción'], ['se oiga a alguien que habla detrás de una pared', 'Difracción'], ['la sirena de una ambulancia suene más aguda al acercarse', 'Efecto Doppler']], (x, f) => `Lo explica la **${f.toLowerCase()}**.`).concat([
            sc('¿De qué depende que un sonido sea agudo o grave?', ['De su frecuencia', 'De su amplitud', 'De su color'], 'El **tono** depende de la frecuencia.'),
          ]),
        },
      ],
      quiz: [
        sc('¿Qué fenómeno forma el arcoíris?', ['La refracción y dispersión de la luz en las gotas de agua', 'La difracción del sonido', 'La reflexión del viento'], 'La luz se **refracta** y se separa en colores.'),
        num('Una onda de radio tiene f = 100.000.000 Hz y viaja a 300.000.000 m/s. ¿Cuál es su longitud de onda?', 3, 'λ = 3 × 10⁸ / 10⁸ = **3 m**.', { unit: 'm' }),
        sc('¿En qué unidad se mide la frecuencia?', ['Hercios (Hz)', 'Julios', 'Ohmios'], 'En **hercios**.'),
        tf('El volumen de un sonido depende de su amplitud.', true, 'Se mide en **decibeles**.'),
        sc('¿Qué tipo de onda es el sonido?', ['Mecánica', 'Electromagnética', 'Gravitacional'], 'Necesita un **medio**.'),
      ],
    },
    {
      key: 'electricidad',
      title: 'Electricidad',
      lessons: [
        {
          key: 'ley-de-ohm',
          title: 'La ley de Ohm',
          md: `## V = I · R

- **Voltaje (V)**: "empuje" de la corriente, en voltios.
- **Corriente (I)**: cantidad de carga por segundo, en amperios (A).
- **Resistencia (R)**: oposición al paso de la corriente, en ohmios (Ω).

**Ley de Ohm**: V = I · R → I = V / R.

Ejemplo: una resistencia de 6 Ω conectada a 12 V deja pasar I = 12/6 = **2 A**.

**Potencia eléctrica**: P = V · I.`,
          items: [
            num('Una resistencia de 10 Ω se conecta a 120 V. ¿Qué corriente circula?', 12, 'I = 120 / 10 = **12 A**.', { unit: 'A' }),
            num('Por un bombillo pasan 0,5 A cuando se conecta a 120 V. ¿Cuál es su resistencia?', 240, 'R = 120 / 0,5 = **240 Ω**.', { unit: 'Ω' }),
            num('¿Qué potencia consume un aparato de 120 V por el que circulan 5 A?', 600, 'P = 120 × 5 = **600 W**.', { unit: 'W' }),
            sc('Si aumenta la resistencia y el voltaje no cambia, ¿qué pasa con la corriente?', ['Disminuye', 'Aumenta', 'No cambia'], 'I = V/R: **disminuye**.'),
            tf('La corriente eléctrica se mide en amperios.', true, 'Con un **amperímetro**.'),
          ],
        },
        {
          key: 'circuitos-serie-paralelo',
          title: 'Circuitos en serie y en paralelo',
          md: `## Dos formas de conectar

**Serie** (un solo camino):
- R_total = R₁ + R₂ + …
- La corriente es la **misma** en todos los elementos.
- Si un bombillo se daña, **todos se apagan**.

**Paralelo** (varios caminos):
- 1/R_total = 1/R₁ + 1/R₂ + …
- El voltaje es el **mismo** en cada rama.
- Si un bombillo se daña, **los demás siguen encendidos** (así son las instalaciones de las casas).

${circuito}`,
          items: [
            num(`${circuito}\n\n¿Cuál es la resistencia total?`, 6, 'En serie se suman: 4 + 2 = **6 Ω**.', { unit: 'Ω' }),
            num(`${circuito}\n\n¿Qué corriente circula por el circuito?`, 2, 'I = 12 / 6 = **2 A**.', { unit: 'A' }),
            num('Dos resistencias de 6 Ω están en paralelo. ¿Cuál es la resistencia total?', 3, '1/R = 1/6 + 1/6 = 2/6 → R = **3 Ω**.', { unit: 'Ω' }),
            sc('¿Cómo están conectados los aparatos de una casa?', ['En paralelo', 'En serie', 'No están conectados'], 'Así cada uno funciona **independiente**.'),
            tf('En un circuito en serie, si un bombillo se funde, los demás se apagan.', true, 'Se **interrumpe** el único camino.'),
          ],
        },
      ],
      quiz: [
        num('Una corriente de 3 A pasa por una resistencia de 40 Ω. ¿Qué voltaje hay?', 120, 'V = 3 × 40 = **120 V**.', { unit: 'V' }),
        num('Tres resistencias de 2 Ω, 3 Ω y 5 Ω están en serie. ¿Cuál es la resistencia total?', 10, '2 + 3 + 5 = **10 Ω**.', { unit: 'Ω' }),
        sc('En un circuito en paralelo, ¿qué magnitud es igual en todas las ramas?', ['El voltaje', 'La corriente', 'La resistencia'], 'El **voltaje**.'),
        tf('En paralelo, la resistencia total es menor que la menor de las resistencias.', true, 'Hay **más caminos** para la corriente.'),
        sc('¿Qué ley relaciona voltaje, corriente y resistencia?', ['La ley de Ohm', 'La ley de Boyle', 'La ley de Mendel'], 'La **ley de Ohm**.'),
      ],
    },
    {
      key: 'genetica-molecular',
      title: 'Genética molecular y biotecnología',
      lessons: [
        {
          key: 'sintesis-de-proteinas',
          title: 'Del ADN a la proteína',
          md: `## El dogma central

**ADN → ARN → proteína**

1. **Transcripción** (en el núcleo): un gen del ADN se copia en **ARN mensajero**.
2. **Traducción** (en los **ribosomas**): el ARNm se lee en grupos de tres bases (**codones**) y se ensamblan **aminoácidos** para formar una proteína.

Bases del ADN: **A, T, C, G** (A con T, C con G). En el ARN, la **T** se reemplaza por **U** (uracilo).

Una **mutación** es un cambio en el ADN; puede ser neutra, dañina o, a veces, beneficiosa.`,
          items: [
            ord('Ordena el flujo de la información genética.', ['ADN', 'ARN mensajero', 'Proteína'], 'Es el **dogma central** de la biología.'),
            sc('¿Dónde ocurre la traducción?', ['En los ribosomas', 'En el núcleo', 'En la mitocondria'], 'En los **ribosomas**.'),
            sc('En el ADN, ¿con qué base se empareja la adenina (A)?', ['Timina (T)', 'Guanina (G)', 'Uracilo (U)'], 'A con **T**.'),
            sc('¿Qué base tiene el ARN en lugar de la timina?', ['Uracilo (U)', 'Citosina (C)', 'Adenina (A)'], 'El **uracilo**.'),
            tf('Una mutación es un cambio en la secuencia del ADN.', true, 'Puede tener efectos **variados**.'),
          ],
        },
        {
          key: 'biotecnologia',
          title: 'Biotecnología y bioética',
          md: `## Usar la vida para resolver problemas

- **Biotecnología tradicional**: fermentación (pan, yogur, chicha).
- **Ingeniería genética**: insertar genes en otros organismos. Bacterias que producen **insulina** humana; cultivos **transgénicos** resistentes a plagas.
- **CRISPR**: herramienta para editar genes con precisión.
- **Pruebas de ADN**: identificación de personas (incluida la búsqueda de desaparecidos).

**Bioética**: ¿qué riesgos tienen los transgénicos para la biodiversidad? ¿es ético editar embriones humanos? La ciencia también implica **decisiones sociales**.`,
          items: [
            sc('¿Qué produce hoy una bacteria modificada genéticamente para tratar la diabetes?', ['Insulina humana', 'Penicilina natural', 'Glucosa'], 'Produce **insulina humana**.'),
            sc('¿Qué es un organismo transgénico?', ['Un organismo con un gen de otra especie', 'Un organismo clonado', 'Un organismo extinto'], 'Tiene un **gen de otra especie**.'),
            sc('¿Qué proceso biotecnológico tradicional produce el yogur?', ['La fermentación', 'La fotosíntesis', 'La meiosis'], 'La **fermentación**.'),
            mc('¿Cuáles son aplicaciones de la biotecnología? (marca todas)', ['Producir insulina', 'Pruebas de identificación por ADN', 'Cultivos resistentes a plagas'], ['Fabricar ladrillos de arcilla'], 'Las demás usan **seres vivos o su ADN**.'),
            tf('La bioética analiza las implicaciones morales de los avances en biología.', true, 'Une **ciencia y sociedad**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se llama el proceso de copiar ADN en ARN?', ['Transcripción', 'Traducción', 'Replicación'], 'La **transcripción**.'),
        sc('¿Qué es un codón?', ['Un grupo de tres bases del ARNm', 'Una proteína', 'Un tipo de célula'], 'Tres bases que codifican un **aminoácido**.'),
        sc('¿Qué herramienta permite editar genes con precisión?', ['CRISPR', 'El microscopio óptico', 'La centrífuga'], '**CRISPR**.'),
        tf('Las pruebas de ADN ayudan en la identificación de personas desaparecidas.', true, 'Es un uso **humanitario** de la genética.'),
        sc('¿Qué moléculas forman las proteínas?', ['Aminoácidos', 'Nucleótidos', 'Ácidos grasos'], 'Los **aminoácidos**.'),
      ],
    },
    {
      key: 'indagacion-y-cts',
      title: 'Indagación y Ciencia, Tecnología y Sociedad',
      lessons: [
        {
          key: 'disenos-experimentales',
          title: 'Analizar un experimento',
          md: `## La competencia con más peso (40 %)

La **indagación** evalúa la capacidad de:
- Plantear **preguntas** e **hipótesis**.
- Identificar **variables** (independiente, dependiente, controladas).
- Diseñar experimentos con **grupo control**.
- Analizar **datos** y sacar **conclusiones** válidas.
- Reconocer **limitaciones** (pocas repeticiones, variables no controladas).

${indagacion}`,
          items: [
            sc(`${indagacion}\n\n¿Cuál es la variable independiente?`, ['El uso del fertilizante', 'Los kilogramos de tomate', 'La variedad de tomate'], 'Es lo que el agricultor **cambia a propósito**.'),
            sc(`${indagacion}\n\n¿Qué función cumple el lote B?`, ['Es el grupo control', 'Es la variable dependiente', 'No tiene función'], 'Sirve de **referencia**.'),
            num(`${indagacion}\n\n¿En qué porcentaje aumentó la producción con el fertilizante respecto al lote B?`, 40, '(420 − 300)/300 × 100 = **40 %**.', { unit: '%' }),
            sc(`${indagacion}\n\n¿Qué limitación tiene el experimento?`, ['Solo se hizo una vez, con un lote por condición', 'Usó dos lotes', 'Midió en kilogramos'], 'Faltan **repeticiones** para confiar en el resultado.'),
            tf(`${indagacion}\n\nMantener igual el suelo, el riego y la variedad hace que el experimento sea más confiable.`, true, 'Son las **variables controladas**.'),
          ],
        },
        {
          key: 'ciencia-tecnologia-sociedad',
          title: 'Ciencia, tecnología y sociedad',
          md: `## La ciencia en el mundo real

El componente **CTS** de Saber 11 evalúa cómo la ciencia y la tecnología afectan a la sociedad y al ambiente:

- **Fracking**: más gas y petróleo, pero riesgos para acuíferos y sismicidad.
- **Plásticos**: útiles y baratos, pero contaminan océanos (microplásticos).
- **Vacunas**: previenen enfermedades; la vacunación masiva protege a toda la comunidad (inmunidad de rebaño).
- **Energías renovables**: menos emisiones, pero impactos en paisajes y comunidades.

Una buena respuesta **reconoce beneficios y riesgos** y se apoya en **evidencia**.`,
          items: [
            sc('¿Qué riesgo ambiental se discute sobre el fracking?', ['La contaminación de acuíferos', 'El aumento de la biodiversidad', 'La reducción de emisiones a cero'], 'Riesgos para el **agua subterránea**.'),
            sc('¿Qué es la inmunidad de rebaño?', ['La protección de una comunidad cuando gran parte está vacunada', 'Un tipo de alergia', 'La resistencia de las vacas'], 'Protege incluso a quienes **no pueden vacunarse**.'),
            sc('¿Qué son los microplásticos?', ['Fragmentos diminutos de plástico que contaminan agua y seres vivos', 'Plásticos biodegradables', 'Juguetes pequeños'], 'Son **fragmentos diminutos** de plástico.'),
            sc('¿Cuál es la mejor forma de evaluar una tecnología?', ['Analizar beneficios y riesgos con evidencia', 'Aceptarla siempre', 'Rechazarla siempre'], 'Con **evidencia** y equilibrio.'),
            tf('Las decisiones sobre tecnología también tienen dimensiones éticas y sociales.', true, 'Es el enfoque **CTS**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué competencia tiene más peso en la prueba de Ciencias Naturales?', ['Indagación', 'Uso del conocimiento', 'Explicación de fenómenos'], 'La **indagación** (40 %).'),
        sc('¿Qué es una hipótesis?', ['Una posible explicación que se puede poner a prueba', 'Un resultado definitivo', 'Una opinión sin base'], 'Es una explicación **comprobable**.'),
        sc('¿Por qué conviene repetir un experimento varias veces?', ['Para que los resultados sean más confiables', 'Para gastar más materiales', 'No conviene'], 'Las **repeticiones** dan confiabilidad.'),
        tf('Una conclusión válida debe apoyarse en los datos obtenidos.', true, 'Es la base de la **indagación**.'),
        sc('¿Qué componente de Saber 11 evalúa el impacto social de la ciencia?', ['Ciencia, Tecnología y Sociedad (CTS)', 'Lectura literal', 'Gramática'], 'El componente **CTS**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué terminación tienen los alquenos?', ['-eno', '-ano', '-ino'], 'Un doble enlace: **-eno**.'),
    sc('¿Qué grupo funcional tienen los alcoholes?', ['–OH', '–COOH', '–NH₂'], 'El grupo **hidroxilo (–OH)**.'),
    num('Una onda viaja a 20 m/s con frecuencia de 4 Hz. ¿Cuál es su longitud de onda?', 5, 'λ = 20 / 4 = **5 m**.', { unit: 'm' }),
    sc('¿Qué fenómeno explica el eco?', ['La reflexión del sonido', 'La refracción de la luz', 'La difracción del calor'], 'La **reflexión**.'),
    num('Un calentador de 24 Ω se conecta a 120 V. ¿Qué corriente circula?', 5, 'I = 120 / 24 = **5 A**.', { unit: 'A' }),
    num('Dos resistencias de 4 Ω y 12 Ω están en paralelo. ¿Cuál es la resistencia total?', 3, '1/R = 1/4 + 1/12 = 4/12 → R = **3 Ω**.', { unit: 'Ω' }),
    sc('¿Qué molécula lleva la información del núcleo a los ribosomas?', ['El ARN mensajero', 'La glucosa', 'La insulina'], 'El **ARNm**.'),
    sc('Si una cadena de ADN es ATCG, ¿cuál es su complementaria?', ['TAGC', 'ATCG', 'UAGC'], 'A–T y C–G: **TAGC**.'),
    sc('¿Qué ventaja tienen los cultivos transgénicos resistentes a plagas?', ['Reducen el uso de algunos plaguicidas', 'No tienen ningún riesgo', 'Aumentan siempre la biodiversidad'], 'Pueden reducir **plaguicidas**, aunque tienen riesgos a evaluar.'),
    sc(`${indagacion}\n\n¿Qué conclusión es válida?`, ['En estas condiciones, el fertilizante se asoció con mayor producción', 'El fertilizante funciona igual en cualquier cultivo del mundo', 'El riego no importa'], 'Solo se puede concluir **para estas condiciones**.'),
    sc('Un estudio dice que un medicamento funciona, pero solo se probó en 5 personas sin grupo control. ¿Qué problema tiene?', ['La muestra es muy pequeña y no hay comparación', 'Ninguno', 'Que usó personas'], 'Faltan **muestra suficiente** y **control**.'),
    sc('¿Qué tipo de onda es la luz?', ['Electromagnética', 'Mecánica', 'Sonora'], 'Es **electromagnética**.'),
    num('¿Qué potencia consume un televisor de 120 V que usa 0,5 A?', 60, 'P = 120 × 0,5 = **60 W**.', { unit: 'W' }),
    tf('Las vacunas ayudan a proteger a toda la comunidad, no solo a quien se vacuna.', true, 'Por la **inmunidad de rebaño**.'),
    mc('¿Cuáles son biomoléculas? (marca todas)', ['Proteínas', 'Lípidos', 'Carbohidratos', 'Ácidos nucleicos'], ['Cuarzo'], 'El cuarzo es un **mineral**.'),
    ord('Ordena los pasos del método científico.', ['Observar y preguntar', 'Plantear una hipótesis', 'Experimentar', 'Analizar datos y concluir'], 'Así se **indaga**.'),
  ],
}
