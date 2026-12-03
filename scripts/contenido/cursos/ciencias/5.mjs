import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Célula, sistemas y energía',
  summary: 'La célula, los sistemas circulatorio, nervioso y locomotor, las máquinas simples y las formas y transformaciones de la energía para 5.º.',
  description: 'Un curso para **5.º** que descubre que todo ser vivo está hecho de **células**, explica cómo la sangre recorre el cuerpo y cómo el sistema nervioso lo coordina, y cómo las **máquinas simples** y las distintas formas de **energía** facilitan la vida.',
  c: 'CN-2',
  objectives: ['Reconocer la célula como unidad de los seres vivos.', 'Describir los sistemas circulatorio, nervioso y locomotor.', 'Explicar cómo funcionan las máquinas simples.', 'Identificar formas de energía y sus transformaciones.', 'Diferenciar fuentes de energía renovables y no renovables.'],
  glossary: [['célula', 'Unidad más pequeña de un ser vivo.'], ['neurona', 'Célula del sistema nervioso que transmite mensajes.'], ['palanca', 'Barra rígida que gira sobre un punto de apoyo para mover cargas con menos esfuerzo.'], ['energía renovable', 'Energía de fuentes que no se agotan, como el sol y el viento.']],
  modules: [
    {
      key: 'la-celula',
      title: 'La célula',
      lessons: [
        {
          key: 'unidad-de-la-vida',
          title: 'La unidad de la vida',
          md: `## Todo ser vivo está hecho de células

La **célula** es la unidad más pequeña con vida. Solo se ve con **microscopio**.

- Algunos seres tienen **una sola célula** (unicelulares): bacterias, levaduras.
- Otros tienen **millones** (pluricelulares): plantas, animales, personas.

Partes básicas:
- **Membrana**: la cubre y controla lo que entra y sale.
- **Citoplasma**: líquido donde ocurren las funciones.
- **Núcleo**: guarda la información genética y dirige la célula.`,
          items: [
            sc('¿Qué instrumento se necesita para ver las células?', ['El microscopio', 'El telescopio', 'La brújula'], 'El **microscopio**.'),
            sc('¿Qué parte de la célula guarda la información genética?', ['El núcleo', 'La membrana', 'El citoplasma'], 'El **núcleo**.'),
            sc('¿Qué ser vivo es unicelular?', ['Una bacteria', 'Un perro', 'Un árbol'], 'La **bacteria** tiene una sola célula.'),
            tf('Las personas estamos formadas por millones de células.', true, 'Somos **pluricelulares**.'),
          ],
        },
        {
          key: 'celula-animal-y-vegetal',
          title: 'Célula animal y vegetal',
          md: `## Parecidas, pero distintas

| Célula vegetal | Célula animal |
|---|---|
| Tiene **pared celular** (rígida) | No tiene pared celular |
| Tiene **cloroplastos** (fotosíntesis) | No tiene cloroplastos |
| Forma más regular (rectangular) | Forma variable |

Ambas tienen membrana, citoplasma y núcleo.

Las células se agrupan: **células → tejidos → órganos → sistemas → organismo**.`,
          items: [
            sc('¿Qué estructura tiene la célula vegetal y no la animal?', ['Cloroplastos', 'Núcleo', 'Membrana'], 'Los **cloroplastos** hacen la fotosíntesis.'),
            ord('Ordena los niveles de organización.', ['Célula', 'Tejido', 'Órgano', 'Sistema', 'Organismo'], 'De lo más simple a lo más complejo.'),
            mc('¿Qué tienen en común la célula animal y la vegetal? (marca todas)', ['Membrana', 'Núcleo', 'Citoplasma'], ['Pared celular'], 'La pared celular solo está en la **vegetal**.'),
            tf('La pared celular le da rigidez a la célula vegetal.', true, 'Por eso las plantas se **sostienen**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cuál es la unidad más pequeña de un ser vivo?', ['La célula', 'El órgano', 'El tejido'], 'La **célula**.'),
        sc('¿Qué controla lo que entra y sale de la célula?', ['La membrana', 'El núcleo', 'La pared'], 'La **membrana**.'),
        tf('Un grupo de células parecidas que cumplen una función forma un tejido.', true, 'Así se forman los **tejidos**.'),
      ],
    },
    {
      key: 'sistemas-del-cuerpo',
      title: 'Sistemas del cuerpo',
      lessons: [
        {
          key: 'sistema-circulatorio',
          title: 'El sistema circulatorio',
          md: `## La sangre en movimiento

- El **corazón** es una bomba que impulsa la sangre.
- Las **arterias** llevan sangre con oxígeno desde el corazón al cuerpo.
- Las **venas** regresan la sangre al corazón.
- Los **capilares** son vasos finísimos donde se intercambian sustancias.

La sangre transporta **oxígeno, nutrientes** y **defensas** (glóbulos blancos), y recoge **desechos**.

El ejercicio y una buena alimentación cuidan el corazón.`,
          items: [
            sc('¿Qué órgano bombea la sangre?', ['El corazón', 'El hígado', 'El pulmón'], 'El **corazón**.'),
            sc('¿Qué vasos llevan la sangre desde el corazón al cuerpo?', ['Las arterias', 'Las venas', 'Los nervios'], 'Las **arterias**.'),
            sc('¿Qué células de la sangre nos defienden de las infecciones?', ['Los glóbulos blancos', 'Los glóbulos rojos', 'Las plaquetas'], 'Los **glóbulos blancos**.'),
            tf('La sangre transporta oxígeno y nutrientes.', true, 'Y recoge los **desechos**.'),
          ],
        },
        {
          key: 'nervioso-y-locomotor',
          title: 'Sistemas nervioso y locomotor',
          md: `## Coordinar y moverse

**Sistema nervioso**: el **cerebro**, la **médula espinal** y los **nervios**. Recibe información de los sentidos, la procesa y da órdenes. Sus células son las **neuronas**.

**Sistema locomotor**:
- **Huesos** (206 en el adulto): sostienen y protegen. El cráneo protege el cerebro.
- **Músculos**: mueven los huesos.
- **Articulaciones**: unen los huesos (rodilla, codo).

Un **acto reflejo** (retirar la mano de algo caliente) lo coordina la médula, sin pensar.`,
          items: [
            sc('¿Qué hueso protege el cerebro?', ['El cráneo', 'El fémur', 'La costilla'], 'El **cráneo**.'),
            sc('¿Cómo se llaman las células del sistema nervioso?', ['Neuronas', 'Glóbulos rojos', 'Cloroplastos'], 'Las **neuronas**.'),
            match('Une cada estructura con su función.', [['Músculos', 'mueven los huesos'], ['Articulaciones', 'unen los huesos'], ['Nervios', 'llevan mensajes']], 'Cada estructura tiene su **función**.'),
            tf('Retirar la mano de algo caliente es un acto reflejo.', true, 'Lo coordina la **médula espinal**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué vasos regresan la sangre al corazón?', ['Las venas', 'Las arterias', 'Los tendones'], 'Las **venas**.'),
        sc('¿Cuántos huesos tiene aproximadamente un adulto?', ['206', '50', '1.000'], 'Unos **206**.'),
        tf('El cerebro forma parte del sistema nervioso.', true, 'Es su **centro de control**.'),
      ],
    },
    {
      key: 'maquinas-simples',
      title: 'Fuerzas y máquinas simples',
      lessons: [
        {
          key: 'palancas',
          title: 'La palanca',
          md: `## Mover mucho con poco esfuerzo

Una **palanca** tiene tres partes:
- **Punto de apoyo** (fulcro).
- **Resistencia**: la carga que se mueve.
- **Potencia**: la fuerza que hacemos.

Ejemplos: el **balancín** (apoyo en el centro), la **carretilla** (carga en el medio), las **pinzas** (fuerza en el medio).

> Entre más lejos del apoyo hagas la fuerza, **menos esfuerzo** necesitas.`,
          items: [
            mc('¿Cuáles son partes de una palanca? (marca todas)', ['Punto de apoyo', 'Resistencia', 'Potencia'], ['Rueda dentada'], 'Las palancas tienen **apoyo, resistencia y potencia**.'),
            sc('¿Dónde está el punto de apoyo de un balancín?', ['En el centro', 'En un extremo', 'No tiene'], 'En el **centro**.'),
            sc('Para levantar una roca con una barra, ¿cómo haces menos esfuerzo?', ['Empujando lejos del punto de apoyo', 'Empujando muy cerca del apoyo', 'Sin apoyo'], 'Más distancia al apoyo = **menos esfuerzo**.'),
            tf('Las tijeras funcionan como una palanca.', true, 'Su punto de apoyo es el **tornillo** central.'),
          ],
        },
        {
          key: 'otras-maquinas',
          title: 'Polea, plano inclinado y rueda',
          md: `## Otras máquinas simples

| Máquina | Para qué sirve | Ejemplo |
|---|---|---|
| **Polea** | Cambiar la dirección de la fuerza para subir cargas | sacar agua de un aljibe |
| **Plano inclinado** | Subir cargas con menos esfuerzo, recorriendo más distancia | rampa |
| **Rueda y eje** | Reducir el rozamiento al mover cargas | carretilla, bicicleta |
| **Cuña** | Partir o separar | hacha, cuchillo |
| **Tornillo** | Unir o sujetar | tornillo, tapa de frasco |`,
          items: deParejas((x) => `¿Qué máquina simple es ${x}?`, [['una rampa para subir una silla de ruedas', 'Plano inclinado'], ['el sistema para sacar el balde de un aljibe', 'Polea'], ['el filo de un hacha', 'Cuña'], ['la rueda de una carretilla', 'Rueda y eje']], (x, m) => `Es un ejemplo de **${m.toLowerCase()}**.`),
        },
      ],
      quiz: [
        sc('¿Qué máquina simple permite subir cargas tirando hacia abajo de una cuerda?', ['La polea', 'La cuña', 'El tornillo'], 'La **polea** cambia la dirección de la fuerza.'),
        sc('Una rampa es un…', ['plano inclinado', 'tornillo', 'imán'], '**Plano inclinado**.'),
        tf('Las máquinas simples facilitan el trabajo.', true, 'Permiten hacer **menos esfuerzo**.'),
      ],
    },
    {
      key: 'energia',
      title: 'La energía',
      lessons: [
        {
          key: 'formas-de-energia',
          title: 'Formas y transformaciones',
          md: `## La energía cambia de forma

Formas de energía: **luminosa**, **calórica** (térmica), **eléctrica**, **sonora**, **química** (en los alimentos y combustibles), **mecánica** (movimiento).

La energía **no se crea ni se destruye: se transforma**.

- Un **bombillo**: eléctrica → luminosa + calórica.
- Un **panel solar**: luminosa → eléctrica.
- Al **comer**: química → mecánica (movimiento) + calórica.`,
          items: [
            sc('¿Qué transformación hace un panel solar?', ['Luminosa → eléctrica', 'Eléctrica → sonora', 'Química → luminosa'], 'Convierte la **luz** en **electricidad**.'),
            sc('¿Qué tipo de energía tienen los alimentos?', ['Química', 'Sonora', 'Magnética'], 'Energía **química**.'),
            sc('¿Qué transformación ocurre en un parlante?', ['Eléctrica → sonora', 'Sonora → química', 'Calórica → luminosa'], 'La electricidad se vuelve **sonido**.'),
            tf('La energía no se crea ni se destruye, solo se transforma.', true, 'Es el principio de **conservación de la energía**.'),
          ],
        },
        {
          key: 'fuentes-de-energia',
          title: 'Fuentes renovables y no renovables',
          md: `## ¿Se acaban o no?

- **Renovables** (no se agotan): **solar**, **eólica** (viento), **hidráulica** (agua de los ríos), biomasa.
- **No renovables** (se agotan): **petróleo**, **carbón**, **gas natural**.

En Colombia, la mayor parte de la electricidad viene de **hidroeléctricas**. En **La Guajira** se construyen parques **eólicos** y **solares**.

Ahorrar energía: apagar luces, desconectar aparatos, aprovechar la luz natural.`,
          items: [
            sc('¿Cuál es una fuente de energía renovable?', ['El viento', 'El carbón', 'El petróleo'], 'El **viento** (energía eólica).'),
            sc('¿De dónde viene la mayor parte de la electricidad en Colombia?', ['De hidroeléctricas', 'De energía nuclear', 'De quemar leña'], 'De las **hidroeléctricas**.'),
            mc('¿Cuáles son fuentes no renovables? (marca todas)', ['Petróleo', 'Carbón', 'Gas natural'], ['Energía solar'], 'Los combustibles fósiles **se agotan**.'),
            tf('Apagar las luces que no se usan ayuda a ahorrar energía.', true, 'Es una forma de **consumo responsable**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué transformación ocurre en un bombillo?', ['Eléctrica → luminosa y calórica', 'Luminosa → química', 'Sonora → eléctrica'], 'Da **luz y calor**.'),
        sc('¿Qué departamento tiene parques eólicos?', ['La Guajira', 'Amazonas', 'Vaupés'], 'En **La Guajira** hay mucho viento.'),
        tf('El petróleo es una fuente de energía renovable.', false, 'El petróleo **se agota**: es no renovable.'),
      ],
    },
  ],
  final: [
    sc('¿Qué organelo realiza la fotosíntesis en la célula vegetal?', ['El cloroplasto', 'El núcleo', 'La membrana'], 'El **cloroplasto**.'),
    sc('¿Qué nivel de organización está formado por varios órganos?', ['Sistema', 'Célula', 'Tejido'], 'El **sistema**.'),
    sc('¿Qué transporta la sangre?', ['Oxígeno y nutrientes', 'Solo agua', 'Solo aire'], 'Oxígeno, **nutrientes** y defensas.'),
    sc('¿Qué sistema coordina las funciones del cuerpo?', ['El nervioso', 'El digestivo', 'El locomotor'], 'El **nervioso**.'),
    sc('¿Qué máquina simple es una carretilla?', ['Una palanca con rueda', 'Una polea', 'Un tornillo'], 'Combina **palanca** y **rueda**.'),
    sc('¿Qué máquina simple sirve para partir madera?', ['La cuña', 'La polea', 'La rueda'], 'La **cuña** (hacha).'),
    sc('¿Qué tipo de energía tiene un carro en movimiento?', ['Mecánica', 'Química únicamente', 'Sonora únicamente'], 'Energía de movimiento: **mecánica**.'),
    sc('¿Cuál es una fuente de energía no renovable?', ['El carbón', 'El sol', 'El viento'], 'El **carbón**.'),
    tf('Los músculos mueven los huesos.', true, 'Trabajan junto con las **articulaciones**.'),
    mc('¿Cuáles son fuentes de energía renovable? (marca todas)', ['Solar', 'Eólica', 'Hidráulica'], ['Petróleo'], 'Sol, viento y agua **no se agotan**.'),
  ],
}
