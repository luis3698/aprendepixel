import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

const experimento = `> Un grupo de estudiantes sembró 12 plantas de frijol iguales. Puso 4 al sol todo el día, 4 en sombra parcial y 4 en un cuarto oscuro. Las regó con la misma cantidad de agua. A las dos semanas midió su altura:
>
> | Condición | Altura promedio |
> |---|---|
> | Sol | 18 cm |
> | Sombra parcial | 12 cm |
> | Oscuridad | 6 cm (hojas amarillas) |`

export default {
  tema: 'Átomos, energía y ecosistemas',
  summary: 'Nutrición y excreción, el átomo y la tabla periódica, energía cinética y potencial, calor y temperatura, flujo de energía y ciclos de la materia, e introducción a la indagación para 7.º.',
  description: 'Un curso para **7.º** que conecta la biología, la química y la física: cómo obtienen y usan energía los seres vivos, cómo está formada la materia (**átomos y tabla periódica**), qué son la energía **cinética y potencial**, y cómo circulan la energía y la materia en los ecosistemas. Incluye práctica de **indagación** con experimentos.',
  c: 'CN-2',
  objectives: ['Explicar la nutrición y la excreción en los seres vivos.', 'Describir el modelo atómico y leer la tabla periódica.', 'Diferenciar energía cinética y potencial, calor y temperatura.', 'Explicar el flujo de energía y los ciclos de la materia.', 'Identificar variables en un experimento.'],
  glossary: [['átomo', 'Partícula más pequeña de un elemento, formada por protones, neutrones y electrones.'], ['número atómico', 'Cantidad de protones de un átomo; identifica al elemento.'], ['energía cinética', 'Energía que tiene un cuerpo por estar en movimiento.'], ['variable independiente', 'Lo que el investigador cambia a propósito en un experimento.']],
  modules: [
    {
      key: 'nutricion-y-excrecion',
      title: 'Nutrición y excreción',
      lessons: [
        {
          key: 'nutricion-en-seres-vivos',
          title: 'Nutrición en los seres vivos',
          md: `## Obtener materia y energía

La **nutrición** incluye todos los procesos para obtener y usar nutrientes:

1. **Ingestión** y **digestión** (o fotosíntesis en plantas).
2. **Respiración celular**: en las mitocondrias, la glucosa se combina con oxígeno y se libera **energía**:
   glucosa + oxígeno → dióxido de carbono + agua + **energía**
3. **Circulación**: lleva nutrientes y oxígeno a las células.
4. **Excreción**: elimina desechos.

La fotosíntesis y la respiración celular son procesos **complementarios**.`,
          items: [
            sc('¿Dónde ocurre la respiración celular?', ['En las mitocondrias', 'En los cloroplastos', 'En la pared celular'], 'En las **mitocondrias**.'),
            sc('¿Qué se libera en la respiración celular?', ['Energía', 'Clorofila', 'Luz solar'], 'Se libera **energía** al degradar la glucosa.'),
            mc('¿Qué productos se forman en la respiración celular? (marca todos)', ['Dióxido de carbono', 'Agua', 'Energía'], ['Oxígeno'], 'El oxígeno es un **reactivo**, no un producto.'),
            sc('¿Por qué la fotosíntesis y la respiración son complementarias?', ['Los productos de una son los reactivos de la otra', 'Ocurren solo de noche', 'No tienen relación'], 'Oxígeno y glucosa ↔ CO₂ y agua: se **complementan**.'),
            tf('Las plantas también realizan respiración celular.', true, 'Todas las células eucariotas **respiran**.'),
          ],
        },
        {
          key: 'sistema-excretor',
          title: 'El sistema excretor',
          md: `## Eliminar lo que sobra

Las células producen desechos (urea, CO₂, exceso de agua y sales) que deben eliminarse:

- **Riñones**: filtran la sangre y producen la **orina**.
- **Uréteres**: llevan la orina a la **vejiga**.
- **Uretra**: expulsa la orina.
- **Pulmones**: eliminan CO₂.
- **Piel**: elimina agua y sales con el **sudor**.

Tomar suficiente agua ayuda a que los riñones funcionen bien.`,
          items: [
            sc('¿Qué órganos filtran la sangre y producen la orina?', ['Los riñones', 'Los pulmones', 'El estómago'], 'Los **riñones**.'),
            ord('Ordena el recorrido de la orina.', ['Riñones', 'Uréteres', 'Vejiga', 'Uretra'], 'Así se forma y elimina la **orina**.'),
            match('Une cada órgano con lo que elimina.', [['Pulmones', 'dióxido de carbono'], ['Piel', 'sudor'], ['Riñones', 'orina']], 'Varios órganos participan en la **excreción**.'),
            sc('¿Qué desecho nitrogenado se elimina en la orina?', ['La urea', 'La clorofila', 'El oxígeno'], 'La **urea**.'),
            tf('Tomar suficiente agua ayuda al funcionamiento de los riñones.', true, 'Facilita la **filtración**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué organelo realiza la respiración celular?', ['Mitocondria', 'Ribosoma', 'Vacuola'], 'La **mitocondria**.'),
        sc('¿Qué órgano almacena la orina?', ['La vejiga', 'El riñón', 'El hígado'], 'La **vejiga**.'),
        tf('La excreción elimina desechos producidos por las células.', true, 'Así se mantiene el **equilibrio** del cuerpo.'),
        sc('¿Qué necesita la respiración celular además de glucosa?', ['Oxígeno', 'Luz', 'Clorofila'], '**Oxígeno**.'),
      ],
    },
    {
      key: 'atomo-y-tabla-periodica',
      title: 'El átomo y la tabla periódica',
      lessons: [
        {
          key: 'modelo-atomico',
          title: 'El modelo atómico',
          md: `## Partículas subatómicas

| Partícula | Carga | Dónde está |
|---|---|---|
| **Protón** | positiva (+) | núcleo |
| **Neutrón** | sin carga | núcleo |
| **Electrón** | negativa (−) | alrededor del núcleo (niveles de energía) |

- **Número atómico (Z)** = número de protones. Identifica al elemento.
- **Número de masa (A)** = protones + neutrones.
- En un átomo neutro, **electrones = protones**.

Ejemplo: el carbono tiene Z = 6 → 6 protones y 6 electrones; si A = 12, tiene 6 neutrones.`,
          items: [
            sc('¿Qué partícula tiene carga negativa?', ['El electrón', 'El protón', 'El neutrón'], 'El **electrón**.'),
            sc('¿Qué indica el número atómico?', ['El número de protones', 'El número de neutrones', 'La masa total'], 'El número de **protones**.'),
            sc('Un átomo tiene Z = 8 y A = 16. ¿Cuántos neutrones tiene?', ['8', '16', '24'], 'Neutrones = A − Z = 16 − 8 = **8**.'),
            sc('Un átomo neutro tiene 11 protones. ¿Cuántos electrones tiene?', ['11', '22', '0'], 'Neutro: electrones = protones = **11**.'),
            tf('Los protones y neutrones están en el núcleo.', true, 'Los electrones están **alrededor**.'),
          ],
        },
        {
          key: 'tabla-periodica',
          title: 'La tabla periódica',
          md: `## Los elementos ordenados

La **tabla periódica** (Mendeléiev, 1869) ordena los elementos por **número atómico**.

- **Grupos** (columnas): elementos con propiedades químicas parecidas.
- **Periodos** (filas): elementos con el mismo número de niveles de energía.
- **Metales** (izquierda): brillan, conducen calor y electricidad (Fe, Cu, Au).
- **No metales** (derecha): O, N, C, Cl.
- **Gases nobles** (última columna): casi no reaccionan (He, Ne, Ar).

| Símbolo | Elemento |
|---|---|
| H | hidrógeno |
| O | oxígeno |
| C | carbono |
| Na | sodio |
| Fe | hierro |
| Au | oro |`,
          items: [
            ...deParejas((s) => `¿Qué elemento tiene el símbolo **${s}**?`, [['Na', 'Sodio'], ['Fe', 'Hierro'], ['Au', 'Oro'], ['C', 'Carbono']], (s, e) => `${s} es el símbolo del **${e.toLowerCase()}**.`),
            sc('¿Cómo se llaman las columnas de la tabla periódica?', ['Grupos', 'Periodos', 'Reinos'], 'Las columnas son **grupos**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué partícula no tiene carga?', ['El neutrón', 'El protón', 'El electrón'], 'El **neutrón**.'),
        sc('¿Qué científico organizó la primera tabla periódica moderna?', ['Mendeléiev', 'Newton', 'Darwin'], '**Dmitri Mendeléiev**.'),
        sc('¿Qué grupo de elementos casi no reacciona?', ['Los gases nobles', 'Los metales alcalinos', 'Los halógenos'], 'Los **gases nobles**.'),
        tf('Los metales son buenos conductores de la electricidad.', true, 'Por eso los cables son de **cobre**.'),
      ],
    },
    {
      key: 'energia-y-calor',
      title: 'Energía, calor y temperatura',
      lessons: [
        {
          key: 'cinetica-y-potencial',
          title: 'Energía cinética y potencial',
          md: `## Movimiento y posición

- **Energía cinética**: por estar en **movimiento**. Depende de la masa y la velocidad: Ec = ½·m·v².
- **Energía potencial gravitatoria**: por estar a cierta **altura**. Ep = m·g·h.

En una **montaña rusa**: arriba hay mucha energía potencial; al bajar, se transforma en cinética.

La **energía mecánica** = cinética + potencial. Sin rozamiento, se **conserva**.`,
          items: [
            sc('¿Qué energía tiene un balón en movimiento?', ['Cinética', 'Potencial únicamente', 'Química únicamente'], 'Por moverse: **cinética**.'),
            sc('¿Qué energía tiene un libro sobre una repisa alta?', ['Potencial gravitatoria', 'Cinética', 'Sonora'], 'Por su altura: **potencial**.'),
            sc('Un carro duplica su velocidad. ¿Qué pasa con su energía cinética?', ['Se cuadruplica', 'Se duplica', 'No cambia'], 'Ec depende de v²: 2² = **4 veces**.'),
            ord('Ordena las transformaciones de energía en un salto desde un trampolín.', ['Potencial en lo alto', 'Cinética al caer', 'Se transfiere al agua al entrar'], 'La potencial se convierte en **cinética**.'),
            tf('La energía mecánica es la suma de la cinética y la potencial.', true, 'Así se define.'),
          ],
        },
        {
          key: 'calor-y-temperatura',
          title: 'Calor y temperatura',
          md: `## No son lo mismo

- **Temperatura**: mide qué tan caliente o frío está un cuerpo (agitación de sus partículas). Se mide con **termómetro** en °C o K.
- **Calor**: energía que se **transfiere** de un cuerpo más caliente a uno más frío.

Formas de transferir calor:
- **Conducción**: por contacto (una cuchara en la sopa).
- **Convección**: por movimiento de fluidos (el agua que hierve, el aire caliente que sube).
- **Radiación**: por ondas, sin contacto (el calor del Sol).

El agua hierve a 100 °C al nivel del mar, pero a menos en Bogotá (unos 92 °C) por la menor presión.`,
          items: [
            sc('¿Hacia dónde fluye el calor?', ['Del cuerpo más caliente al más frío', 'Del más frío al más caliente', 'No fluye'], 'Siempre del **más caliente al más frío**.'),
            match('Une cada situación con la forma de transferencia de calor.', [['El mango de una olla se calienta', 'conducción'], ['El aire caliente sube en un cuarto', 'convección'], ['Sentimos el calor del Sol', 'radiación']], 'Tres formas de **transferir calor**.'),
            sc('¿Con qué instrumento se mide la temperatura?', ['Termómetro', 'Barómetro', 'Dinamómetro'], 'Con el **termómetro**.'),
            sc('¿Por qué el agua hierve a menos de 100 °C en Bogotá?', ['Porque la presión atmosférica es menor por la altura', 'Porque el agua es distinta', 'Porque hace frío'], 'A mayor altura, **menor presión**.'),
            tf('Calor y temperatura significan exactamente lo mismo.', false, 'El calor es **energía en tránsito**; la temperatura mide la agitación de las partículas.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué fórmula corresponde a la energía potencial gravitatoria?', ['Ep = m·g·h', 'Ec = ½·m·v²', 'd = m/V'], '**Ep = m·g·h**.'),
        sc('¿Qué forma de transferencia de calor no necesita contacto?', ['Radiación', 'Conducción', 'Convección'], 'La **radiación**.'),
        tf('En una montaña rusa, al bajar, la energía potencial se convierte en cinética.', true, 'Por eso **acelera**.'),
        sc('¿A qué temperatura hierve el agua al nivel del mar?', ['100 °C', '50 °C', '0 °C'], 'A **100 °C**.'),
      ],
    },
    {
      key: 'ecologia-e-indagacion',
      title: 'Ecología e indagación',
      lessons: [
        {
          key: 'flujo-de-energia-y-ciclos',
          title: 'Flujo de energía y ciclos de la materia',
          md: `## La energía fluye, la materia circula

- La **energía** entra al ecosistema con la luz del Sol y **fluye** en una sola dirección. En cada nivel trófico se pierde cerca del **90 %** como calor (solo pasa ~10 %).
- La **materia** se **recicla** en ciclos:
  - **Ciclo del agua**: evaporación, condensación, precipitación.
  - **Ciclo del carbono**: fotosíntesis, respiración, combustión.
  - **Ciclo del nitrógeno**: bacterias del suelo fijan el nitrógeno.

Por eso las **pirámides de energía** son anchas abajo (productores) y estrechas arriba (depredadores).`,
          items: [
            sc('¿Qué porcentaje de energía pasa aproximadamente de un nivel trófico al siguiente?', ['10 %', '90 %', '100 %'], 'Solo cerca del **10 %**.'),
            sc('¿De dónde viene la energía de casi todos los ecosistemas?', ['Del Sol', 'Del suelo', 'De los depredadores'], 'Del **Sol**.'),
            ord('Ordena el ciclo del agua.', ['Evaporación', 'Condensación', 'Precipitación', 'Escorrentía e infiltración'], 'Así **circula** el agua.'),
            sc('¿Qué proceso retira carbono de la atmósfera?', ['La fotosíntesis', 'La combustión', 'La respiración'], 'Las plantas **fijan** CO₂.'),
            tf('La materia se recicla en los ecosistemas, pero la energía fluye en una sola dirección.', true, 'Por eso se habla de **ciclos de materia** y **flujo de energía**.'),
          ],
        },
        {
          key: 'disenar-un-experimento',
          title: 'Diseñar un experimento',
          md: `## Pensar como científico

${experimento}

En un experimento:
- **Variable independiente**: lo que se cambia a propósito (cantidad de luz).
- **Variable dependiente**: lo que se mide (altura de la planta).
- **Variables controladas**: lo que se mantiene igual (tipo de planta, agua).
- **Grupo control**: el de referencia (plantas al sol).

Una **conclusión** debe apoyarse en los datos.`,
          items: [
            sc(`${experimento}\n\n¿Cuál es la variable independiente?`, ['La cantidad de luz', 'La altura de las plantas', 'La cantidad de agua'], 'Es lo que se **cambia a propósito**.'),
            sc(`${experimento}\n\n¿Cuál es la variable dependiente?`, ['La altura de las plantas', 'La cantidad de luz', 'El tipo de frijol'], 'Es lo que se **mide**.'),
            sc(`${experimento}\n\n¿Por qué regaron todas las plantas con la misma cantidad de agua?`, ['Para que solo la luz cambiara entre los grupos', 'Porque no tenían más agua', 'Para que crecieran igual'], 'Es una **variable controlada**.'),
            sc(`${experimento}\n\n¿Qué conclusión se apoya en los datos?`, ['La luz favorece el crecimiento del frijol', 'El agua no importa', 'Las plantas crecen más en la oscuridad'], 'A más luz, **más altura**.'),
            tf(`${experimento}\n\nLas hojas amarillas en la oscuridad se relacionan con la falta de fotosíntesis.`, true, 'Sin luz no se forma suficiente **clorofila**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo son las pirámides de energía?', ['Anchas en la base y estrechas arriba', 'Estrechas en la base', 'Todas iguales'], 'Se pierde energía en cada **nivel**.'),
        sc('En un experimento, ¿qué son las variables controladas?', ['Las que se mantienen iguales', 'Las que se miden', 'Las que se cambian'], 'Se mantienen **constantes**.'),
        sc('¿Qué organismos fijan el nitrógeno en el suelo?', ['Bacterias', 'Mamíferos', 'Aves'], 'Las **bacterias**.'),
        tf('Una conclusión científica debe apoyarse en los datos obtenidos.', true, 'Es la base de la **indagación**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué proceso libera energía a partir de la glucosa en las células?', ['La respiración celular', 'La fotosíntesis', 'La digestión'], 'La **respiración celular**.'),
    sc('¿Qué órgano produce la orina?', ['El riñón', 'La vejiga', 'El pulmón'], 'El **riñón**.'),
    sc('Un átomo tiene 17 protones y 18 neutrones. ¿Cuál es su número de masa?', ['35', '17', '1'], '17 + 18 = **35**.'),
    sc('¿Qué símbolo tiene el oxígeno?', ['O', 'Ox', 'Og'], 'Su símbolo es **O**.'),
    sc('¿Dónde están los metales en la tabla periódica?', ['Principalmente a la izquierda y en el centro', 'Solo en la última columna', 'Solo arriba'], 'A la **izquierda y el centro**.'),
    sc('¿Qué energía tiene el agua almacenada en lo alto de una represa?', ['Potencial gravitatoria', 'Cinética', 'Sonora'], 'Por su **altura**.'),
    sc('Una cuchara metálica se calienta en la sopa por…', ['conducción', 'radiación', 'convección'], 'Por **contacto**.'),
    sc('¿Qué proceso del ciclo del carbono devuelve CO₂ a la atmósfera?', ['La respiración y la combustión', 'La fotosíntesis', 'La condensación'], '**Respiración y combustión**.'),
    sc(`${experimento}\n\n¿Qué grupo sirve como referencia para comparar?`, ['Las plantas al sol', 'Las plantas en oscuridad', 'Ninguno'], 'El grupo **control**.'),
    sc('¿Qué se mide en la variable dependiente?', ['El efecto o resultado', 'Lo que se cambia a propósito', 'Lo que no cambia'], 'El **resultado**.'),
    tf('El electrón tiene carga positiva.', false, 'El electrón tiene carga **negativa**.'),
    mc('¿Cuáles son formas de transferencia de calor? (marca todas)', ['Conducción', 'Convección', 'Radiación'], ['Fotosíntesis'], 'La fotosíntesis es un proceso **biológico**.'),
  ],
}
