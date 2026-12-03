import { match, ord, sc, tf, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'Ciclos, hábitats, agua y fuerzas',
  summary: 'Ciclo de vida, hábitats y alimentación de los animales, estados del agua, luz y sombra, fuerzas y cuidado de la salud para 2.º.',
  description: 'Un curso para **2.º** que observa cómo **cambian** los seres vivos a lo largo de su vida, dónde viven y qué comen los animales, los **estados del agua**, cómo se forman las sombras y cómo empujar o halar mueve los objetos.',
  c: 'CN-2',
  objectives: ['Describir el ciclo de vida de plantas y animales.', 'Relacionar animales con su hábitat y alimentación.', 'Reconocer los estados del agua y sus cambios.', 'Explicar cómo se forman las sombras.', 'Identificar fuerzas de empujar y halar.'],
  glossary: [['hábitat', 'Lugar donde vive un ser vivo.'], ['herbívoro', 'Animal que come plantas.'], ['carnívoro', 'Animal que come otros animales.'], ['fuerza', 'Empujón o halón que puede mover, detener o deformar un objeto.']],
  modules: [
    {
      key: 'ciclos-de-vida',
      title: 'Ciclos de vida',
      lessons: [
        {
          key: 'ciclo-de-las-plantas',
          title: 'De semilla a planta',
          md: `## El ciclo de la planta de frijol

1. **Semilla**: se siembra en tierra húmeda.
2. **Germinación**: sale una raíz y un tallito.
3. **Planta joven**: crecen hojas.
4. **Planta adulta**: da **flores**.
5. **Fruto** (vaina) con nuevas **semillas**… ¡y el ciclo vuelve a empezar!

Para crecer, la planta necesita **agua, luz del sol, aire y suelo**.`,
          items: [
            ord('Ordena el ciclo de vida de una planta.', ['Semilla', 'Germinación', 'Planta adulta con flores', 'Fruto con semillas'], 'Así es el **ciclo de una planta**.'),
            mc('¿Qué necesita una planta para crecer? (marca todos)', ['Agua', 'Luz del sol', 'Aire'], ['Dulces'], 'Las plantas necesitan **agua, luz, aire y suelo**.'),
            sc('¿Qué contiene el fruto de una planta?', ['Semillas', 'Piedras', 'Raíces'], 'En el fruto están las **semillas**.'),
          ],
        },
        {
          key: 'ciclo-de-los-animales',
          title: 'Animales que cambian',
          md: `## Metamorfosis

Algunos animales cambian **mucho** al crecer:

**Mariposa**: huevo → oruga → crisálida (pupa) → mariposa.

**Rana**: huevo → renacuajo (vive en el agua, con cola) → rana adulta (vive en agua y tierra).

Otros, como los perros o las personas, nacen **parecidos** a sus padres y solo crecen.`,
          items: [
            ord('Ordena el ciclo de vida de la mariposa.', ['Huevo', 'Oruga', 'Crisálida', 'Mariposa'], 'Ese cambio se llama **metamorfosis**.'),
            sc('¿Cómo se llama la rana cuando es pequeña y vive en el agua?', ['Renacuajo', 'Oruga', 'Pollito'], 'Es un **renacuajo**.'),
            tf('Los perros nacen muy parecidos a sus padres.', true, 'Los perros no tienen **metamorfosis**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué sale primero cuando germina una semilla?', ['La raíz', 'La flor', 'El fruto'], 'Primero sale la **raíz**.'),
        sc('¿Qué animal pasa por la etapa de oruga?', ['La mariposa', 'La vaca', 'El perro'], 'La **mariposa**.'),
        tf('La metamorfosis es un cambio grande en el cuerpo de un animal mientras crece.', true, 'Como en la **rana** y la **mariposa**.'),
      ],
    },
    {
      key: 'habitats-y-alimentacion',
      title: 'Hábitats y alimentación',
      lessons: [
        {
          key: 'habitats',
          title: '¿Dónde viven?',
          md: `## Cada animal en su casa

El **hábitat** es el lugar donde vive un ser vivo y encuentra lo que necesita.

| Hábitat | Animales |
|---|---|
| Selva | mono, jaguar, guacamaya |
| Río | pez, nutria, babilla |
| Páramo | oso de anteojos, cóndor |
| Mar | ballena, tortuga marina, pez loro |
| Desierto | iguana, chivo |`,
          items: deParejas((a) => `¿Cuál es el hábitat del **${a}**?`, [['oso de anteojos', 'Páramo y bosque andino'], ['delfín', 'Mar'], ['mono aullador', 'Selva']], (a, h) => `El ${a} vive en: **${h.toLowerCase()}**.`),
        },
        {
          key: 'que-comen',
          title: '¿Qué comen?',
          md: `## Herbívoros, carnívoros y omnívoros

- **Herbívoros**: comen plantas. *Vaca, conejo, chigüiro.*
- **Carnívoros**: comen otros animales. *Jaguar, águila, tiburón.*
- **Omnívoros**: comen plantas y animales. *Personas, osos, gallinas.*

Fíjate en los **dientes**: los carnívoros tienen colmillos para desgarrar; los herbívoros, muelas anchas para triturar.`,
          items: [
            match('Une cada animal con lo que come.', [['Vaca', 'herbívoro'], ['Jaguar', 'carnívoro'], ['Oso', 'omnívoro']], 'Así se clasifican por su **alimentación**.'),
            sc('¿Qué come un animal herbívoro?', ['Plantas', 'Carne', 'Piedras'], 'Los herbívoros comen **plantas**.'),
            tf('Los carnívoros tienen colmillos para desgarrar.', true, 'Les sirven para comer **carne**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué es un hábitat?', ['El lugar donde vive un ser vivo', 'Un tipo de comida', 'Un juguete'], 'Es su **casa natural**.'),
        sc('¿Qué tipo de animal es el ser humano según su alimentación?', ['Omnívoro', 'Herbívoro', 'Carnívoro'], 'Comemos **plantas y animales**.'),
        tf('El chigüiro es un animal carnívoro.', false, 'El chigüiro come **plantas**: es herbívoro.'),
      ],
    },
    {
      key: 'agua-luz-fuerzas',
      title: 'El agua, la luz y las fuerzas',
      lessons: [
        {
          key: 'estados-del-agua',
          title: 'Sólido, líquido y gaseoso',
          md: `## El agua cambia

El agua existe en tres **estados**:

- **Sólido**: hielo (tiene forma propia).
- **Líquido**: agua del grifo (toma la forma del recipiente).
- **Gaseoso**: vapor (sube y se esparce).

Con **calor**, el hielo se **derrite** y el agua se **evapora**. Con **frío**, el vapor se **condensa** y el agua se **congela**.`,
          items: [
            sc('¿En qué estado está el hielo?', ['Sólido', 'Líquido', 'Gaseoso'], 'El hielo es agua **sólida**.'),
            sc('¿Qué le pasa al agua cuando hierve en la olla?', ['Se evapora', 'Se congela', 'Se vuelve piedra'], 'Con calor se **evapora**.'),
            tf('Si dejamos un cubo de hielo al sol, se derrite.', true, 'El calor lo vuelve **líquido**.'),
          ],
        },
        {
          key: 'sombras-y-fuerzas',
          title: 'Sombras y fuerzas',
          md: `## ¿Cómo se forma una sombra?

La luz viaja en **línea recta**. Si un objeto **opaco** (que no deja pasar la luz) se atraviesa, detrás se forma una **sombra**.

- Al mediodía, con el Sol arriba, las sombras son **cortas**.
- En la mañana y la tarde son **largas**.

## Empujar y halar

Una **fuerza** puede **mover**, **detener** o **cambiar la forma** de un objeto. Empujamos un carrito; halamos una cuerda.`,
          items: [
            sc('¿Qué se necesita para que haya una sombra?', ['Luz y un objeto que la bloquee', 'Solo agua', 'Solo viento'], 'La luz es **bloqueada** por un objeto opaco.'),
            sc('Abres un cajón tirando hacia ti. ¿Qué fuerza haces?', ['Halar', 'Empujar', 'Ninguna'], 'Tiras hacia ti: **halas**.'),
            tf('Al aplastar plastilina, la fuerza cambia su forma.', true, 'Una fuerza puede **deformar** un objeto.'),
          ],
        },
      ],
      quiz: [
        ord('Ordena lo que pasa al calentar un cubo de hielo.', ['Hielo (sólido)', 'Agua (líquido)', 'Vapor (gas)'], 'Con calor: **sólido → líquido → gas**.'),
        sc('¿Cuándo son más cortas las sombras?', ['Al mediodía', 'Al amanecer', 'Al atardecer'], 'Con el Sol **arriba**, al mediodía.'),
        sc('Patear un balón es un ejemplo de…', ['empujar', 'halar', 'congelar'], 'Lo **empujas** con el pie.'),
      ],
    },
  ],
  final: [
    ord('Ordena el ciclo de vida de la rana.', ['Huevo', 'Renacuajo', 'Rana adulta'], 'La rana tiene **metamorfosis**.'),
    sc('¿Qué parte de la planta forma las semillas?', ['La flor y el fruto', 'La raíz', 'El tallo'], 'Las semillas se forman en la **flor** y quedan en el **fruto**.'),
    sc('¿Dónde vive la ballena?', ['En el mar', 'En el desierto', 'En el páramo'], 'En el **mar**.'),
    sc('¿Qué come un carnívoro?', ['Otros animales', 'Solo hierba', 'Solo frutas'], 'Come **otros animales**.'),
    sc('¿En qué estado está el vapor de agua?', ['Gaseoso', 'Sólido', 'Líquido'], 'Es **gas**.'),
    sc('¿Qué le pasa al agua en el congelador?', ['Se congela', 'Se evapora', 'Desaparece'], 'Con frío se **congela**.'),
    tf('Una fuerza puede detener un objeto en movimiento.', true, 'Como cuando **atrapas** un balón.'),
    mc('¿Cuáles son animales herbívoros? (marca todos)', ['Conejo', 'Vaca'], ['Tiburón', 'Jaguar'], 'El tiburón y el jaguar son **carnívoros**.'),
  ],
}
