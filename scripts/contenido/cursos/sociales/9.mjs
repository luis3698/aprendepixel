import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Siglo XX: mundo y Colombia',
  summary: 'Guerras mundiales y Guerra Fría, Colombia en el siglo XX (la Violencia y el Frente Nacional), economía básica, Estado social de derecho y ambiente para 9.º.',
  description: 'Un curso para **9.º** que recorre el **siglo XX**: las guerras mundiales y la Guerra Fría, y en Colombia la **Violencia**, el **Frente Nacional** y el camino a la Constitución de 1991. Además introduce conceptos de **economía** y la relación entre sociedad y ambiente.',
  c: 'SC-2',
  objectives: ['Explicar causas y consecuencias de las guerras mundiales.', 'Analizar la Guerra Fría y su impacto en América Latina.', 'Comprender la Violencia y el Frente Nacional en Colombia.', 'Usar conceptos básicos de economía.', 'Relacionar el Estado social de derecho con la protección del ambiente.'],
  glossary: [['Guerra Fría', 'Enfrentamiento político, económico e ideológico entre Estados Unidos y la Unión Soviética (1947–1991).'], ['Frente Nacional', 'Acuerdo (1958–1974) en el que liberales y conservadores se turnaron la presidencia.'], ['inflación', 'Aumento generalizado y sostenido de los precios.'], ['Estado social de derecho', 'Estado que se somete a la ley y busca garantizar condiciones de vida digna.']],
  modules: [
    {
      key: 'guerras-mundiales',
      title: 'Las guerras mundiales',
      lessons: [
        {
          key: 'primera-guerra-mundial',
          title: 'La Primera Guerra Mundial',
          md: `## La Gran Guerra (1914–1918)

**Causas**: rivalidades **imperialistas**, carrera armamentista, **nacionalismos** y alianzas militares. El detonante fue el asesinato del archiduque **Francisco Fernando** en Sarajevo (1914).

**Bandos**: Triple Entente (Francia, Reino Unido, Rusia) contra Potencias Centrales (Alemania, Austria-Hungría).

**Consecuencias**: millones de muertos, caída de imperios, **Tratado de Versalles** (1919) que castigó duramente a Alemania, y creación de la **Sociedad de Naciones**.`,
          items: [
            sc('¿Qué hecho detonó la Primera Guerra Mundial?', ['El asesinato del archiduque Francisco Fernando', 'La caída del Muro de Berlín', 'El ataque a Pearl Harbor'], 'Fue asesinado en **Sarajevo** en 1914.'),
            sc('¿Qué tratado puso fin a la Primera Guerra Mundial y castigó a Alemania?', ['El Tratado de Versalles', 'El Tratado de Tordesillas', 'El Tratado de Rionegro'], 'El **Tratado de Versalles** (1919).'),
            mc('¿Cuáles fueron causas de la Primera Guerra Mundial? (marca todas)', ['Rivalidades imperialistas', 'Nacionalismos', 'Carrera armamentista'], ['La invención de internet'], 'Internet es muy **posterior**.'),
            tf('La Sociedad de Naciones fue creada después de la Primera Guerra Mundial.', true, 'Fue el antecedente de la **ONU**.'),
          ],
        },
        {
          key: 'segunda-guerra-mundial',
          title: 'La Segunda Guerra Mundial',
          md: `## El conflicto más destructivo (1939–1945)

**Causas**: crisis económica de **1929**, ascenso de los **totalitarismos** (nazismo de Hitler, fascismo de Mussolini), el resentimiento por Versalles y la invasión alemana de **Polonia** (1939).

**Bandos**: Aliados (Reino Unido, Francia, URSS, Estados Unidos) contra el Eje (Alemania, Italia, Japón).

**Hechos**: el **Holocausto** (genocidio de cerca de seis millones de judíos y de otros grupos), las bombas atómicas sobre **Hiroshima y Nagasaki** (1945).

**Consecuencias**: más de 60 millones de muertos, creación de la **ONU** (1945) y la **Declaración Universal de los Derechos Humanos** (1948).`,
          items: [
            sc('¿Qué hecho inició la Segunda Guerra Mundial en 1939?', ['La invasión alemana de Polonia', 'El asesinato de Francisco Fernando', 'La Revolución rusa'], 'Alemania **invadió Polonia**.'),
            sc('¿Qué fue el Holocausto?', ['El genocidio de millones de judíos y otros grupos por el régimen nazi', 'Una batalla naval', 'Un tratado de paz'], 'Fue un **genocidio**.'),
            sc('¿Qué organización se creó en 1945?', ['La ONU', 'La Sociedad de Naciones', 'La OTAN únicamente'], 'La **ONU**.'),
            match('Une cada país con su líder durante la Segunda Guerra Mundial.', [['Alemania', 'Adolf Hitler'], ['Italia', 'Benito Mussolini'], ['Reino Unido', 'Winston Churchill']], 'Alemania e Italia formaban el **Eje**; el Reino Unido estaba con los **Aliados**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué crisis económica favoreció el ascenso de los totalitarismos?', ['La Gran Depresión de 1929', 'La crisis de 2008', 'La crisis del petróleo de 1973'], 'La **crisis de 1929**.'),
        sc('¿Quién lideró el nazismo en Alemania?', ['Adolf Hitler', 'Benito Mussolini', 'Winston Churchill'], '**Adolf Hitler**.'),
        sc('¿En qué ciudades se lanzaron bombas atómicas en 1945?', ['Hiroshima y Nagasaki', 'Berlín y Roma', 'Londres y París'], '**Hiroshima y Nagasaki**.'),
        tf('La Segunda Guerra Mundial causó más muertes que la Primera.', true, 'Más de **60 millones** de muertos.'),
        sc('¿Qué documento se aprobó en 1948 como respuesta a los horrores de la guerra?', ['La Declaración Universal de los Derechos Humanos', 'El Tratado de Versalles', 'El Código de Hammurabi'], 'La **Declaración Universal de los Derechos Humanos**.'),
      ],
    },
    {
      key: 'guerra-fria',
      title: 'La Guerra Fría',
      lessons: [
        {
          key: 'dos-bloques',
          title: 'Dos bloques enfrentados',
          md: `## Capitalismo vs. comunismo (1947–1991)

| Bloque occidental | Bloque oriental |
|---|---|
| Estados Unidos | Unión Soviética (URSS) |
| Capitalismo y democracia liberal | Comunismo y partido único |
| OTAN | Pacto de Varsovia |

No hubo guerra directa entre las potencias, pero sí **carrera armamentista** (nuclear), **carrera espacial** y guerras en otros países (Corea, Vietnam).

Símbolo: el **Muro de Berlín** (1961–1989). La URSS se disolvió en **1991**.`,
          items: [
            sc('¿Qué potencias encabezaron la Guerra Fría?', ['Estados Unidos y la Unión Soviética', 'Francia e Inglaterra', 'China y Japón'], '**Estados Unidos y la URSS**.'),
            sc('¿Qué símbolo de la Guerra Fría cayó en 1989?', ['El Muro de Berlín', 'La Bastilla', 'Las Torres Gemelas'], 'El **Muro de Berlín**.'),
            sc('¿Por qué se llamó "fría"?', ['Porque las superpotencias no se enfrentaron directamente en guerra', 'Porque ocurrió en invierno', 'Porque fue en la Antártida'], 'No hubo **enfrentamiento directo**.'),
            tf('La Unión Soviética se disolvió en 1991.', true, 'Así terminó la **Guerra Fría**.'),
          ],
        },
        {
          key: 'america-latina-guerra-fria',
          title: 'América Latina en la Guerra Fría',
          md: `## Revoluciones y dictaduras

- **Revolución cubana** (1959): Fidel Castro instaura un gobierno socialista aliado de la URSS.
- **Crisis de los misiles** (1962): el mundo al borde de una guerra nuclear.
- **Dictaduras militares** en Chile, Argentina, Brasil, Uruguay (años 60–80), con graves violaciones de derechos humanos.
- Surgimiento de **guerrillas** inspiradas en la Revolución cubana, también en Colombia (FARC y ELN en 1964–1965).`,
          items: [
            sc('¿Qué revolución de 1959 instauró un gobierno socialista en América?', ['La Revolución cubana', 'La Revolución francesa', 'La Revolución industrial'], 'La **Revolución cubana**.'),
            sc('¿Qué crisis de 1962 llevó al mundo al borde de una guerra nuclear?', ['La crisis de los misiles en Cuba', 'La crisis de 1929', 'La peste negra'], 'La **crisis de los misiles**.'),
            mc('¿En qué países hubo dictaduras militares durante la Guerra Fría? (marca todos)', ['Chile', 'Argentina', 'Brasil'], ['Canadá'], 'Canadá **no** tuvo dictadura militar.'),
            tf('Las guerrillas colombianas FARC y ELN surgieron en los años sesenta.', true, 'En **1964–1965**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué alianza militar encabezaba Estados Unidos?', ['La OTAN', 'El Pacto de Varsovia', 'La Triple Entente'], 'La **OTAN**.'),
        sc('¿Qué sistema económico defendía la URSS?', ['Comunismo', 'Capitalismo', 'Feudalismo'], 'El **comunismo**.'),
        sc('¿Quién lideró la Revolución cubana?', ['Fidel Castro', 'Simón Bolívar', 'Augusto Pinochet'], '**Fidel Castro**.'),
        tf('Durante la Guerra Fría hubo una carrera espacial entre las superpotencias.', true, 'Culminó con la llegada a la **Luna** en 1969.'),
        sc('¿Qué periodo abarcó la Guerra Fría?', ['1947–1991', '1914–1918', '1810–1819'], '**1947–1991**.'),
      ],
    },
    {
      key: 'colombia-siglo-xx',
      title: 'Colombia en el siglo XX',
      lessons: [
        {
          key: 'la-violencia',
          title: 'La Violencia',
          md: `## Una época de dolor (1946–1958)

- **9 de abril de 1948**: asesinato del líder liberal **Jorge Eliécer Gaitán** en Bogotá → **el Bogotazo**: disturbios, incendios y cientos de muertos.
- Se agudizó la **Violencia** bipartidista: enfrentamientos entre liberales y conservadores, sobre todo en el campo, con unos **200.000 muertos** y miles de desplazados.
- **1953**: golpe militar del general **Gustavo Rojas Pinilla**.
- En 1954, bajo su gobierno, se reconoció el **voto femenino**, que las mujeres ejercieron por primera vez en el plebiscito de 1957.`,
          items: [
            sc('¿Qué hecho desató el Bogotazo en 1948?', ['El asesinato de Jorge Eliécer Gaitán', 'La separación de Panamá', 'La Batalla de Boyacá'], 'El asesinato de **Gaitán**.'),
            sc('¿Quiénes se enfrentaron en la Violencia?', ['Liberales y conservadores', 'Colombia y Perú', 'Españoles y criollos'], 'Fue una violencia **bipartidista**.'),
            sc('¿Quién dio un golpe militar en 1953?', ['Gustavo Rojas Pinilla', 'Rafael Núñez', 'Alberto Lleras Camargo'], '**Gustavo Rojas Pinilla**.'),
            tf('Las mujeres colombianas votaron por primera vez en el plebiscito de 1957.', true, 'Tras el reconocimiento del **voto femenino** en 1954.'),
          ],
        },
        {
          key: 'frente-nacional',
          title: 'El Frente Nacional',
          md: `## Paz entre partidos… para pocos (1958–1974)

Para terminar la Violencia, liberales y conservadores firmaron el **Frente Nacional**:

- Se **alternaron** la presidencia cada cuatro años.
- Se **repartieron** por mitades los cargos públicos.

**Logros**: redujo la violencia bipartidista.
**Críticas**: **excluyó** a otras fuerzas políticas, lo que contribuyó al surgimiento de guerrillas y de movimientos de oposición.

Después vinieron el **narcotráfico**, el conflicto armado y, en **1991**, una nueva Constitución.`,
          items: [
            sc('¿Qué acordaron liberales y conservadores en el Frente Nacional?', ['Alternarse la presidencia y repartirse los cargos', 'Disolver los partidos', 'Unirse a Venezuela'], '**Alternancia y paridad**.'),
            sc('¿Cuál fue una crítica al Frente Nacional?', ['Excluyó a otras fuerzas políticas', 'Aumentó la violencia bipartidista', 'Creó la Gran Colombia'], 'Cerró espacios a **otras fuerzas**.'),
            ord('Ordena estos hechos.', ['Bogotazo (1948)', 'Gobierno de Rojas Pinilla (1953)', 'Frente Nacional (1958)', 'Constitución de 1991'], 'Ese es el orden **cronológico**.'),
            tf('El Frente Nacional duró de 1958 a 1974.', true, 'Fueron **cuatro gobiernos**.'),
          ],
        },
      ],
      quiz: [
        sc('¿En qué fecha fue asesinado Gaitán?', ['9 de abril de 1948', '20 de julio de 1810', '7 de agosto de 1819'], 'El **9 de abril de 1948**.'),
        sc('¿Qué periodo de violencia bipartidista vivió Colombia a mediados del siglo XX?', ['La Violencia', 'La Patria Boba', 'La Regeneración'], 'La **Violencia**.'),
        sc('¿Qué mecanismo puso fin a la Violencia bipartidista?', ['El Frente Nacional', 'La Gran Colombia', 'La Reconquista'], 'El **Frente Nacional**.'),
        tf('El Frente Nacional permitió la participación de todos los partidos políticos.', false, 'Solo incluyó a **liberales y conservadores**.'),
        sc('¿Qué nueva Constitución adoptó Colombia en 1991?', ['Una que define al país como Estado social de derecho', 'Una monarquía', 'Una federación con Panamá'], 'El **Estado social de derecho**.'),
      ],
    },
    {
      key: 'economia',
      title: 'Economía básica',
      lessons: [
        {
          key: 'oferta-y-demanda',
          title: 'Oferta y demanda',
          md: `## ¿Cómo se forman los precios?

- **Demanda**: cuánto quieren comprar los consumidores. Si el precio **sube**, la demanda suele **bajar**.
- **Oferta**: cuánto quieren vender los productores. Si el precio **sube**, la oferta suele **subir**.
- El **precio de equilibrio** está donde se cruzan.

Ejemplo: si una helada daña los cultivos de papa, **baja la oferta** y el precio de la papa **sube**.`,
          items: [
            sc('Una helada daña las cosechas de papa. ¿Qué pasa con su precio?', ['Sube, porque baja la oferta', 'Baja, porque sube la oferta', 'No cambia'], 'Menos oferta → **precio más alto**.'),
            sc('Si el precio de un producto sube, ¿qué suele pasar con la demanda?', ['Baja', 'Sube', 'Se duplica'], 'La gente **compra menos**.'),
            sc('¿Dónde se forma el precio de equilibrio?', ['Donde se igualan la oferta y la demanda', 'Donde el gobierno quiera', 'Donde el vendedor diga'], 'En el **cruce** de oferta y demanda.'),
            tf('Si muchos productores llevan mangos al mercado al mismo tiempo, el precio del mango tiende a bajar.', true, 'Aumenta la **oferta**.'),
          ],
        },
        {
          key: 'indicadores-economicos',
          title: 'Inflación, PIB y desempleo',
          md: `## Medir la economía

- **PIB** (producto interno bruto): valor de todos los bienes y servicios producidos en un país en un año.
- **Inflación**: aumento general de los precios. Con inflación alta, el dinero **compra menos**.
- **Desempleo**: porcentaje de personas que buscan trabajo y no lo encuentran.

En Colombia, el **DANE** mide la inflación (con el IPC) y el desempleo; el **Banco de la República** controla la inflación con la tasa de interés.`,
          items: [
            sc('¿Qué mide el PIB?', ['El valor de los bienes y servicios producidos en un país', 'El número de habitantes', 'La cantidad de ríos'], 'Mide la **producción** del país.'),
            sc('¿Qué efecto tiene una inflación alta?', ['El dinero compra menos', 'Todo se vuelve más barato', 'Desaparecen los impuestos'], 'Se pierde **poder adquisitivo**.'),
            sc('¿Qué entidad controla la inflación en Colombia?', ['El Banco de la República', 'La Registraduría', 'El ICBF'], 'El **Banco de la República**.'),
            match('Une cada indicador con lo que mide.', [['Inflación', 'aumento general de precios'], ['Desempleo', 'personas que buscan trabajo sin encontrarlo'], ['PIB', 'producción total del país']], 'Indicadores **económicos** básicos.'),
          ],
        },
      ],
      quiz: [
        sc('Si sube mucho la demanda de un producto y la oferta no cambia, el precio…', ['sube', 'baja', 'desaparece'], 'Más demanda → **precio más alto**.'),
        sc('¿Qué entidad mide el desempleo en Colombia?', ['El DANE', 'La Corte Constitucional', 'La Defensoría'], 'El **DANE**.'),
        tf('La inflación es el aumento general y sostenido de los precios.', true, 'Así se define.'),
        sc('¿Qué sector de la economía produce materias primas?', ['Primario', 'Terciario', 'Cuaternario'], 'El sector **primario**.'),
        sc('¿Qué pasa con el poder de compra si los salarios suben menos que la inflación?', ['Disminuye', 'Aumenta', 'No cambia'], 'El salario **alcanza para menos**.'),
      ],
    },
    {
      key: 'estado-y-ambiente',
      title: 'Estado social de derecho y ambiente',
      lessons: [
        {
          key: 'estado-social-de-derecho',
          title: 'Estado social de derecho',
          md: `## Más que cumplir la ley

El artículo 1 de la Constitución de 1991 define a Colombia como un **Estado social de derecho**:

- **Estado de derecho**: todos, incluidos los gobernantes, están sometidos a la **ley**.
- **Social**: el Estado debe garantizar **condiciones de vida digna** (salud, educación, vivienda, trabajo), especialmente a los más vulnerables.

Principios: **dignidad humana**, trabajo, solidaridad y prevalencia del interés general.`,
          items: [
            sc('¿Qué artículo de la Constitución define a Colombia como Estado social de derecho?', ['El artículo 1', 'El artículo 103', 'El artículo 86'], 'El **artículo 1**.'),
            sc('¿Qué significa "estado de derecho"?', ['Todos, incluidos los gobernantes, están sometidos a la ley', 'El presidente está por encima de la ley', 'No hay leyes'], 'Nadie está **por encima de la ley**.'),
            sc('¿Qué agrega el carácter "social" del Estado?', ['El deber de garantizar condiciones de vida digna', 'Que solo hay redes sociales', 'Que no se pagan impuestos'], 'Garantizar **vida digna**.'),
            tf('La dignidad humana es un principio fundamental de la Constitución de 1991.', true, 'Es la **base** de todos los derechos.'),
          ],
        },
        {
          key: 'ambiente-y-desarrollo',
          title: 'Ambiente y desarrollo sostenible',
          md: `## Una "Constitución ecológica"

La Constitución de 1991 reconoce el **derecho a un ambiente sano** (art. 79) y el deber de proteger la diversidad.

**Desarrollo sostenible**: satisfacer las necesidades de hoy **sin comprometer** las de las futuras generaciones.

Problemas ambientales en Colombia:
- **Deforestación**, sobre todo en la Amazonía (ganadería, cultivos ilícitos, acaparamiento de tierras).
- **Minería ilegal** y contaminación de ríos con mercurio.
- **Cambio climático**: deshielo de los glaciares.

En 2018, la Corte Suprema reconoció a la **Amazonía colombiana como sujeto de derechos**.`,
          items: [
            sc('¿Qué es el desarrollo sostenible?', ['Satisfacer las necesidades actuales sin comprometer las de las futuras generaciones', 'Producir lo máximo sin importar el ambiente', 'Detener toda actividad económica'], 'Esa es la **definición clásica**.'),
            sc('¿Qué región colombiana fue reconocida como sujeto de derechos en 2018?', ['La Amazonía', 'La Orinoquía', 'La región Andina'], 'La **Amazonía**.'),
            mc('¿Cuáles son causas de deforestación en la Amazonía? (marca todas)', ['Ganadería extensiva', 'Acaparamiento de tierras'], ['El aumento de lluvias'], 'Las lluvias no causan deforestación.'),
            tf('La Constitución de 1991 reconoce el derecho a un ambiente sano.', true, 'Está en el **artículo 79**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué principio prioriza el bienestar colectivo sobre intereses particulares?', ['La prevalencia del interés general', 'El absolutismo', 'El feudalismo'], 'La **prevalencia del interés general**.'),
        sc('¿Qué sustancia contamina los ríos por la minería ilegal de oro?', ['El mercurio', 'El oxígeno', 'La sal'], 'El **mercurio**.'),
        tf('El cambio climático está reduciendo los glaciares de Colombia.', true, 'Colombia ha perdido gran parte de sus **glaciares**.'),
        sc('¿Por qué a la Constitución de 1991 se le llama "ecológica"?', ['Porque incluye muchos derechos y deberes ambientales', 'Porque se imprimió en papel reciclado', 'Porque prohíbe las ciudades'], 'Incluye **derechos y deberes ambientales**.'),
        sc('¿Qué artículo reconoce el derecho a un ambiente sano?', ['El 79', 'El 1', 'El 13'], 'El **artículo 79**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué tratado castigó a Alemania después de la Primera Guerra Mundial?', ['El Tratado de Versalles', 'El Tratado de Tordesillas', 'El Acuerdo de Paz de 2016'], 'El **Tratado de Versalles**.'),
    sc('¿Qué régimen lideró Hitler?', ['El nazismo', 'El comunismo soviético', 'La democracia liberal'], 'El **nazismo**.'),
    sc('¿Qué organización internacional se creó en 1945?', ['La ONU', 'La Sociedad de Naciones', 'El Pacto de Varsovia'], 'La **ONU**.'),
    sc('¿Qué símbolo de la división de Europa cayó en 1989?', ['El Muro de Berlín', 'La Torre Eiffel', 'El Coliseo'], 'El **Muro de Berlín**.'),
    sc('¿Qué país de América tuvo una revolución socialista en 1959?', ['Cuba', 'México', 'Chile'], '**Cuba**.'),
    sc('¿Qué hecho de 1948 se conoce como el Bogotazo?', ['Los disturbios tras el asesinato de Gaitán', 'La fundación de Bogotá', 'Un terremoto'], 'Tras el asesinato de **Gaitán**.'),
    sc('¿Qué excluyó el Frente Nacional?', ['A las fuerzas políticas distintas de liberales y conservadores', 'A los liberales', 'A los conservadores'], 'Excluyó a **otras fuerzas**.'),
    sc('Si baja mucho la oferta de café en el mundo, el precio del café…', ['sube', 'baja', 'desaparece'], 'Menos oferta → **mayor precio**.'),
    sc('¿Qué mide la inflación?', ['El aumento general de los precios', 'El número de habitantes', 'La producción de petróleo'], 'El **aumento de precios**.'),
    sc('¿Qué define el artículo 1 de la Constitución?', ['Que Colombia es un Estado social de derecho', 'El himno nacional', 'Los colores de la bandera'], 'El **Estado social de derecho**.'),
    tf('El desarrollo sostenible busca equilibrar economía, sociedad y ambiente.', true, 'Pensando en las **futuras generaciones**.'),
    mc('¿Qué hechos ocurrieron en Colombia en el siglo XX? (marca todos)', ['El Bogotazo', 'El Frente Nacional', 'El reconocimiento del voto femenino'], ['La Batalla de Boyacá'], 'La Batalla de Boyacá fue en **1819**.'),
    match('Une cada periodo con sus fechas.', [['Primera Guerra Mundial', '1914–1918'], ['Segunda Guerra Mundial', '1939–1945'], ['Frente Nacional', '1958–1974']], 'Fechas clave del **siglo XX**.'),
    ord('Ordena estos hechos.', ['Primera Guerra Mundial', 'Crisis de 1929', 'Segunda Guerra Mundial', 'Caída del Muro de Berlín'], 'Ese es el orden **cronológico**.'),
  ],
}
