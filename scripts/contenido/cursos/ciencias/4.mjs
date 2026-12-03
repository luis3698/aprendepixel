import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Ecosistemas, cuerpo humano y energía',
  summary: 'Ecosistemas y cadenas alimentarias, sistemas digestivo y respiratorio, cambios de la materia, circuitos eléctricos y movimientos de la Tierra y la Luna para 4.º.',
  description: 'Un curso para **4.º** que estudia cómo se relacionan los seres vivos en los **ecosistemas**, cómo funcionan la **digestión** y la **respiración**, cómo cambia la materia, cómo se arma un **circuito eléctrico** y cómo se mueven la Tierra y la Luna.',
  c: 'CN-2',
  objectives: ['Construir cadenas alimentarias con productores y consumidores.', 'Describir los sistemas digestivo y respiratorio.', 'Diferenciar cambios físicos y químicos.', 'Armar y explicar un circuito eléctrico sencillo.', 'Relacionar los movimientos de la Tierra con el día, la noche y las fases de la Luna.'],
  glossary: [['ecosistema', 'Conjunto de seres vivos y el medio físico donde viven y se relacionan.'], ['productor', 'Ser vivo que fabrica su propio alimento (plantas).'], ['digestión', 'Proceso que transforma los alimentos en nutrientes.'], ['circuito', 'Camino cerrado por el que circula la corriente eléctrica.']],
  modules: [
    {
      key: 'ecosistemas',
      title: 'Ecosistemas',
      lessons: [
        {
          key: 'cadenas-alimentarias',
          title: 'Cadenas alimentarias',
          md: `## ¿Quién se come a quién?

En un ecosistema la energía pasa de un ser vivo a otro:

1. **Productores**: plantas (fabrican su alimento con el sol).
2. **Consumidores primarios**: herbívoros (comen plantas).
3. **Consumidores secundarios**: carnívoros (comen herbívoros).
4. **Descomponedores**: hongos y bacterias (descomponen restos y devuelven nutrientes al suelo).

Ejemplo: **pasto → saltamontes → rana → serpiente**.`,
          items: [
            ord('Ordena la cadena alimentaria.', ['Pasto', 'Saltamontes', 'Rana', 'Serpiente'], 'La energía va del **productor** a los consumidores.'),
            sc('¿Qué ser vivo es un productor?', ['Una planta', 'Un jaguar', 'Un hongo'], 'Las plantas **producen** su alimento.'),
            sc('¿Qué hacen los descomponedores?', ['Descomponen restos y devuelven nutrientes al suelo', 'Fabrican azúcar con el sol', 'Cazan herbívoros'], 'Reciclan la **materia**.'),
          ],
        },
        {
          key: 'equilibrio-del-ecosistema',
          title: 'Equilibrio y factores del ecosistema',
          md: `## Vivos y no vivos

Un ecosistema tiene:
- **Factores bióticos** (vivos): plantas, animales, hongos, bacterias.
- **Factores abióticos** (no vivos): agua, luz, suelo, temperatura, aire.

Si desaparece un eslabón, todo cambia: si se cazan las serpientes, aumentan los ratones y se comen las cosechas.

Colombia tiene ecosistemas muy diversos: páramos, manglares, selvas, sabanas, arrecifes de coral.`,
          items: [
            match('Clasifica cada factor del ecosistema.', [['Luz del sol', 'abiótico'], ['Árbol', 'biótico']], 'Lo vivo es **biótico**; lo no vivo, **abiótico**.'),
            sc('Si desaparecen las serpientes de un cultivo, ¿qué puede pasar?', ['Aumentan los ratones', 'Aumentan las serpientes', 'No pasa nada'], 'Sin depredadores, los **ratones aumentan**.'),
            tf('La temperatura es un factor abiótico.', true, 'No es un ser vivo: es **abiótico**.'),
          ],
        },
      ],
      quiz: [
        sc('En la cadena "hierba → conejo → zorro", ¿qué es el conejo?', ['Consumidor primario', 'Productor', 'Descomponedor'], 'Come plantas: **consumidor primario**.'),
        sc('¿Cuál es un factor biótico?', ['Un hongo', 'El agua', 'La luz'], 'El hongo es un **ser vivo**.'),
        tf('Los hongos son descomponedores.', true, 'Descomponen la **materia orgánica**.'),
        sc('¿Qué ecosistema crece en las costas entre el mar y la tierra?', ['El manglar', 'El páramo', 'El desierto'], 'El **manglar**.'),
      ],
    },
    {
      key: 'cuerpo-humano',
      title: 'El cuerpo humano',
      lessons: [
        {
          key: 'sistema-digestivo',
          title: 'El sistema digestivo',
          md: `## El viaje de los alimentos

1. **Boca**: los dientes trituran y la saliva empieza la digestión.
2. **Esófago**: lleva el alimento al estómago.
3. **Estómago**: los jugos gástricos lo descomponen.
4. **Intestino delgado**: se absorben los **nutrientes** a la sangre.
5. **Intestino grueso**: se absorbe el agua y se forman las heces.

Una **alimentación balanceada** incluye frutas, verduras, cereales, proteínas y agua.`,
          items: [
            ord('Ordena el recorrido de los alimentos.', ['Boca', 'Esófago', 'Estómago', 'Intestino delgado', 'Intestino grueso'], 'Así viajan los alimentos por el **sistema digestivo**.'),
            sc('¿Dónde se absorben la mayoría de los nutrientes?', ['En el intestino delgado', 'En la boca', 'En el esófago'], 'En el **intestino delgado**.'),
            sc('¿Qué empieza a digerir los alimentos en la boca?', ['La saliva', 'La sangre', 'El aire'], 'La **saliva**.'),
          ],
        },
        {
          key: 'sistema-respiratorio',
          title: 'El sistema respiratorio',
          md: `## El camino del aire

El aire entra por la **nariz**, pasa por la **faringe**, la **laringe** y la **tráquea**, y llega a los **pulmones**.

En los pulmones, el **oxígeno** pasa a la sangre y el **dióxido de carbono** sale con el aire que exhalamos.

- **Inhalar**: tomar aire (el diafragma baja y los pulmones se llenan).
- **Exhalar**: sacar el aire.

El humo del cigarrillo y el aire contaminado dañan los pulmones.`,
          items: [
            sc('¿A qué órganos llega el aire que respiramos?', ['A los pulmones', 'Al estómago', 'Al corazón directamente'], 'A los **pulmones**.'),
            sc('¿Qué gas sale del cuerpo al exhalar?', ['Dióxido de carbono', 'Oxígeno puro', 'Vapor de sal'], 'Exhalamos **dióxido de carbono**.'),
            match('Une cada sistema con su función.', [['Digestivo', 'transformar los alimentos en nutrientes'], ['Respiratorio', 'tomar oxígeno y expulsar dióxido de carbono']], 'Cada sistema tiene su **función**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué órgano produce jugos gástricos?', ['El estómago', 'Los pulmones', 'La tráquea'], 'El **estómago**.'),
        sc('¿Qué músculo ayuda a respirar?', ['El diafragma', 'El bíceps', 'El corazón'], 'El **diafragma**.'),
        tf('El humo del cigarrillo daña los pulmones.', true, 'Por eso **no se debe fumar**.'),
        sc('¿Qué incluye una alimentación balanceada?', ['Frutas, verduras, cereales, proteínas y agua', 'Solo dulces', 'Solo gaseosas'], 'Variedad de **grupos de alimentos**.'),
      ],
    },
    {
      key: 'materia-y-cambios',
      title: 'La materia y sus cambios',
      lessons: [
        {
          key: 'cambios-de-estado',
          title: 'Cambios de estado',
          md: `## Calor y frío

| Cambio | De → A | Ejemplo |
|---|---|---|
| **Fusión** | sólido → líquido | el hielo se derrite |
| **Solidificación** | líquido → sólido | el agua se congela |
| **Evaporación** | líquido → gas | la ropa mojada se seca |
| **Condensación** | gas → líquido | gotas en un vaso frío |

Los cambios de estado son **cambios físicos**: la sustancia sigue siendo la misma (el hielo y el vapor siguen siendo agua).`,
          items: deParejas((x) => `¿Cómo se llama el cambio en que ${x}?`, [['el hielo se derrite', 'Fusión'], ['se forman gotas de agua en la parte de afuera de un vaso frío', 'Condensación'], ['la ropa mojada se seca al sol', 'Evaporación']], (x, c) => `Es la **${c.toLowerCase()}**.`),
        },
        {
          key: 'fisicos-y-quimicos',
          title: 'Cambios físicos y químicos',
          md: `## ¿Se forma algo nuevo?

- **Cambio físico**: la sustancia **no cambia** su naturaleza. Romper un papel, derretir hielo, disolver azúcar.
- **Cambio químico**: se forma una **sustancia nueva**. Quemar madera (ceniza y humo), cocinar un huevo, oxidar un clavo, fermentar la fruta.

Pistas de cambio químico: cambio de color, olor, liberación de gas o de calor, y que **no se puede devolver** fácilmente.`,
          items: [
            sc('¿Cuál es un cambio químico?', ['Quemar papel', 'Romper papel', 'Doblar papel'], 'Al quemarlo se forman **ceniza y humo**.'),
            sc('¿Cuál es un cambio físico?', ['Derretir chocolate', 'Cocinar un huevo', 'Oxidar un clavo'], 'El chocolate sigue siendo chocolate: **físico**.'),
            tf('Cuando un clavo se oxida, se forma una sustancia nueva.', true, 'La **herrumbre** es una sustancia nueva.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué cambio de estado ocurre cuando el agua se congela?', ['Solidificación', 'Fusión', 'Evaporación'], 'Líquido → sólido: **solidificación**.'),
        sc('Cocinar una arepa es un cambio…', ['químico', 'físico', 'de estado'], 'Se forman **sustancias nuevas**.'),
        tf('Los cambios de estado son cambios químicos.', false, 'Son cambios **físicos**: la sustancia es la misma.'),
        sc('¿Qué pista indica un cambio químico?', ['Cambio de color y olor con formación de una sustancia nueva', 'Que el objeto se doble', 'Que se corte en pedazos'], 'Indica una **sustancia nueva**.'),
      ],
    },
    {
      key: 'electricidad-y-tierra',
      title: 'Electricidad y movimientos de la Tierra',
      lessons: [
        {
          key: 'circuitos',
          title: 'Circuitos eléctricos',
          md: `## Un camino cerrado

Para que un bombillo prenda se necesita un **circuito cerrado**:

1. **Fuente** de energía: una pila o batería.
2. **Cables** (conductores).
3. **Receptor**: el bombillo.
4. **Interruptor**: abre o cierra el circuito.

- **Conductores** (dejan pasar la electricidad): cobre, hierro, aluminio.
- **Aislantes** (no la dejan pasar): plástico, madera, caucho, vidrio.

> ¡Nunca metas objetos en los enchufes!`,
          items: [
            sc('¿Qué pasa si el circuito está abierto?', ['El bombillo no prende', 'El bombillo brilla más', 'La pila se carga'], 'Sin camino cerrado, **no pasa la corriente**.'),
            mc('¿Cuáles materiales son conductores? (marca todos)', ['Cobre', 'Aluminio'], ['Plástico', 'Madera seca'], 'Los **metales** conducen la electricidad.'),
            sc('¿Por qué los cables se recubren con plástico?', ['Porque el plástico es aislante y nos protege', 'Para que brillen', 'Para que conduzcan mejor'], 'El plástico es **aislante**.'),
          ],
        },
        {
          key: 'tierra-y-luna',
          title: 'La Tierra y la Luna',
          md: `## Movimientos y fases

- La **rotación** de la Tierra (24 horas) produce el **día y la noche**.
- La **traslación** alrededor del Sol dura **365 días**.
- La **Luna** gira alrededor de la Tierra en unos **28 días**.

**Fases de la Luna** (según cuánto de su cara iluminada vemos): luna nueva → cuarto creciente → luna llena → cuarto menguante.

Los **eclipses** ocurren cuando la Tierra, el Sol y la Luna se alinean.`,
          items: [
            sc('¿Qué produce el día y la noche?', ['La rotación de la Tierra', 'La traslación de la Luna', 'Los eclipses'], 'La **rotación**.'),
            ord('Ordena las fases de la Luna a partir de la luna nueva.', ['Luna nueva', 'Cuarto creciente', 'Luna llena', 'Cuarto menguante'], 'Ese es el ciclo de las **fases**.'),
            sc('¿Cuánto tarda la Luna en dar una vuelta a la Tierra?', ['Unos 28 días', 'Un día', 'Un año'], 'Unos **28 días**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué parte del circuito abre o cierra el paso de la corriente?', ['El interruptor', 'El bombillo', 'El cable'], 'El **interruptor**.'),
        sc('¿Qué material es aislante?', ['El caucho', 'El cobre', 'El hierro'], 'El **caucho**.'),
        sc('¿Qué fase de la Luna se ve como un círculo completo iluminado?', ['Luna llena', 'Luna nueva', 'Cuarto menguante'], 'La **luna llena**.'),
        tf('La traslación de la Tierra dura 24 horas.', false, 'Eso es la **rotación**; la traslación dura 365 días.'),
      ],
    },
  ],
  final: [
    sc('¿Qué papel cumplen las plantas en una cadena alimentaria?', ['Productores', 'Consumidores secundarios', 'Descomponedores'], 'Son **productores**.'),
    sc('¿Qué es un factor abiótico?', ['El agua', 'Un árbol', 'Un pájaro'], 'El **agua** no es un ser vivo.'),
    sc('¿Dónde termina la digestión con la formación de las heces?', ['En el intestino grueso', 'En la boca', 'En el estómago'], 'En el **intestino grueso**.'),
    sc('¿Qué gas toma la sangre en los pulmones?', ['Oxígeno', 'Dióxido de carbono', 'Nitrógeno puro'], 'Toma **oxígeno**.'),
    sc('¿Qué cambio de estado ocurre cuando hierve el agua?', ['Evaporación', 'Fusión', 'Solidificación'], 'Líquido → gas: **evaporación**.'),
    sc('¿Cuál es un cambio químico?', ['Quemar leña', 'Cortar leña', 'Mojar leña'], 'Se forman **ceniza y humo**.'),
    sc('¿Qué material conduce la electricidad?', ['El cobre', 'La madera', 'El plástico'], 'El **cobre**.'),
    sc('¿Qué movimiento de la Tierra dura un año?', ['La traslación', 'La rotación', 'El eclipse'], 'La **traslación**.'),
    tf('Si se eliminan los depredadores de un ecosistema, puede romperse el equilibrio.', true, 'Las poblaciones de presas **aumentan** sin control.'),
    mc('¿Cuáles son órganos del sistema respiratorio? (marca todos)', ['Pulmones', 'Tráquea', 'Nariz'], ['Estómago', 'Intestino'], 'El estómago y el intestino son del sistema **digestivo**.'),
  ],
}
