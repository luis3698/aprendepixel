/** Ciencias Naturales (58 preguntas por formulario). Competencias: CN-1 30 %, CN-2 30 %, CN-3 (indagación) 40 % (Guía Saber 11). */
import { num, sc, tf } from '../dsl.mjs'
import { bloque, conClaves, reusar } from './_comun.mjs'

const C1 = { c: 'CN-1' }
const C2 = { c: 'CN-2' }
const C3 = { c: 'CN-3' }

/* ───────────── Formulario A ───────────── */

const germinacion = `> Unos estudiantes pusieron a germinar 20 semillas de fríjol en cada uno de cuatro recipientes iguales, con la misma cantidad de agua y algodón, a distintas temperaturas. A los 7 días contaron las semillas germinadas:
>
> | Temperatura (°C) | 5 | 15 | 25 | 35 |
> |---|---|---|---|---|
> | Semillas germinadas | 1 | 12 | 19 | 8 |`

const pendulo = `> Para estudiar el periodo de un péndulo (el tiempo de una oscilación completa), un grupo cambió la longitud de la cuerda manteniendo la misma masa y el mismo ángulo inicial:
>
> | Longitud (m) | 0,25 | 0,50 | 1,00 | 2,00 |
> |---|---|---|---|---|
> | Periodo (s) | 1,0 | 1,4 | 2,0 | 2,8 |`

const reaccion = `> Al mezclar bicarbonato de sodio con vinagre se produce dióxido de carbono (burbujas). Un estudiante midió el tiempo que tardó en terminar la reacción usando vinagre a distintas temperaturas y siempre las mismas cantidades:
>
> | Temperatura del vinagre (°C) | 10 | 20 | 30 | 40 |
> |---|---|---|---|---|
> | Tiempo de reacción (s) | 80 | 50 | 30 | 18 |`

const plasticos = `> Los microplásticos son fragmentos de plástico de menos de 5 mm. Se han encontrado en el agua de ríos, en peces y hasta en la sal de mesa. Se forman cuando los plásticos se degradan por el sol y el agua, y también provienen de fibras sintéticas que se desprenden al lavar la ropa. Aún se investiga cuál es su efecto en la salud humana.`

const A = [
  ...reusar('saber11-ciencias-1', ['c1-mitocondria', 'c2-newton', 'c3-agua-mar', 'c4-control', 'c5-grupos', 'c6-serie', 'c7-solubilidad', 'c8-resistencia']),
  ...conClaves('cna-germ', bloque(germinacion, [
    sc('¿Cuál es la variable independiente del experimento?', ['La temperatura', 'El número de semillas germinadas', 'La cantidad de agua', 'El tipo de recipiente'], 'Es lo que los estudiantes **cambian a propósito**.', C3),
    sc('¿Por qué usaron la misma cantidad de agua y algodón en todos los recipientes?', ['Para que solo la temperatura influyera en el resultado', 'Porque no tenían más agua', 'Para que germinaran todas', 'Por estética'], 'Son **variables controladas**.', C3),
    sc('¿Qué conclusión se apoya en los datos?', ['La germinación aumenta hasta cierta temperatura y luego disminuye', 'A mayor temperatura, siempre germinan más semillas', 'La temperatura no influye', 'Las semillas solo germinan a 5 °C'], 'Máximo a 25 °C y luego baja a 35 °C.', C3),
    sc('¿Qué porcentaje de semillas germinó a 15 °C?', ['60 %', '12 %', '75 %', '40 %'], '12/20 = **60 %**.', C3),
    sc('¿Qué experimento adicional permitiría saber con más precisión la temperatura óptima?', ['Probar temperaturas entre 20 y 30 °C, con varias repeticiones', 'Cambiar de semilla en cada recipiente', 'Usar menos agua a 25 °C', 'Repetir solo a 5 °C'], 'Afinar el **rango** con repeticiones.', C3),
  ])),
  ...conClaves('cna-pend', bloque(pendulo, [
    sc('Según los datos, ¿qué pasa con el periodo cuando aumenta la longitud?', ['Aumenta', 'Disminuye', 'No cambia', 'Se vuelve cero'], 'De 1,0 s a 2,8 s.', C3),
    sc('Cuando la longitud se multiplica por 4 (de 0,25 m a 1,00 m), el periodo:', ['se duplica', 'se cuadruplica', 'no cambia', 'se reduce a la mitad'], 'De 1,0 a 2,0 s: **se duplica** (T ∝ √L).', C2),
    sc('¿Por qué mantuvieron la misma masa y el mismo ángulo?', ['Para aislar el efecto de la longitud', 'Porque la masa no existe', 'Para que el péndulo no se moviera', 'Para que el periodo fuera 1 s'], 'Así solo cambia una **variable**.', C3),
    sc('¿Qué periodo se esperaría, aproximadamente, para una longitud de 4 m?', ['4,0 s', '2,8 s', '8,0 s', '5,6 s'], 'Si L se multiplica por 4 (de 1 a 4 m), T se duplica: 2 × 2,0 = **4,0 s**.', C3),
    sc('¿Qué fuerza hace que el péndulo regrese hacia el centro?', ['La gravedad', 'La fuerza magnética', 'La fuerza eléctrica', 'El rozamiento únicamente'], 'La **gravedad** lo hace oscilar.', C1),
  ])),
  ...conClaves('cna-reac', bloque(reaccion, [
    sc('¿Qué relación muestran los datos?', ['A mayor temperatura, la reacción es más rápida', 'A mayor temperatura, la reacción es más lenta', 'La temperatura no influye', 'La reacción no ocurre a 40 °C'], 'El tiempo baja de 80 s a 18 s.', C3),
    sc('¿Cómo se explica este resultado a nivel de partículas?', ['Con más temperatura, las partículas se mueven más rápido y chocan más', 'El calor destruye el bicarbonato', 'El frío acelera las partículas', 'Las partículas dejan de moverse'], 'Es la **teoría de colisiones**.', C2),
    sc('¿Qué gas se produce en la reacción?', ['Dióxido de carbono', 'Oxígeno', 'Hidrógeno', 'Nitrógeno'], 'Las burbujas son **CO₂**.', C1),
    sc('¿Qué tipo de cambio ocurre al mezclar bicarbonato y vinagre?', ['Químico, porque se forman sustancias nuevas', 'Físico, porque solo cambia de estado', 'Ninguno', 'Nuclear'], 'Se forma gas y otras sustancias: **cambio químico**.', C1),
    sc('Si el estudiante quisiera estudiar el efecto de la cantidad de bicarbonato, ¿qué debería mantener constante?', ['La temperatura y la cantidad de vinagre', 'Solo la cantidad de bicarbonato', 'Nada', 'El tiempo de reacción'], 'Debe cambiar **solo** el bicarbonato.', C3),
  ])),
  ...conClaves('cna-cts', bloque(plasticos, [
    sc('Según el texto, ¿de dónde provienen los microplásticos?', ['De la degradación de plásticos y de fibras sintéticas de la ropa', 'Solo de los volcanes', 'De las plantas', 'Del oxígeno del aire'], 'Lo dice el texto.', C1),
    sc('¿Qué medida reduciría la llegada de microplásticos a los ríos?', ['Reducir el uso de plásticos de un solo uso', 'Lavar más la ropa sintética', 'Quemar plásticos al aire libre', 'Aumentar el consumo de plástico'], 'Menos plástico, **menos fragmentos**.', C2),
    sc('¿Qué afirmación es coherente con el texto?', ['Aún no se conoce con certeza el efecto de los microplásticos en la salud humana', 'Está demostrado que los microplásticos no hacen daño', 'Los microplásticos miden más de 5 cm', 'Solo están en el mar'], 'El texto dice que **aún se investiga**.', C3),
    sc('¿Cómo llegarían los microplásticos a los seres humanos según el texto?', ['A través de alimentos como el pescado y la sal', 'Solo por el aire', 'Por la luz del sol', 'No pueden llegar'], 'Se encontraron en **peces y sal**.', C2),
  ])),
  ...conClaves('cna-sueltas', [
    sc('¿Qué organelo realiza la fotosíntesis?', ['El cloroplasto', 'La mitocondria', 'El ribosoma', 'El núcleo'], 'El **cloroplasto**.', C1),
    sc('En un cruce Aa × aa, ¿qué proporción de descendientes muestra el carácter recesivo?', ['1/2', '1/4', '3/4', '0'], 'Aa × aa → 50 % aa.', C2),
    sc('¿Por qué los peces mueren cuando el agua de un río se calienta mucho?', ['Disminuye el oxígeno disuelto en el agua', 'El agua se vuelve salada', 'Aumenta la luz', 'Los peces no toleran el sol'], 'El agua caliente **retiene menos oxígeno**.', C2),
    num('Un carro parte del reposo y alcanza 20 m/s en 4 s. ¿Cuál es su aceleración?', 5, 'a = 20/4 = **5 m/s²**.', { ...C1, unit: 'm/s²' }),
    sc('¿Por qué un clavo de hierro se oxida más rápido en un lugar húmedo?', ['El agua facilita la reacción del hierro con el oxígeno', 'El agua es un metal', 'La humedad enfría el clavo', 'El hierro absorbe la luz'], 'La humedad **favorece la oxidación**.', C2),
    sc('¿Qué tipo de enlace hay en la sal de cocina (NaCl)?', ['Iónico', 'Covalente', 'Metálico', 'De hidrógeno'], 'Metal + no metal: **iónico**.', C1),
    sc('¿Qué pasa con la energía en una cadena alimentaria?', ['Disminuye en cada nivel, porque gran parte se pierde como calor', 'Aumenta en cada nivel', 'Se mantiene igual', 'Desaparece en los productores'], 'Solo pasa cerca del **10 %**.', C2),
    num('Una resistencia de 20 Ω se conecta a 120 V. ¿Qué corriente circula?', 6, 'I = 120/20 = **6 A**.', { ...C1, unit: 'A' }),
    sc('¿Por qué en Bogotá el agua hierve a menos de 100 °C?', ['Porque la presión atmosférica es menor por la altura', 'Porque el agua es diferente', 'Porque hace frío', 'Porque hay más oxígeno'], 'Menor presión → **menor punto de ebullición**.', C2),
    sc('¿Qué tipo de reproducción genera mayor variabilidad genética?', ['Sexual', 'Asexual por gemación', 'Bipartición', 'Fragmentación'], 'La **sexual** combina genes de dos progenitores.', C1),
    sc('Un estudiante afirma que las plantas solo respiran de noche. ¿Qué es correcto?', ['Las plantas respiran todo el tiempo; de día también hacen fotosíntesis', 'Las plantas no respiran', 'Solo respiran de día', 'Respiran solo cuando llueve'], 'La respiración celular es **continua**.', C2),
    sc('¿Qué propiedad permite separar una mezcla de agua y aceite por decantación?', ['La diferencia de densidad', 'El color', 'El olor', 'La temperatura de fusión'], 'El aceite, **menos denso**, flota.', C1),
    sc('Para saber si un nuevo jabón elimina más bacterias que uno común, ¿cuál diseño es mejor?', ['Comparar ambos jabones en las mismas condiciones y repetir varias veces', 'Probar solo el nuevo jabón una vez', 'Preguntar a la gente cuál prefiere', 'Usar distintas cantidades de agua en cada prueba'], 'Comparación controlada con **repeticiones**.', C3),
    sc('¿Qué sucede con el volumen de un globo inflado si se lleva a la cima de una montaña?', ['Aumenta, porque la presión exterior es menor', 'Disminuye', 'No cambia', 'Explota siempre'], 'Menor presión externa → **se expande**.', C2),
    sc('¿Qué molécula lleva la información genética de padres a hijos?', ['El ADN', 'La glucosa', 'La hemoglobina', 'El almidón'], 'El **ADN**.', C1),
    sc('Un estudiante coloca una planta en la oscuridad y otra al sol, pero riega solo la que está al sol. ¿Qué error tiene el diseño?', ['Cambió dos variables a la vez (luz y agua)', 'Usó dos plantas', 'No midió la temperatura de la Luna', 'Ninguno'], 'No se puede saber qué causó el efecto.', C3),
    num('¿Cuál es la masa molar del agua (H = 1, O = 16)?', 18, '2(1) + 16 = **18 g/mol**.', { ...C1, unit: 'g/mol' }),
    sc('¿Por qué los astronautas en órbita parecen flotar?', ['Están en caída libre continua alrededor de la Tierra', 'No hay gravedad en el espacio', 'Pesan más que en la Tierra', 'Usan imanes'], 'Caen junto con la nave: **caída libre**.', C2),
    sc('¿Qué tipo de onda es el sonido?', ['Mecánica, necesita un medio', 'Electromagnética', 'Gravitacional', 'Nuclear'], 'El sonido es una **onda mecánica**.', C1),
    sc('En un experimento, se observa que las plantas regadas con agua salada crecen menos. ¿Qué hipótesis explica mejor el resultado?', ['El exceso de sal dificulta que la planta absorba agua', 'La sal hace la fotosíntesis', 'Las plantas prefieren la sal', 'El agua salada tiene más oxígeno'], 'La sal afecta la **absorción de agua** (ósmosis).', C3),
    sc('¿Qué sucede en la meiosis?', ['Se forman células con la mitad de cromosomas', 'Se forman dos células idénticas', 'Se duplica el número de cromosomas', 'Se produce fotosíntesis'], 'Forma **gametos**.', C1),
    sc('Un grupo quiere saber si la música influye en el crecimiento de las plantas. ¿Qué necesita?', ['Un grupo de plantas con música y otro sin música, en igualdad de condiciones', 'Solo plantas con música', 'Plantas de distintas especies', 'Música a distintos volúmenes sin control'], 'Necesita un **grupo control**.', C3),
    sc('¿Qué fenómeno causa el arcoíris?', ['La refracción y dispersión de la luz en gotas de agua', 'La reflexión del sonido', 'La evaporación del agua', 'El viento'], 'La luz se **separa** en colores.', C2),
    sc('Un estudiante concluye: "Como los días con más ventas de helado tienen más ahogamientos, el helado causa ahogamientos". ¿Qué error comete?', ['Confunde correlación con causalidad', 'Usa demasiados datos', 'Mide mal las ventas', 'Ninguno'], 'Ambos aumentan por el **calor**.', C3),
    sc('¿Qué ley explica que un cohete suba al expulsar gases hacia abajo?', ['La tercera ley de Newton (acción y reacción)', 'La ley de Ohm', 'La ley de Boyle', 'La primera ley de Mendel'], '**Acción y reacción**.', C2),
    sc('¿Por qué es importante la capa de ozono?', ['Filtra la radiación ultravioleta del Sol', 'Produce oxígeno para respirar', 'Genera la lluvia', 'Calienta el planeta'], 'Protege de la **radiación UV**.', C1),
    sc('Un científico mide la frecuencia cardíaca de 10 personas antes y después de hacer ejercicio. ¿Cuál es la variable dependiente?', ['La frecuencia cardíaca', 'El ejercicio', 'El número de personas', 'La edad del científico'], 'Es lo que **se mide**.', C3),
    sc('¿Qué sustancia tiene pH mayor que 7?', ['El jabón', 'El jugo de limón', 'El vinagre', 'El jugo gástrico'], 'El jabón es **básico**.', C1),
    tf('La deforestación puede alterar el ciclo del agua de una región.', true, 'Los árboles liberan **vapor de agua** (evapotranspiración).', C2),
    sc('Se quiere comprobar si el abono A produce más maíz que el B. ¿Qué es lo más importante del diseño?', ['Sembrar en suelos, riego y semillas iguales y repetir en varias parcelas', 'Usar distinto maíz para cada abono', 'Regar más el abono A', 'Medir solo una planta'], 'Control de variables y **repeticiones**.', C3),
    sc('¿Qué transformación de energía ocurre en un panel solar?', ['Luminosa en eléctrica', 'Eléctrica en química', 'Química en luminosa', 'Sonora en eléctrica'], 'La luz se convierte en **electricidad**.', C1),
  ]),
]

/* ───────────── Formulario B ───────────── */

const bacterias = `> En un laboratorio se cultivaron bacterias en cuatro cajas de Petri. A tres se les agregó un antibiótico en distintas concentraciones y a una no. Después de 24 horas se contaron las colonias:
>
> | Caja | Antibiótico (mg/L) | Colonias |
> |---|---|---|
> | 1 | 0 | 150 |
> | 2 | 5 | 90 |
> | 3 | 10 | 40 |
> | 4 | 20 | 12 |`

const paracaidas = `> Unos estudiantes dejaron caer desde 5 m de altura un muñeco atado a paracaídas de distinto tamaño (misma forma y material) y midieron el tiempo de caída:
>
> | Área del paracaídas (cm²) | 100 | 400 | 900 | 1.600 |
> |---|---|---|---|---|
> | Tiempo de caída (s) | 1,2 | 1,8 | 2,6 | 3,3 |`

const disolucion = `> Se disolvieron 10 g de azúcar en 100 mL de agua a distintas temperaturas, agitando siempre igual, y se midió el tiempo hasta que no quedaron cristales:
>
> | Temperatura (°C) | 10 | 30 | 50 | 70 |
> |---|---|---|---|---|
> | Tiempo de disolución (s) | 120 | 70 | 40 | 25 |`

const vacunas = `> Las vacunas entrenan al sistema inmunitario para reconocer un microorganismo sin causar la enfermedad. Cuando una gran parte de la población está vacunada, el microorganismo circula menos y protege también a quienes no pueden vacunarse, como los bebés recién nacidos o las personas con ciertas enfermedades. Este efecto se conoce como inmunidad colectiva o de rebaño.`

const B = [
  ...reusar('simulacro-saber11-1', ['c1-condensacion', 'c2-resorte', 'c3-globulos', 'c4-cadena', 'c5-compuesto']),
  ...reusar('simulacro-saber11-2', ['cn1-genetica', 'cn2-flotar', 'cn3-elodea', 'cn4-ph', 'cn5-energia']),
  ...conClaves('cnb-bact', bloque(bacterias, [
    sc('¿Qué función cumple la caja 1?', ['Es el grupo control', 'Es la que tiene más antibiótico', 'Es la variable dependiente', 'No tiene función'], 'Sirve de **referencia** sin antibiótico.', C3),
    sc('¿Qué relación muestran los datos?', ['A mayor concentración de antibiótico, menos colonias', 'A mayor concentración, más colonias', 'El antibiótico no tiene efecto', 'Las colonias aumentan con el tiempo'], 'De 150 a 12 colonias.', C3),
    sc('¿En qué porcentaje se redujeron las colonias con 10 mg/L respecto al control?', ['Cerca del 73 %', 'Cerca del 27 %', '40 %', '100 %'], '(150 − 40)/150 ≈ **73 %**.', C3),
    sc('Si algunas de las 12 colonias de la caja 4 se cultivan de nuevo con antibiótico, ¿qué podría ocurrir?', ['Que sobrevivan más, porque pueden ser resistentes', 'Que desaparezcan siempre', 'Que se conviertan en hongos', 'Que se vuelvan plantas'], 'Las sobrevivientes pueden ser **resistentes** (selección natural).', C2),
    sc('¿Por qué no se deben usar antibióticos sin fórmula médica?', ['Su mal uso favorece la aparición de bacterias resistentes', 'Porque curan los virus', 'Porque no tienen ningún efecto', 'Porque son muy baratos'], 'El mal uso **selecciona** bacterias resistentes.', C2),
  ])),
  ...conClaves('cnb-para', bloque(paracaidas, [
    sc('¿Cuál es la variable independiente?', ['El área del paracaídas', 'El tiempo de caída', 'La altura', 'El material'], 'Es lo que se **cambia**.', C3),
    sc('¿Qué fuerza aumenta cuando el paracaídas es más grande?', ['La resistencia del aire', 'La gravedad', 'La fuerza magnética', 'La masa del muñeco'], 'Mayor área → **más resistencia del aire**.', C2),
    sc('¿Qué conclusión se apoya en los datos?', ['A mayor área del paracaídas, mayor tiempo de caída', 'El área no influye', 'A mayor área, menor tiempo', 'El muñeco cae más rápido con paracaídas grande'], 'De 1,2 s a 3,3 s.', C3),
    sc('¿Por qué es importante usar paracaídas de la misma forma y material?', ['Para que solo el área afecte el resultado', 'Para que se vean iguales', 'Porque no había otros', 'No es importante'], 'Controlar **variables**.', C3),
    sc('¿Qué fuerza hace caer al muñeco?', ['La gravedad', 'La resistencia del aire', 'El rozamiento con el suelo', 'La fuerza eléctrica'], 'La **gravedad**.', C1),
  ])),
  ...conClaves('cnb-disol', bloque(disolucion, [
    sc('¿Qué relación hay entre la temperatura y el tiempo de disolución?', ['A mayor temperatura, menor tiempo', 'A mayor temperatura, mayor tiempo', 'No hay relación', 'Solo influye la agitación'], 'De 120 s a 25 s.', C3),
    sc('¿Qué variable se mantuvo constante?', ['La agitación y las cantidades', 'La temperatura', 'El tiempo de disolución', 'Ninguna'], 'Agitación y cantidades **iguales**.', C3),
    sc('En esta mezcla, ¿cuál es el soluto?', ['El azúcar', 'El agua', 'El vaso', 'El calor'], 'Lo que se disuelve: **azúcar**.', C1),
    num('¿Cuál es la concentración del azúcar en g/mL en cada vaso?', 0.1, '10 g / 100 mL = **0,1 g/mL**.', { ...C1, unit: 'g/mL', tol: 0.001 }),
    sc('¿Qué otra variable podría acelerar la disolución?', ['Usar azúcar en polvo en lugar de cristales grandes', 'Usar agua más fría', 'No agitar', 'Agregar más azúcar'], 'Más **superficie de contacto**.', C2),
  ])),
  ...conClaves('cnb-cts', bloque(vacunas, [
    sc('¿Cómo funcionan las vacunas según el texto?', ['Entrenan al sistema inmunitario sin causar la enfermedad', 'Matan a todas las bacterias del cuerpo', 'Producen la enfermedad para curarla', 'Reemplazan los glóbulos rojos'], 'Lo dice el texto.', C1),
    sc('¿Por qué la vacunación protege a quienes no pueden vacunarse?', ['Porque el microorganismo circula menos en la población', 'Porque las vacunas se contagian', 'Porque los bebés no se enferman nunca', 'No los protege'], 'Es la **inmunidad de rebaño**.', C2),
    sc('Si disminuye mucho la vacunación en una ciudad, ¿qué es más probable?', ['Que reaparezcan brotes de enfermedades prevenibles', 'Que desaparezcan las enfermedades', 'Que aumente la inmunidad colectiva', 'Nada'], 'Se rompe la **inmunidad colectiva**.', C3),
    sc('¿Qué grupo menciona el texto como especialmente beneficiado por la inmunidad colectiva?', ['Los recién nacidos y las personas con ciertas enfermedades', 'Los deportistas', 'Los médicos', 'Los adultos sanos solamente'], 'No pueden vacunarse y **dependen** de los demás.', C1),
  ])),
  ...conClaves('cnb-sueltas', [
    sc('¿Qué organelo produce la energía de la célula?', ['La mitocondria', 'El cloroplasto', 'La pared celular', 'La vacuola'], 'La **mitocondria**.', C1),
    num('Se empuja una caja con 50 N a lo largo de 6 m. ¿Qué trabajo se realiza?', 300, 'W = 50 × 6 = **300 J**.', { ...C1, unit: 'J' }),
    sc('¿Por qué se forman gotas por fuera de un vaso con hielo?', ['El vapor de agua del aire se condensa al enfriarse', 'El vaso suda agua', 'El hielo atraviesa el vidrio', 'Llueve dentro del vaso'], 'Es **condensación**.', C2),
    sc('En un ecosistema desaparecen las abejas. ¿Qué consecuencia es más probable?', ['Disminuye la producción de frutos de muchas plantas', 'Aumentan los frutos', 'No pasa nada', 'Aumentan las abejas'], 'Sin polinizadores, **menos frutos**.', C2),
    sc('¿Qué tipo de célula no tiene núcleo definido?', ['Procariota', 'Eucariota animal', 'Eucariota vegetal', 'Neurona'], 'Las **procariotas** (bacterias).', C1),
    num('Un gas ocupa 8 L a 1 atm. Si la presión sube a 2 atm a temperatura constante, ¿qué volumen ocupa?', 4, 'Boyle: 8 × 1 = 2 × V → **4 L**.', { ...C2, unit: 'L' }),
    sc('Un estudiante quiere saber si la luz de colores afecta la fotosíntesis. ¿Qué variable debe medir?', ['La cantidad de oxígeno producido o el crecimiento', 'El color de la maceta', 'El nombre de la planta', 'La hora del día solamente'], 'Mide el **efecto** de la luz.', C3),
    sc('¿Por qué un barco de acero flota?', ['Desaloja un volumen de agua cuyo peso es igual a su propio peso', 'El acero es menos denso que el agua', 'El agua es magnética', 'Los barcos no pesan'], 'Es el **principio de Arquímedes**.', C2),
    sc('¿Qué proceso realizan las levaduras al hacer pan?', ['Fermentación', 'Fotosíntesis', 'Meiosis', 'Condensación'], 'La **fermentación** libera CO₂.', C1),
    sc('Un estudiante observa que el pan se enmohece más rápido fuera de la nevera. ¿Qué hipótesis es más adecuada?', ['La temperatura alta favorece el crecimiento de hongos', 'La nevera produce moho', 'El pan se enmohece por la luz de la nevera', 'El moho no es un ser vivo'], 'Los hongos crecen mejor con **calor y humedad**.', C3),
    sc('¿Qué tipo de energía tiene un objeto en lo alto de una montaña?', ['Potencial gravitatoria', 'Cinética únicamente', 'Sonora', 'Química únicamente'], 'Por su **altura**.', C1),
    sc('¿Qué sucede con la presión de un gas en un recipiente cerrado si se calienta?', ['Aumenta', 'Disminuye', 'No cambia', 'Se vuelve cero'], 'Ley de **Gay-Lussac**.', C2),
    sc('¿Qué determina el sexo biológico en los seres humanos?', ['Los cromosomas sexuales X y Y', 'La alimentación de la madre', 'La temperatura del ambiente', 'La edad del padre'], 'XX o **XY**.', C1),
    sc('Para comparar la dureza de dos tipos de agua, un grupo usa la misma cantidad de jabón y mide la espuma. ¿Qué debe mantener igual además del jabón?', ['La cantidad de agua y la forma de agitar', 'El color del recipiente', 'La hora del día', 'Nada más'], 'Controlar **variables**.', C3),
    sc('¿Qué fenómeno ondulatorio explica el eco?', ['La reflexión', 'La refracción', 'La difracción', 'La polarización'], 'El sonido **rebota**.', C2),
    num('¿Cuál es la densidad de un objeto de 120 g que ocupa 40 cm³?', 3, 'd = 120/40 = **3 g/cm³**.', { ...C1, unit: 'g/cm³' }),
    sc('¿Qué proceso del ciclo del carbono retira CO₂ de la atmósfera?', ['La fotosíntesis', 'La combustión', 'La respiración', 'La descomposición'], 'Las plantas **fijan** CO₂.', C2),
    sc('Un estudio dice que un suplemento mejora la memoria, pero se probó en 5 personas sin grupo de comparación. ¿Qué problema tiene?', ['Muestra muy pequeña y sin control', 'Usó personas', 'Midió la memoria', 'Ninguno'], 'No permite **concluir**.', C3),
    sc('¿Por qué el hielo flota en el agua líquida?', ['Es menos denso que el agua líquida', 'Es más denso', 'Tiene aire por dentro siempre', 'No flota'], 'El agua sólida es **menos densa**.', C2),
    sc('¿Qué tipo de reacción es la combustión del gas natural?', ['Exotérmica, libera calor', 'Endotérmica, absorbe calor', 'Nuclear', 'Ninguna'], 'Libera **calor**.', C1),
    sc('Se mide el crecimiento de un mismo cultivo con 0, 10 y 20 g de fertilizante, cada uno en 5 parcelas. ¿Por qué usar 5 parcelas por tratamiento?', ['Para reducir el efecto del azar y obtener resultados confiables', 'Para gastar más fertilizante', 'Porque es obligatorio', 'Para cambiar varias variables'], 'Las **repeticiones** dan confiabilidad.', C3),
    sc('¿Qué pasa con la corriente en un circuito si aumenta la resistencia y el voltaje no cambia?', ['Disminuye', 'Aumenta', 'No cambia', 'Se duplica'], 'I = V/R: **disminuye**.', C2),
    sc('¿Qué componente de la sangre ayuda a la coagulación?', ['Las plaquetas', 'Los glóbulos rojos', 'El plasma únicamente', 'Los glóbulos blancos'], 'Las **plaquetas**.', C1),
    sc('Una población de mariposas claras vive en árboles que se oscurecen por el hollín. Con el tiempo aumentan las mariposas oscuras. ¿Qué lo explica?', ['La selección natural: las oscuras se camuflan mejor y sobreviven más', 'Las mariposas se pintan', 'El hollín cambia los genes a propósito', 'Ninguna explicación'], 'Es un ejemplo clásico de **selección natural**.', C2),
    sc('¿Qué afirmación sobre el cambio climático se apoya en la evidencia científica?', ['Las emisiones humanas de gases de efecto invernadero están calentando el planeta', 'El clima nunca cambia', 'Solo los volcanes producen CO₂', 'La temperatura global está bajando'], 'Es el **consenso científico**.', C3),
    tf('En un circuito en paralelo, si se funde un bombillo, los demás siguen encendidos.', true, 'Cada uno tiene su **propio camino**.', C2),
    sc('Un estudiante concluye que un medicamento funciona porque su abuela mejoró al tomarlo. ¿Qué limitación tiene esta conclusión?', ['Se basa en un solo caso y no considera otras causas', 'Es una conclusión científica sólida', 'Usa demasiados datos', 'Ninguna'], 'Una **anécdota** no es evidencia suficiente.', C3),
    sc('¿Qué tipo de energía usan las hidroeléctricas?', ['La energía del agua en movimiento', 'La energía nuclear', 'La quema de carbón', 'La energía del viento'], 'Energía **hidráulica**.', C1),
    sc('¿Qué sucede con la temperatura de ebullición del agua si se le agrega sal?', ['Aumenta ligeramente', 'Disminuye mucho', 'No cambia nunca', 'El agua ya no hierve'], 'Los solutos **elevan** el punto de ebullición.', C2),
  ]),
]

export const CIENCIAS_A = A
export const CIENCIAS_B = B
