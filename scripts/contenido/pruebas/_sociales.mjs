/** Sociales y Ciudadanas (50 preguntas por formulario). Competencias: SC-1 30 %, SC-2 40 %, SC-3 30 % (Guía Saber 11). */
import { sc, tf } from '../dsl.mjs'
import { bloque, conClaves, reusar } from './_comun.mjs'

const S1 = { c: 'SC-1' }
const S2 = { c: 'SC-2' }
const S3 = { c: 'SC-3' }

/* ───────────── Formulario A ───────────── */

const caso1 = `> En un municipio cafetero, una empresa propone construir una pequeña central hidroeléctrica en el río que abastece el acueducto. La alcaldía apoya el proyecto porque generará empleo e impuestos. Los caficultores temen que en verano el caudal no alcance para el riego. Un resguardo indígena aguas abajo afirma que no ha sido consultado. Un grupo de jóvenes propone que la empresa financie un sistema de recolección de agua lluvia para las veredas.`

const caso2 = `> El concejo de una ciudad aprobó prohibir la venta ambulante en el centro histórico para "recuperar el espacio público". Los vendedores informales, la mayoría mujeres cabeza de hogar y migrantes, protestaron porque es su única fuente de ingresos. Los comerciantes formales apoyaron la medida. Una organización de derechos humanos recordó que la Corte Constitucional ha exigido ofrecer alternativas antes de desalojar.`

const fuente1 = `> "El indio no tiene propiedad sobre la tierra que habita, sino el uso que le concede la Corona, a cambio del tributo y del trabajo en las encomiendas."
>
> *Fragmento adaptado de un documento colonial del siglo XVI*`

const A = [
  ...reusar('saber11-sociales-1', ['s1-procuraduria', 's2-revocatoria', 's3-camaras', 's4-tasas', 's5-playa', 's6-andina', 's7-desplazamiento', 's8-ley']),
  ...conClaves('sca-caso1', bloque(caso1, [
    sc('¿Qué interés defienden principalmente los caficultores?', ['Garantizar agua suficiente para el riego', 'Aumentar los impuestos del municipio', 'Proteger el territorio sagrado', 'Construir más hidroeléctricas'], 'Temen que el caudal **no alcance para el riego**.', S2),
    sc('¿Qué derecho reclama el resguardo indígena?', ['La consulta previa', 'La revocatoria del mandato', 'El derecho de petición', 'La libertad de cultos'], 'Afirma que **no ha sido consultado**.', S1),
    sc('¿Qué dimensiones del problema se ven afectadas?', ['Económica, ambiental y cultural', 'Solo la económica', 'Solo la deportiva', 'Solo la religiosa'], 'Empleo (económica), agua (ambiental) y territorio indígena (cultural).', S3),
    sc('¿Qué tiene en común la propuesta de los jóvenes con la preocupación de los caficultores?', ['Ambas buscan asegurar el acceso al agua', 'Ambas rechazan cualquier empresa', 'Ambas apoyan aumentar impuestos', 'Ninguna relación'], 'La recolección de agua lluvia responde al **riesgo de escasez**.', S2),
    sc('Si el proyecto se aprueba sin consultar al resguardo, ¿qué consecuencia es más probable?', ['Una acción legal que podría suspender el proyecto', 'Un aumento inmediato de las lluvias', 'La desaparición del municipio', 'Que los caficultores ganen más'], 'La falta de consulta previa puede llevar a que **un juez suspenda** la obra.', S3),
    sc('¿Qué actor ve el proyecto sobre todo como una oportunidad económica?', ['La alcaldía', 'El resguardo indígena', 'Los caficultores', 'Ninguno'], 'Destaca **empleo e impuestos**.', S2),
  ])),
  ...conClaves('sca-caso2', bloque(caso2, [
    sc('¿Qué tensión de derechos plantea el caso?', ['Espacio público frente a derecho al trabajo y al mínimo vital', 'Libertad de cultos frente a educación', 'Derecho al voto frente a salud', 'Propiedad intelectual frente a deporte'], 'Es la tensión clásica que ha estudiado la **Corte Constitucional**.', S2),
    sc('¿Por qué los comerciantes formales apoyan la medida?', ['Porque compiten con los vendedores informales', 'Porque son vendedores ambulantes', 'Porque la Corte lo ordenó', 'Porque son migrantes'], 'Tienen un **interés económico**.', S2),
    sc('Según la organización de derechos humanos, ¿qué debería hacer la ciudad antes del desalojo?', ['Ofrecer alternativas a los vendedores', 'Desalojar de inmediato', 'Aumentar la policía', 'Cerrar los comercios formales'], 'La Corte exige **alternativas** (principio de confianza legítima).', S1),
    sc('¿Qué grupos resultan más vulnerables con la medida?', ['Mujeres cabeza de hogar y migrantes', 'Comerciantes formales', 'Concejales', 'Turistas'], 'Su **única fuente de ingresos** está en riesgo.', S3),
    sc('¿Qué medida conciliaría mejor los intereses en juego?', ['Reubicar a los vendedores en zonas organizadas con apoyo para formalizarse', 'Prohibir toda venta en la ciudad', 'Permitir la venta sin ninguna regla', 'Expulsar a los migrantes'], 'Protege el espacio público y **el ingreso** de los vendedores.', S3),
  ])),
  ...conClaves('sca-fuente', bloque(fuente1, [
    sc('¿Qué tipo de fuente es el fragmento?', ['Primaria', 'Secundaria', 'Una novela', 'Una noticia actual'], 'Es un documento de **la época colonial**.', S2),
    sc('¿Qué institución colonial menciona?', ['La encomienda', 'El Frente Nacional', 'La tutela', 'El cabildo abierto'], 'Menciona la **encomienda**.', S1),
    sc('¿Qué revela el documento sobre la sociedad colonial?', ['Los indígenas no tenían propiedad sobre la tierra y debían pagar tributo y trabajar', 'Los indígenas eran dueños de las tierras', 'No existían tributos', 'Todos tenían los mismos derechos'], 'Muestra la **subordinación** indígena.', S2),
    sc('¿Qué proceso histórico posterior se relaciona con el problema que muestra el documento?', ['La lucha por la tierra y el reconocimiento de los resguardos', 'La invención de la imprenta', 'La carrera espacial', 'La Revolución industrial inglesa'], 'La **tenencia de la tierra** es un problema de larga duración.', S3),
  ])),
  ...conClaves('sca-sueltas', [
    sc('¿Qué rama del poder público expide las leyes?', ['La legislativa', 'La ejecutiva', 'La judicial', 'El Ministerio Público'], 'El **Congreso**.', S1),
    sc('¿Cuál es la función principal de la Corte Constitucional?', ['Guardar la integridad y supremacía de la Constitución', 'Elegir al presidente', 'Recaudar impuestos', 'Dirigir la Policía'], 'Es la **guardiana de la Constitución**.', S1),
    sc('¿Qué mecanismo permite a los ciudadanos presentar proyectos de ley al Congreso?', ['La iniciativa popular legislativa', 'La tutela', 'La acción de grupo', 'La moción de censura'], 'Es la **iniciativa popular**.', S1),
    sc('Un estudiante es sancionado sin que se le permita explicar su versión. ¿Qué derecho se vulnera?', ['El debido proceso', 'La libertad de cultos', 'El derecho al voto', 'La propiedad privada'], 'Ser escuchado es parte del **debido proceso**.', S1),
    sc('¿Qué caracterizó al Frente Nacional (1958–1974)?', ['La alternancia de liberales y conservadores en la presidencia', 'La creación de la Gran Colombia', 'La independencia de Panamá', 'La abolición de la esclavitud'], 'Alternancia y **reparto paritario** de cargos.', S1),
    sc('¿Qué consecuencia tuvo la exclusión política del Frente Nacional?', ['Contribuyó al surgimiento de movimientos armados y de oposición', 'Eliminó toda forma de conflicto', 'Creó la Constitución de 1886', 'Unió a Colombia con Venezuela'], 'La falta de espacios favoreció la **oposición armada**.', S3),
    sc('¿Qué fenómeno explica que la mayoría de la población colombiana viva en ciudades?', ['La migración del campo a la ciudad durante el siglo XX', 'La llegada de colonos europeos en 2000', 'La desaparición de los municipios rurales', 'El aumento de la natalidad rural'], 'Urbanización por **migración** (incluido el desplazamiento).', S1),
    sc('Una empresa minera contamina un río con mercurio. ¿Qué dimensiones del problema intervienen?', ['Ambiental, de salud pública y económica', 'Solo estética', 'Solo deportiva', 'Ninguna'], 'Afecta el agua, la salud y la pesca.', S3),
    sc('Un comentarista afirma: "Los jóvenes no participan en política porque son perezosos". ¿Qué hay detrás de esta afirmación?', ['Una generalización basada en un estereotipo', 'Un dato verificado del DANE', 'Una ley vigente', 'Un argumento de autoridad legítimo'], 'Atribuye una característica a todo un grupo: **estereotipo**.', S2),
    sc('¿Qué institución vigila el uso de los recursos públicos?', ['La Contraloría', 'La Registraduría', 'La Fiscalía', 'El Senado'], 'La **Contraloría General**.', S1),
    sc('¿Qué significa que Colombia sea un Estado laico?', ['No tiene religión oficial y garantiza la libertad de cultos', 'Prohíbe todas las religiones', 'Tiene una religión obligatoria', 'Solo permite una iglesia'], 'La Constitución de 1991 garantiza la **libertad de cultos**.', S1),
    sc('Una ciudad sube las tarifas del transporte público para reducir su déficit. ¿Qué consecuencia no buscada podría producirse?', ['Más personas usarían moto o carro, aumentando el tráfico', 'Disminuiría el uso de carros', 'Bajaría la contaminación', 'Ninguna'], 'Es una **consecuencia no prevista**.', S3),
    sc('Un periódico titula: "Vándalos bloquean la vía" y otro: "Campesinos protestan por el abandono estatal". ¿Qué muestran estos titulares?', ['Distintas perspectivas sobre el mismo hecho', 'Hechos diferentes', 'Que uno de los periódicos miente sobre la fecha', 'Que no hubo protesta'], 'Las palabras revelan una **postura**.', S2),
    sc('¿Qué organismo internacional aprobó la Declaración Universal de los Derechos Humanos en 1948?', ['La ONU', 'La OEA', 'La FIFA', 'La OMC'], 'La **ONU**.', S1),
    sc('Un municipio quiere reducir la deforestación. ¿Qué medida atiende causas económicas del problema?', ['Pagar a los campesinos por conservar el bosque', 'Prohibir hablar del bosque', 'Cerrar las escuelas rurales', 'Aumentar la ganadería'], 'Los **pagos por servicios ambientales** dan alternativas de ingreso.', S3),
    sc('¿Qué derecho protege la acción de tutela?', ['Los derechos fundamentales', 'Solo los derechos colectivos', 'Los contratos comerciales', 'Los impuestos'], 'La tutela protege **derechos fundamentales**.', S1),
    sc('Ante la llegada de migrantes, un alcalde dice: "Traen inseguridad". Un investigador responde que las cifras no muestran esa relación. ¿Qué hace el investigador?', ['Contrasta una afirmación con evidencia', 'Apoya un prejuicio', 'Ataca al alcalde personalmente', 'Cambia de tema'], 'Usa **evidencia** para evaluar la afirmación.', S2),
    sc('¿Qué efecto tiene, en general, que el Banco de la República baje las tasas de interés?', ['Se abaratan los créditos y se estimula el consumo', 'Se encarece el crédito', 'Desaparece la inflación', 'Se cierran los bancos'], 'Tasas bajas → **crédito más barato**.', S3),
    tf('La Constitución de 1991 reconoce a Colombia como un país pluriétnico y multicultural.', true, 'Así lo establece en su **artículo 7**.', S1),
    sc('Una asociación de campesinos pide que la reforma agraria priorice a las mujeres rurales. ¿Qué argumento apoyaría su petición?', ['Las mujeres rurales han tenido menos acceso a la propiedad de la tierra', 'Las mujeres no trabajan en el campo', 'Los hombres no necesitan tierra', 'La reforma agraria es ilegal'], 'Busca corregir una **desigualdad histórica**.', S2),
    sc('¿Qué institución organiza las elecciones en Colombia?', ['La Registraduría Nacional del Estado Civil', 'La Procuraduría', 'El Consejo de Estado', 'La Defensoría'], 'La **Registraduría**.', S1),
  ]),
  ...conClaves('sca-perspectivas', [
    sc('Un ganadero dice que necesita talar para alimentar a su familia; un ambientalista, que la tala destruye el agua de todos. ¿Qué tienen en común sus preocupaciones?', ['Ambas se relacionan con el sustento y el bienestar de las personas', 'Ninguna tiene base', 'Ambas buscan más tala', 'Ambas rechazan el agua'], 'Las dos hablan de **bienestar**, desde perspectivas distintas.', S2),
    sc('Un sindicato pide aumentar el salario mínimo un 15 %; los gremios empresariales proponen 5 %. ¿Qué explica la diferencia?', ['Cada actor defiende sus intereses: ingresos de los trabajadores frente a costos de las empresas', 'Uno de los dos no sabe sumar', 'Ambos quieren lo mismo', 'El salario mínimo no existe'], 'Son **intereses distintos**.', S2),
    sc('"Las mujeres no deben ser ingenieras porque es una carrera de hombres". ¿Qué tipo de afirmación es?', ['Un estereotipo de género', 'Un dato científico', 'Una norma constitucional', 'Un argumento económico válido'], 'Asigna roles por sexo: **estereotipo**.', S2),
    sc('Una comunidad indígena se opone a una carretera que atraviesa un sitio sagrado. Para un funcionario es "solo un bosque". ¿Qué explica el desacuerdo?', ['Distintas formas de valorar el territorio según la cultura', 'Que el funcionario sabe más del bosque', 'Que los indígenas no quieren desarrollo', 'Un error de medición'], 'Son **cosmovisiones** distintas.', S2),
    sc('En un debate sobre la legalización de un cultivo, ¿qué postura sería más difícil de rebatir?', ['La que se apoya en evidencia de distintos países y reconoce riesgos', 'La que solo dice "todos lo saben"', 'La que ataca a quien opina distinto', 'La que no da razones'], 'Se apoya en **evidencia** y reconoce matices.', S2),
    sc('Un artículo sobre un paro solo entrevista a los transportadores. ¿Qué perspectiva falta?', ['La de los usuarios y comerciantes afectados', 'La de los transportadores', 'Ninguna', 'La de los periodistas'], 'Un análisis completo incluye **varias voces**.', S2),
  ]),
]

/* ───────────── Formulario B ───────────── */

const caso3 = `> En un barrio de Barranquilla, la comunidad debate qué hacer con un lote abandonado. La junta de acción comunal quiere un parque. Un grupo de comerciantes propone un parqueadero que genere ingresos. Las madres comunitarias piden un hogar infantil. Un constructor ofrece comprar el lote para hacer apartamentos y promete donar una cancha.`

const caso4 = `> Para reducir el embarazo adolescente, el gobierno de un departamento propone tres medidas: (1) campañas en redes sociales; (2) educación sexual integral en los colegios desde los 10 años; (3) más becas para que las jóvenes continúen sus estudios. Algunos padres se oponen a la segunda medida por razones religiosas; varias organizaciones de jóvenes la apoyan.`

const fuente2 = `> "Las mujeres, sin distinción de estado civil, son ciudadanas colombianas y tienen derecho a elegir y ser elegidas."
>
> *Acto legislativo n.º 3 de 1954 (adaptado)*`

const B = [
  ...reusar('simulacro-saber11-1', ['s1-estado-social', 's2-consulta-previa', 's3-sistemico', 's4-contraloria', 's5-fuentes']),
  ...reusar('simulacro-saber11-2', ['sc1-estado-social', 'sc2-mineria', 'sc3-rios-voladores', 'sc4-frente-nacional', 'sc5-fuente']),
  ...conClaves('scb-caso3', bloque(caso3, [
    sc('¿Qué propuesta atiende sobre todo a la primera infancia?', ['El hogar infantil', 'El parqueadero', 'Los apartamentos', 'La cancha'], 'La piden las **madres comunitarias**.', S2),
    sc('¿Qué interés tienen principalmente los comerciantes?', ['Generar ingresos', 'Proteger a los niños', 'Crear espacios verdes', 'Construir viviendas'], 'Proponen un **parqueadero rentable**.', S2),
    sc('¿Qué mecanismo de participación permitiría que la comunidad discuta el uso del lote con el concejo?', ['El cabildo abierto', 'La tutela', 'El plebiscito nacional', 'La moción de censura'], 'El **cabildo abierto** sirve para asuntos locales.', S1),
    sc('¿Qué riesgo tiene aceptar la oferta del constructor solo por la cancha prometida?', ['Que el uso del lote quede en manos privadas y la promesa no se cumpla', 'Que llueva más', 'Que aumente el número de parques', 'Ninguno'], 'Hay que evaluar **beneficios a largo plazo**.', S3),
    sc('¿Qué propuesta podría combinar varios intereses?', ['Un parque con un espacio para el hogar infantil', 'Solo el parqueadero', 'Vender el lote sin consultar', 'Dejar el lote abandonado'], 'Concilia los intereses de la **junta** y de las **madres comunitarias**.', S3),
  ])),
  ...conClaves('scb-caso4', bloque(caso4, [
    sc('¿Qué medida actúa sobre las oportunidades futuras de las jóvenes?', ['Las becas para continuar estudios', 'Las campañas en redes', 'Prohibir las redes sociales', 'Ninguna'], 'Las **becas** amplían su proyecto de vida.', S3),
    sc('¿Qué tensión de valores expresa el desacuerdo sobre la educación sexual?', ['Las creencias religiosas de algunos padres frente al derecho a la información de los jóvenes', 'El derecho al voto frente a la salud', 'La libertad económica frente al ambiente', 'La propiedad frente al trabajo'], 'Es una tensión entre **creencias y derechos**.', S2),
    sc('¿Qué tipo de problema es el embarazo adolescente según el caso?', ['Un problema con dimensiones educativas, de salud y económicas', 'Un problema solo individual', 'Un problema solo religioso', 'Un problema deportivo'], 'Es **multidimensional**.', S3),
    sc('¿Qué argumento podrían usar las organizaciones de jóvenes?', ['La información oportuna ayuda a tomar decisiones responsables', 'Los jóvenes no tienen derechos', 'Los colegios no deben enseñar nada', 'Las becas son innecesarias'], 'Apelan al **derecho a la información**.', S2),
    sc('Para evaluar cuál medida funciona mejor, ¿qué sería más útil?', ['Comparar datos de embarazo adolescente antes y después en lugares donde se aplicó cada medida', 'Preguntar solo a un padre de familia', 'Elegir la medida más barata sin datos', 'Hacer una votación en redes'], 'Se necesita **evidencia** comparable.', S3),
  ])),
  ...conClaves('scb-fuente', bloque(fuente2, [
    sc('¿Qué cambio introdujo la norma de 1954?', ['Reconoció el derecho de las mujeres a elegir y ser elegidas', 'Prohibió el voto de las mujeres', 'Creó el Frente Nacional', 'Abolió la esclavitud'], 'Reconoció el **voto femenino**.', S1),
    sc('¿En qué votación ejercieron las mujeres colombianas su derecho por primera vez?', ['En el plebiscito de 1957', 'En la Independencia de 1810', 'En la Constitución de 1886', 'En el Acuerdo de Paz de 2016'], 'En el **plebiscito de 1957**.', S1),
    sc('¿Qué tipo de fuente es el fragmento?', ['Primaria, porque es una norma de la época', 'Secundaria, porque es un libro de historia', 'Una opinión personal', 'Una noticia falsa'], 'Es una **fuente primaria**.', S2),
    sc('¿Qué proceso posterior continuó la ampliación de los derechos políticos de las mujeres?', ['La igualdad de la Constitución de 1991 y la ley de cuotas de 2000', 'La Guerra de los Mil Días', 'La Reconquista española', 'La creación de la Gran Colombia'], 'Avances en **igualdad y participación**.', S3),
  ])),
  ...conClaves('scb-sueltas', [
    sc('¿Qué mecanismo permite quitar el cargo a un gobernador que incumple su programa?', ['La revocatoria del mandato', 'La acción popular', 'El derecho de petición', 'La tutela'], 'La **revocatoria del mandato**.', S1),
    sc('¿Qué institución investiga y acusa a quienes cometen delitos?', ['La Fiscalía General de la Nación', 'La Contraloría', 'La Registraduría', 'El Congreso'], 'La **Fiscalía**.', S1),
    sc('¿Qué significa la separación de poderes?', ['Que el poder público se divide en ramas que se controlan entre sí', 'Que el presidente concentra todo el poder', 'Que no existen leyes', 'Que los jueces hacen las leyes'], 'Evita **abusos de poder**.', S1),
    sc('¿Qué derecho colectivo se protege con la acción popular?', ['El derecho a un ambiente sano', 'El derecho al voto individual', 'La herencia familiar', 'El salario de una persona'], 'La acción popular protege **derechos colectivos**.', S1),
    sc('Un estudiante afirma: "Los pueblos indígenas frenan el desarrollo". Un compañero responde que sus territorios conservan bosques y agua para todos. ¿Qué hace el compañero?', ['Presenta otra perspectiva sobre el aporte de los pueblos indígenas', 'Refuerza el prejuicio', 'Cambia de tema', 'Ataca al estudiante'], 'Ofrece **otra perspectiva** con argumentos.', S2),
    sc('¿Qué causa estructural del conflicto armado colombiano aborda el punto 1 del Acuerdo de Paz?', ['La concentración de la tierra y la pobreza rural', 'La música popular', 'El turismo', 'La falta de estadios'], 'La **reforma rural integral**.', S3),
    sc('¿Qué entidad registra y atiende a las víctimas del conflicto armado?', ['La Unidad para las Víctimas', 'La DIAN', 'El Banco de la República', 'La FIFA'], 'La **Unidad para la Atención y Reparación Integral a las Víctimas**.', S1),
    sc('La globalización ha permitido importar alimentos más baratos. ¿Qué efecto podría tener en pequeños productores locales?', ['Mayor competencia que afecta sus ingresos', 'Aumento automático de sus ganancias', 'Desaparición de las importaciones', 'Ninguno'], 'Compiten **en desventaja**.', S3),
    sc('En un debate, alguien dice: "Si no apoyas esta reforma, estás en contra del progreso". ¿Qué error de razonamiento comete?', ['Falso dilema', 'Argumento de datos', 'Analogía válida', 'Ninguno'], 'Reduce todo a **dos opciones**.', S2),
    sc('¿Qué caracteriza a un Estado social de derecho?', ['Somete a todos a la ley y busca garantizar condiciones de vida digna', 'Concentra el poder en el ejército', 'Elimina los derechos sociales', 'No tiene Constitución'], 'Así lo define el **artículo 1**.', S1),
    sc('Una represa genera energía para una región, pero inunda tierras de cultivo. ¿Qué tipo de análisis exige esta situación?', ['Valorar beneficios y costos para distintos actores', 'Considerar solo la energía', 'Considerar solo los cultivos', 'No analizarla'], 'Es un análisis **sistémico**.', S3),
    sc('Una columna dice que los manifestantes son "delincuentes"; otra, que son "ciudadanos que reclaman". ¿Qué muestra la diferencia?', ['Que el lenguaje refleja la postura del autor', 'Que los hechos son distintos', 'Que una columna tiene datos y la otra no', 'Nada relevante'], 'El **léxico** revela posturas.', S2),
    sc('¿Qué fenómeno global explica en parte la llegada de millones de venezolanos a Colombia?', ['Una crisis económica y política en Venezuela', 'Un terremoto en Colombia', 'El fin de la Guerra Fría', 'La Revolución industrial'], 'Es una **migración** por crisis.', S1),
    sc('¿Qué derecho tienen las víctimas según la justicia transicional?', ['Verdad, justicia, reparación y no repetición', 'Venganza', 'Olvido obligatorio', 'Ninguno'], 'Son sus **cuatro derechos**.', S1),
    sc('Un municipio construye una vía sin estudios ambientales y luego se presentan deslizamientos. ¿Qué enseña este caso?', ['Las decisiones públicas deben prever consecuencias en varias dimensiones', 'Las vías siempre causan deslizamientos', 'Los estudios no sirven', 'No hay relación'], 'Pensamiento **sistémico** antes de decidir.', S3),
    sc('¿Qué institución puede investigar disciplinariamente a un alcalde?', ['La Procuraduría', 'El Congreso', 'La Registraduría', 'El Banco de la República'], 'La **Procuraduría**.', S1),
    sc('Un grupo de vecinos reúne firmas para que el concejo discuta la construcción de un parque. ¿Qué derecho ejercen?', ['El derecho a la participación ciudadana', 'El derecho a la propiedad', 'El derecho a la huelga', 'Ninguno'], 'Ejercen la **participación**.', S2),
    tf('Las lenguas de los grupos étnicos son oficiales en sus territorios.', true, 'Lo establece el **artículo 10** de la Constitución.', S1),
    sc('Para comprender la Violencia de mediados del siglo XX, ¿qué fuente aportaría la perspectiva de las víctimas?', ['Testimonios de campesinos desplazados en esa época', 'Un discurso de un líder de partido', 'Un mapa político actual', 'Un comercial de televisión'], 'Los **testimonios** recogen su voz.', S2),
    sc('Si un país depende mucho de exportar un solo producto, ¿qué riesgo enfrenta?', ['Una crisis si cae el precio internacional de ese producto', 'Ningún riesgo', 'Exceso de diversidad económica', 'Aumento seguro del empleo'], 'Es **dependencia económica**.', S3),
  ]),
  ...conClaves('scb-perspectivas', [
    sc('Un alcalde propone instalar cámaras en todo el municipio por seguridad; una organización advierte sobre la privacidad. ¿Qué derechos están en tensión?', ['Seguridad frente a intimidad', 'Educación frente a salud', 'Voto frente a propiedad', 'Trabajo frente a deporte'], 'Es una tensión entre **seguridad e intimidad**.', S2),
    sc('Para un turista, el carnaval de Barranquilla es una fiesta; para un portador de la tradición, es un patrimonio que hay que proteger. ¿Qué muestra esta diferencia?', ['Que un mismo hecho cultural se valora de forma distinta según quién lo vive', 'Que el carnaval no existe', 'Que los turistas tienen razón', 'Que la tradición no importa'], 'Son **perspectivas** distintas.', S2),
    sc('Un empresario dice que una reforma laboral "acabará con el empleo"; un sindicato, que "dignificará el trabajo". ¿Qué debe hacer un ciudadano para formarse una opinión?', ['Contrastar ambas posturas con datos y fuentes independientes', 'Creerle al que hable más fuerte', 'Apoyar al que tenga más seguidores', 'No informarse'], 'Hay que **contrastar** con evidencia.', S2),
    sc('"Los migrantes vienen a vivir de los subsidios". Un estudio muestra que la mayoría trabaja en la informalidad. ¿Qué hace el estudio?', ['Cuestiona una generalización con evidencia', 'Confirma el prejuicio', 'Ataca a los migrantes', 'No tiene relación'], 'Usa **evidencia** frente a un prejuicio.', S2),
    sc('En la discusión sobre el fracking, ¿qué perspectiva enfatizaría la seguridad energética?', ['La de quienes señalan la necesidad de producir gas y petróleo propios', 'La de quienes priorizan el agua subterránea', 'La de los turistas', 'Ninguna'], 'Priorizan la **producción energética**.', S2),
    sc('Una ley prohíbe el uso de pólvora en diciembre. Los fabricantes protestan y los médicos la apoyan. ¿Qué explica la diferencia?', ['Intereses económicos frente a la protección de la salud', 'Que los médicos fabrican pólvora', 'Que la pólvora no causa quemaduras', 'Nada'], 'Son **intereses distintos**.', S2),
  ]),
]

export const SOCIALES_A = A
export const SOCIALES_B = B
