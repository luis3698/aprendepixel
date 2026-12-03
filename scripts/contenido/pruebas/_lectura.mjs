/** Lectura Crítica (41 preguntas por formulario). Competencias: LC-1 25 %, LC-2 42 %, LC-3 33 % (Guía Saber 11). */
import { sc } from '../dsl.mjs'
import { bloque, conClaves, reusar } from './_comun.mjs'

const L1 = { c: 'LC-1' }
const L2 = { c: 'LC-2' }
const L3 = { c: 'LC-3' }

/* ───────────── Formulario A ───────────── */

const cuento = `> Mi madre guardaba los botones sueltos en una lata de galletas. Nunca supe para qué: en casa nadie cosía. Cuando murió, encontré la lata en el fondo del armario y la abrí esperando, no sé, una carta, un secreto. Solo había botones. Cientos. Algunos eran de camisas que yo había usado de niño; otros, de abrigos que nunca conocí. Pasé la tarde separándolos por colores sobre la mesa de la cocina, como ella hacía con los fríjoles antes de cocinarlos. Al anochecer comprendí que la lata no guardaba botones, sino el tiempo que mi madre había pasado esperando a que alguien volviera a necesitarlos.`

const filosofico = `> Solemos pensar que el tiempo libre es el tiempo en que no trabajamos. Pero si ese tiempo lo dedicamos a consumir lo que la publicidad nos ofrece, ¿es realmente libre? Aristóteles distinguía entre el descanso, que sirve para recuperar fuerzas y volver a trabajar, y el ocio, que es valioso por sí mismo: contemplar, conversar, aprender sin un fin práctico. Para él, una vida buena no consiste en trabajar para descansar, sino en trabajar para poder tener ocio. Si esto es cierto, una sociedad que solo ofrece entretenimiento para que la gente regrese descansada a sus labores habría confundido el medio con el fin.`

const informativo = `> **El sueño de los adolescentes**
>
> Durante la adolescencia, el reloj biológico se retrasa: el cerebro empieza a producir melatonina, la hormona que induce el sueño, hasta dos horas más tarde que en la infancia. Por eso, muchos jóvenes no sienten sueño antes de las once de la noche. Sin embargo, los horarios escolares suelen empezar muy temprano. Diversos estudios en varios países han encontrado que retrasar la hora de entrada mejora la asistencia y la atención. Aun así, los investigadores advierten que el uso de pantallas por la noche también retrasa el sueño, de modo que cambiar los horarios, sin cambiar los hábitos, no resolvería del todo el problema.`

const discontinuo = `> **Uso de la biblioteca escolar, 2025 (préstamos por mes)**
>
> | Mes | Préstamos de libros | Visitas a la sala de computadores |
> |---|---|---|
> | Febrero | 420 | 310 |
> | Abril | 380 | 450 |
> | Junio | 150 | 200 |
> | Agosto | 360 | 520 |
> | Octubre | 330 | 610 |
>
> *Nota: en junio hubo vacaciones de mitad de año durante tres semanas.*`

const dosTextos = `> **Texto 1.** Las tareas escolares deberían eliminarse. Los estudiantes pasan siete horas en el colegio; llegar a casa a seguir trabajando les quita tiempo para el juego, el deporte y la familia, que también educan.
>
> **Texto 2.** Eliminar las tareas sería un error. La práctica autónoma consolida lo aprendido en clase. El problema no son las tareas, sino su exceso y su mal diseño: unas pocas actividades significativas valen más que muchas repetitivas.`

const columna = `> En la última semana, tres pueblos de la región se quedaron sin agua durante varios días. Las autoridades culparon al verano. Es cierto que no ha llovido, pero conviene recordar que hace diez años esos mismos acueductos funcionaban con menos lluvia. Lo que cambió no fue solo el clima: también la tala de los bosques que rodeaban los nacimientos y la falta de inversión en tanques de almacenamiento. Culpar únicamente al verano es cómodo, porque el verano no rinde cuentas.`

const A = [
  ...reusar('saber11-lectura-1', ['lc1-calculadora', 'lc2-comparacion', 'lc3-sin-embargo', 'lc4-escribir', 'lc5-supuesto'], { 'lc1-calculadora': 5 }),
  ...reusar('saber11-lectura-1', ['lc6-abuelo', 'lc7-contraste', 'lc8-pregunta'], { 'lc6-abuelo': 3 }),
  ...conClaves('lca-cuento', bloque(cuento, [
    sc('Según el texto, la madre guardaba en la lata:', ['botones de prendas de distintas épocas', 'cartas y secretos familiares', 'fríjoles para cocinar', 'galletas para su hijo'], 'El narrador encuentra "solo botones", de camisas de su niñez y de abrigos que no conoció.', L1),
    sc('La expresión "esperando, no sé, una carta, un secreto" muestra que el narrador:', ['esperaba encontrar algo más revelador que botones', 'sabía exactamente lo que había en la lata', 'no quería abrir la lata', 'había escondido una carta allí'], 'Su expectativa de algo revelador contrasta con lo que encuentra.', L2),
    sc('La comparación entre separar botones y separar fríjoles sirve para:', ['acercar al narrador a los gestos cotidianos de su madre', 'mostrar que la madre cocinaba mal', 'explicar cómo se clasifican los botones', 'criticar las costumbres de la cocina'], 'El narrador repite un gesto de su madre: la recuerda haciéndolo.', L2),
    sc('La última oración sugiere que la lata representa:', ['la espera y el cuidado de la madre a lo largo de los años', 'el desorden de la casa', 'la pobreza de la familia', 'el olvido del narrador'], 'Los botones simbolizan "el tiempo que mi madre había pasado esperando".', L2),
    sc('¿Qué tipo de narrador tiene el texto?', ['Protagonista, en primera persona', 'Omnisciente, en tercera persona', 'Testigo que no participa', 'Narrador en segunda persona'], 'El narrador cuenta su propia experiencia en primera persona.', L1),
    sc('¿Cuál de los siguientes enunciados expresa mejor el tema del texto?', ['El duelo y el descubrimiento del sentido de los objetos de un ser querido', 'La importancia de coser la ropa', 'La economía doméstica', 'Las costumbres de la cocina colombiana'], 'El texto trata del duelo y del sentido oculto de un objeto cotidiano.', L3),
  ])),
  ...conClaves('lca-filo', bloque(filosofico, [
    sc('¿Qué distinción atribuye el texto a Aristóteles?', ['Entre el descanso, que sirve para volver a trabajar, y el ocio, valioso por sí mismo', 'Entre el trabajo manual y el intelectual', 'Entre la publicidad y el consumo', 'Entre el día y la noche'], 'Es la distinción entre **descanso** y **ocio**.', L1),
    sc('La pregunta "¿es realmente libre?" cumple la función de:', ['cuestionar la idea común de tiempo libre', 'pedir información al lector', 'cambiar de tema', 'resumir la conclusión'], 'Es una pregunta retórica que cuestiona lo que "solemos pensar".', L2),
    sc('Según el texto, para Aristóteles una vida buena consiste en:', ['trabajar para poder tener ocio', 'descansar para poder trabajar más', 'consumir entretenimiento', 'evitar todo trabajo'], 'Lo dice el texto: "trabajar para poder tener ocio".', L1),
    sc('La expresión "habría confundido el medio con el fin" significa que esa sociedad:', ['tomaría el trabajo como fin, cuando debería ser un medio para el ocio', 'no sabe trabajar', 'valora demasiado la contemplación', 'prohíbe el entretenimiento'], 'El trabajo sería el medio y el ocio el fin; esa sociedad lo invierte.', L2),
    sc('¿Cuál de las siguientes afirmaciones, de ser cierta, debilitaría el argumento del texto?', ['Las personas que más contemplan y conversan no tienen una vida mejor que las que solo descansan', 'Aristóteles vivió en Grecia', 'La publicidad ofrece entretenimiento', 'Muchas personas trabajan más de ocho horas'], 'Si el ocio no mejora la vida, cae la tesis de que es el fin de una vida buena.', L3),
    sc('¿Qué supuesto está detrás del texto?', ['Que hay actividades valiosas aunque no tengan un fin práctico', 'Que el trabajo no es necesario', 'Que la publicidad siempre dice la verdad', 'Que nadie tiene tiempo libre'], 'Supone que el ocio contemplativo vale por sí mismo.', L3),
  ])),
  ...conClaves('lca-info', bloque(informativo, [
    sc('Según el texto, ¿por qué muchos adolescentes no sienten sueño antes de las once?', ['Porque su cerebro produce melatonina más tarde', 'Porque toman café en la noche', 'Porque no se cansan en el colegio', 'Porque duermen de día'], 'El reloj biológico se retrasa: la melatonina se produce más tarde.', L1),
    sc('La expresión "Sin embargo" introduce:', ['el contraste entre el reloj biológico y los horarios escolares', 'un ejemplo de la melatonina', 'la conclusión del texto', 'una definición'], 'Opone el ritmo biológico a la hora de entrada.', L2),
    sc('¿Qué función cumple la última oración?', ['Matizar la conclusión: el horario no basta si no cambian los hábitos', 'Introducir el tema', 'Contradecir todos los estudios', 'Dar un ejemplo de un país'], 'Agrega el factor de las pantallas para matizar.', L2),
    sc('Un rector concluye: "Basta con cambiar la hora de entrada para que los estudiantes duerman bien". Según el texto, esta conclusión es:', ['incompleta, porque las pantallas también retrasan el sueño', 'correcta, porque el texto lo afirma', 'falsa, porque la melatonina no existe', 'irrelevante para el texto'], 'El texto advierte que cambiar horarios sin cambiar hábitos no lo resuelve del todo.', L3),
    sc('¿Cuál es la intención principal del texto?', ['Explicar por qué los adolescentes duermen tarde y qué podría ayudar', 'Vender un medicamento para dormir', 'Narrar la historia de un estudiante', 'Criticar a los profesores'], 'Es un texto expositivo de divulgación.', L3),
    sc('¿Qué tipo de evidencia usa el texto para apoyar la idea de retrasar la entrada?', ['Estudios realizados en varios países', 'La opinión de un estudiante', 'Una encuesta en un solo colegio', 'Un refrán popular'], 'Menciona "diversos estudios en varios países".', L2),
  ])),
  ...conClaves('lca-tabla', bloque(discontinuo, [
    sc('¿En qué mes hubo más visitas a la sala de computadores?', ['Octubre', 'Febrero', 'Agosto', 'Abril'], 'Octubre: **610** visitas.', L1),
    sc('¿Qué tendencia muestran los datos entre febrero y octubre (sin contar junio)?', ['Bajan los préstamos de libros y suben las visitas a computadores', 'Suben ambos', 'Bajan ambos', 'No hay ningún cambio'], 'Libros: 420 → 330; computadores: 310 → 610.', L2),
    sc('¿Qué explica mejor los datos de junio?', ['Las vacaciones de mitad de año', 'Que los estudiantes dejaron de leer para siempre', 'Que cerraron la sala de computadores', 'Un error en la tabla'], 'La nota aclara que hubo **tres semanas de vacaciones**.', L2),
    sc('¿Cuál conclusión NO se puede sacar de la tabla?', ['Los estudiantes leen menos en sus casas', 'En octubre hubo más visitas a computadores que préstamos de libros', 'En febrero hubo más préstamos que visitas a computadores', 'Junio fue el mes con menos préstamos'], 'La tabla habla de la biblioteca escolar, **no de las casas**.', L3),
    sc('¿Para qué sirve la nota al pie de la tabla?', ['Para evitar interpretar mal los datos de junio', 'Para dar el nombre del colegio', 'Para mostrar quién hizo la tabla', 'Para cambiar los datos'], 'Contextualiza un dato atípico.', L3),
  ])),
  ...conClaves('lca-debate', bloque(dosTextos, [
    sc('¿En qué se diferencian las posturas de los dos textos?', ['El texto 1 propone eliminar las tareas; el 2, mejorarlas', 'Ambos proponen eliminar las tareas', 'Ambos defienden más tareas', 'El texto 2 habla de deportes'], 'Uno elimina, el otro propone **mejorar su diseño**.', L2),
    sc('¿Qué afirmación aceptarían los autores de ambos textos?', ['El tiempo de los estudiantes fuera del colegio es valioso y no debería saturarse', 'Las tareas deben ser muchas y repetitivas', 'El juego no educa', 'Las tareas no sirven para nada'], 'El texto 1 lo dice explícitamente y el 2 critica el **exceso**.', L3),
    sc('En el texto 2, la expresión "El problema no son las tareas, sino su exceso" cumple la función de:', ['precisar dónde está realmente el problema', 'dar un ejemplo', 'concluir que hay que eliminarlas', 'contar una anécdota'], 'Reformula el problema: el exceso, no las tareas.', L2),
    sc('¿Qué argumento usa el texto 1?', ['Las tareas quitan tiempo a otras actividades que también educan', 'Las tareas mejoran las notas', 'Los profesores no revisan las tareas', 'Las tareas son caras'], 'Apela al tiempo para **juego, deporte y familia**.', L1),
    sc('¿Qué tipo de texto son ambos?', ['Argumentativos', 'Narrativos', 'Instructivos', 'Poéticos'], 'Ambos defienden una **postura** con razones.', L2),
  ])),
  ...conClaves('lca-columna', bloque(columna, [
    sc('¿Cuál es la tesis del autor?', ['La falta de agua no se debe solo al verano, sino también a la tala y a la falta de inversión', 'El verano es la única causa del problema', 'Los acueductos funcionan perfectamente', 'No ha habido verano en la región'], 'Lo dice: "Lo que cambió no fue solo el clima".', L2),
    sc('¿Qué función cumple la referencia a lo que ocurría "hace diez años"?', ['Mostrar que con menos lluvia los acueductos funcionaban, lo que cuestiona la explicación oficial', 'Narrar la historia del pueblo', 'Elogiar a las autoridades', 'Explicar qué es un acueducto'], 'Es una evidencia que **debilita** la explicación del verano.', L2),
    sc('La frase final "el verano no rinde cuentas" sugiere que:', ['culpar al clima evita asumir responsabilidades', 'el verano es un funcionario público', 'el clima es fácil de controlar', 'las autoridades no existen'], 'Es una **ironía**: el clima no responde por sus actos; las autoridades sí deberían.', L3),
    sc('¿Qué concede el autor antes de exponer su crítica?', ['Que efectivamente no ha llovido', 'Que no hubo tala', 'Que los tanques son suficientes', 'Que las autoridades tienen toda la razón'], '"Es cierto que no ha llovido" es una **concesión**.', L1),
    sc('¿Cuál de las siguientes acciones sería coherente con la postura del autor?', ['Reforestar los nacimientos y construir tanques de almacenamiento', 'Esperar a que vuelva a llover', 'Talar más bosques para hacer acueductos', 'Culpar a los habitantes de usar agua'], 'Ataca las causas que el autor señala.', L3),
  ])),
]

/* ───────────── Formulario B ───────────── */

const poema = `> **Desplazados**
>
> Trajeron la montaña en los bolsillos:
> un puñado de tierra, una semilla,
> el nombre del abuelo, una vasija,
> y el canto de los gallos en los hilos
> de la memoria. En la ciudad no hay sitio
> para tanto paisaje. Lo guardaron
> debajo de la cama, y cada año
> la montaña les crece en el olvido.`

const filosofico2 = `> Imagine que existe una máquina que puede darle cualquier experiencia que desee: escribir una gran novela, ganar un campeonato, enamorarse. Mientras esté conectado, creerá que todo es real. ¿Se conectaría para toda la vida? El filósofo Robert Nozick propuso este experimento para cuestionar el hedonismo, la idea de que lo único valioso es el placer. Si la mayoría de las personas se niega a conectarse, argumenta Nozick, es porque valoramos algo más que sentirnos bien: queremos hacer las cosas de verdad, ser cierto tipo de personas y estar en contacto con la realidad.`

const informativo2 = `> **Las abejas sin aguijón de Colombia**
>
> Además de la conocida abeja de miel, en Colombia viven más de 120 especies de abejas sin aguijón, llamadas meliponas. Los pueblos indígenas y campesinos las han criado durante siglos por su miel, a la que atribuyen propiedades medicinales. Estas abejas son polinizadoras clave de plantas silvestres y de cultivos como el café y el aguacate. Sin embargo, la deforestación y el uso de algunos plaguicidas han reducido sus poblaciones. Proyectos de meliponicultura en el Huila y el Valle buscan conservarlas y, al mismo tiempo, generar ingresos para las comunidades.`

const discontinuo2 = `> **Medio de transporte para ir al colegio (encuesta a 200 estudiantes de una ciudad intermedia)**
>
> | Medio | 2015 | 2025 |
> |---|---|---|
> | A pie | 45 % | 30 % |
> | Bus o buseta | 35 % | 30 % |
> | Bicicleta | 5 % | 15 % |
> | Moto | 10 % | 20 % |
> | Carro particular | 5 % | 5 % |`

const dosTextos2 = `> **Texto 1.** Las ciudades deberían cobrar una tarifa a los carros que entren al centro en horas pico. Así se reduciría el tráfico y el dinero recaudado podría financiar el transporte público.
>
> **Texto 2.** Cobrar por entrar al centro castiga a quienes no tienen alternativa. Mientras el transporte público sea lento e inseguro, una tarifa así solo afectará a la clase media trabajadora, mientras que los ricos pagarán sin problema.`

const aviso = `> **Campaña escolar**
>
> *(Imagen: un pupitre rayado con la frase "Aquí estuvo Juan".)*
>
> **"Juan ya se fue. El pupitre se quedó. Y el próximo estudiante también."**
> Cuida lo que es de todos.`

const B = [
  ...reusar('simulacro-saber11-1', ['lc1-mercator', 'lc2-ejemplo', 'lc3-tesis', 'lc4-conector', 'lc5-debilita'], { 'lc1-mercator': 5 }),
  ...reusar('simulacro-saber11-2', ['lc1-propuesta', 'lc2-criticos', 'lc3-conciencia', 'lc4-postura', 'lc5-opinion'], { 'lc1-propuesta': 5 }),
  ...conClaves('lcb-poema', bloque(poema, [
    sc('¿Qué llevaron consigo las personas del poema?', ['Objetos y recuerdos de su lugar de origen', 'Dinero y ropa nueva', 'Muebles de la ciudad', 'Herramientas de trabajo'], 'Tierra, una semilla, el nombre del abuelo, una vasija y el canto de los gallos.', L1),
    sc('El verso "Trajeron la montaña en los bolsillos" es:', ['una metáfora del arraigo que conservan los desplazados', 'una descripción literal de un viaje', 'una exageración humorística', 'una instrucción'], 'No es literal: expresa que llevan su territorio en la memoria.', L2),
    sc('"En la ciudad no hay sitio / para tanto paisaje" sugiere que:', ['la vida urbana no tiene lugar para la identidad campesina de los desplazados', 'las ciudades son muy pequeñas', 'los desplazados no quieren vivir en la ciudad', 'el paisaje urbano es más bello'], 'Expresa el desarraigo: la ciudad no acoge su mundo.', L2),
    sc('¿Qué paradoja contiene el último verso?', ['La montaña "crece" precisamente en el olvido', 'La montaña desaparece por completo', 'La ciudad se convierte en montaña', 'Los gallos cantan en la ciudad'], 'Lo olvidado se vuelve más grande: es una **paradoja**.', L3),
    sc('¿Qué contexto social evoca el poema?', ['El desplazamiento forzado del campo a la ciudad', 'El turismo de montaña', 'La migración por estudios', 'Las vacaciones de verano'], 'El título y las imágenes remiten al **desplazamiento**.', L3),
    sc('¿Cuál es el tono predominante del poema?', ['Nostálgico', 'Humorístico', 'Publicitario', 'Neutral e informativo'], 'Predominan la memoria y la pérdida.', L2),
  ])),
  ...conClaves('lcb-filo', bloque(filosofico2, [
    sc('¿Qué idea busca cuestionar el experimento de la máquina?', ['Que lo único valioso es el placer', 'Que las máquinas son peligrosas', 'Que las novelas son importantes', 'Que el deporte es valioso'], 'Cuestiona el **hedonismo**.', L1),
    sc('¿Qué función cumple la pregunta "¿Se conectaría para toda la vida?"?', ['Invitar al lector a examinar sus propias intuiciones', 'Pedir un dato numérico', 'Concluir el argumento', 'Cambiar de tema'], 'Es el centro del experimento mental.', L2),
    sc('Según Nozick, si la gente se niega a conectarse es porque:', ['valora hacer las cosas de verdad y estar en contacto con la realidad', 'le teme a la tecnología', 'no le gusta el placer', 'prefiere sufrir'], 'Lo dice el final del texto.', L1),
    sc('¿Qué tipo de recurso es la máquina de experiencias?', ['Un experimento mental', 'Un dato estadístico', 'Una cita histórica', 'Una anécdota personal'], 'Es una situación imaginaria para pensar un problema.', L2),
    sc('¿Cuál de las siguientes respuestas sería una objeción al argumento de Nozick?', ['Muchas personas se niegan por miedo a lo desconocido, no porque valoren la realidad', 'Nozick era filósofo', 'Las máquinas no existen', 'El placer es agradable'], 'Ofrece otra explicación del rechazo y debilita la conclusión.', L3),
    sc('¿Qué supuesto tiene el argumento?', ['Que nuestras reacciones ante el experimento revelan lo que valoramos', 'Que la máquina existe', 'Que todos quieren escribir novelas', 'Que el placer es malo'], 'Supone que las intuiciones revelan **valores**.', L3),
  ])),
  ...conClaves('lcb-info', bloque(informativo2, [
    sc('Según el texto, ¿cuántas especies de abejas sin aguijón hay en Colombia?', ['Más de 120', 'Una sola', 'Menos de 10', 'Exactamente 1.000'], '**Más de 120** especies.', L1),
    sc('¿Qué relación establece el texto entre las meliponas y la agricultura?', ['Son polinizadoras de cultivos como el café y el aguacate', 'Destruyen los cultivos', 'No tienen relación', 'Solo viven en ciudades'], 'Son **polinizadoras clave**.', L2),
    sc('"Sin embargo" introduce en el texto:', ['las amenazas que enfrentan estas abejas', 'un ejemplo de miel', 'la conclusión', 'una definición de meliponicultura'], 'Introduce la **deforestación y los plaguicidas**.', L2),
    sc('¿Qué doble propósito tienen los proyectos de meliponicultura según el texto?', ['Conservar las abejas y generar ingresos', 'Exportar abejas y prohibir la miel', 'Eliminar las abejas y sembrar café', 'Vender plaguicidas'], 'Conservarlas y **generar ingresos**.', L1),
    sc('¿Cuál es la intención principal del texto?', ['Informar sobre la importancia y las amenazas de las abejas sin aguijón', 'Vender miel', 'Narrar una leyenda', 'Criticar a los campesinos'], 'Es un texto **informativo**.', L3),
  ])),
  ...conClaves('lcb-tabla', bloque(discontinuo2, [
    sc('¿Qué medio de transporte tuvo el mayor aumento entre 2015 y 2025?', ['La bicicleta y la moto (10 puntos cada una)', 'El carro particular', 'Ir a pie', 'El bus'], 'Bicicleta 5 → 15 y moto 10 → 20.', L1),
    sc('¿Qué medio perdió más participación?', ['Ir a pie', 'La moto', 'La bicicleta', 'El carro particular'], 'A pie: 45 % → 30 % (−15 puntos).', L1),
    sc('¿Cuántos estudiantes iban a pie en 2025?', ['60', '30', '90', '45'], '30 % de 200 = **60**.', L2),
    sc('¿Qué conclusión se apoya en los datos?', ['En esa ciudad, más estudiantes usan vehículos de dos ruedas que hace diez años', 'En todo el país los estudiantes prefieren la moto', 'El carro particular desapareció', 'Los buses dejaron de funcionar'], 'La encuesta es de **una ciudad**; no permite generalizar al país.', L3),
    sc('¿Qué información adicional ayudaría a explicar el cambio?', ['Si cambió la distancia entre las casas y los colegios o se construyeron ciclorrutas', 'El color de las motos', 'El nombre de los estudiantes', 'La marca de los buses'], 'Permitiría entender **causas** del cambio.', L3),
  ])),
  ...conClaves('lcb-debate', bloque(dosTextos2, [
    sc('¿Cuál es el principal desacuerdo entre los textos?', ['Si se debe cobrar por entrar al centro en horas pico', 'Si existen los carros', 'Si el centro es bonito', 'Si hay horas pico'], 'Uno propone el cobro; el otro lo critica.', L2),
    sc('¿Qué argumento presenta el texto 2?', ['El cobro afecta más a quienes no tienen alternativa de transporte', 'El tráfico no existe', 'El transporte público es excelente', 'Los ricos no tienen carro'], 'Apela a la **equidad**.', L1),
    sc('¿Con cuál afirmación estarían de acuerdo ambos autores?', ['El transporte público es importante para resolver el problema', 'Hay que prohibir los buses', 'Los carros no causan tráfico', 'Nadie debe ir al centro'], 'El texto 1 lo financiaría; el texto 2 exige que mejore.', L3),
    sc('¿Qué condición plantea implícitamente el texto 2 para aceptar el cobro?', ['Que primero mejore el transporte público', 'Que se cobre más caro', 'Que se cobre solo a las motos', 'Ninguna condición'], '"Mientras el transporte público sea lento e inseguro…".', L3),
    sc('En el texto 1, la expresión "Así se reduciría el tráfico" indica:', ['una consecuencia esperada de la medida', 'una causa del tráfico', 'una objeción', 'un dato estadístico'], 'Presenta el **efecto** esperado.', L2),
  ])),
  ...conClaves('lcb-aviso', bloque(aviso, [
    sc('¿Cuál es el propósito de la campaña?', ['Invitar a cuidar los bienes de uso común', 'Promocionar pupitres', 'Felicitar a Juan', 'Anunciar una fiesta'], '"Cuida lo que es de todos".', L1),
    sc('¿Qué relación hay entre la imagen y el texto?', ['La imagen muestra el daño y el texto recuerda que otros heredarán el pupitre', 'No tienen relación', 'La imagen contradice el texto', 'El texto describe la ropa de Juan'], 'Imagen y texto se **complementan**.', L2),
    sc('La frase "Juan ya se fue. El pupitre se quedó" sugiere que:', ['el daño permanece aunque quien lo causó ya no esté', 'Juan cambió de colegio por el pupitre', 'el pupitre es de Juan', 'los pupitres se mueven solos'], 'Recalca que el daño **afecta a otros**.', L2),
    sc('¿A qué público se dirige la campaña?', ['A los estudiantes', 'A los fabricantes de muebles', 'A los turistas', 'A los padres de Juan'], 'Habla del "próximo estudiante".', L3),
  ])),
]

export const LECTURA_A = A
export const LECTURA_B = B
