import { match, ord, sc, tf, mc } from '../../dsl.mjs'

export default {
  tema: 'Seres vivos, mi cuerpo y los materiales',
  summary: 'Seres vivos y no vivos, partes del cuerpo y los sentidos, plantas y animales, y materiales de los objetos para 1.º.',
  description: 'Un curso para **1.º** para observar el mundo como científicos: diferenciar lo **vivo** de lo **no vivo**, conocer el cuerpo y los cinco **sentidos**, descubrir plantas y animales, y explorar de qué están hechos los objetos.',
  c: 'CN-1',
  objectives: ['Diferenciar seres vivos y objetos no vivos.', 'Nombrar partes del cuerpo y los cinco sentidos.', 'Reconocer partes de las plantas y características de los animales.', 'Clasificar objetos según su material.'],
  glossary: [['ser vivo', 'Algo que nace, crece, se alimenta, se reproduce y muere.'], ['sentido', 'Forma en que el cuerpo percibe el mundo: vista, oído, olfato, gusto y tacto.'], ['material', 'Aquello de lo que está hecho un objeto: madera, plástico, metal, vidrio.']],
  modules: [
    {
      key: 'vivo-y-no-vivo',
      title: 'Vivo y no vivo',
      lessons: [
        {
          key: 'que-es-un-ser-vivo',
          title: '¿Qué es un ser vivo?',
          md: `## Nace, crece, se alimenta, se reproduce y muere

Los **seres vivos** cumplen un ciclo:

1. **Nacen**
2. **Crecen**
3. **Se alimentan**
4. **Se reproducen** (tienen hijos o semillas)
5. **Mueren**

Un **perro**, un **árbol** y una **persona** son seres vivos. Una **piedra**, una **silla** y un **balón** no lo son: no comen ni crecen solos.`,
          items: [
            sc('¿Cuál es un ser vivo?', ['Una mariposa', 'Una piedra', 'Un lápiz'], 'La **mariposa** nace, crece, se alimenta y se reproduce.'),
            sc('¿Cuál NO es un ser vivo?', ['Una silla', 'Un gato', 'Una planta de frijol'], 'La **silla** no crece ni se alimenta.'),
            tf('Las plantas son seres vivos.', true, 'Las plantas **nacen, crecen y se reproducen**.'),
          ],
        },
        {
          key: 'clasificar',
          title: 'Clasificamos',
          md: `## ¿Vivo o no vivo?

| Seres vivos | No vivos |
|---|---|
| vaca, gallina, árbol, hongo, niña | roca, agua, carro, mesa, juguete |

Pista: pregúntate **"¿necesita alimentarse?"** y **"¿puede crecer por sí mismo?"**. Si la respuesta es sí, es un ser vivo.

> El agua y el aire **no** son seres vivos, ¡pero los seres vivos los necesitan para vivir!`,
          items: [
            mc('¿Cuáles son seres vivos? (marca todos)', ['Gallina', 'Árbol de mango'], ['Roca', 'Bicicleta'], 'La gallina y el árbol se **alimentan y crecen**.'),
            tf('El agua es un ser vivo.', false, 'El agua **no** es un ser vivo, aunque los seres vivos la necesitan.'),
            sc('¿Qué necesitan todos los seres vivos?', ['Alimentarse', 'Tener ruedas', 'Usar ropa'], 'Todos los seres vivos se **alimentan**.'),
          ],
        },
      ],
      quiz: [
        ord('Ordena el ciclo de vida.', ['Nacer', 'Crecer', 'Reproducirse', 'Morir'], 'Así es el **ciclo de vida** de los seres vivos.'),
        sc('¿Cuál de estos crece por sí mismo?', ['Un pollito', 'Un balón', 'Un carro'], 'El **pollito** es un ser vivo.'),
        tf('Los hongos son seres vivos.', true, 'Los hongos **crecen y se reproducen**.'),
      ],
    },
    {
      key: 'mi-cuerpo',
      title: 'Mi cuerpo y los sentidos',
      lessons: [
        {
          key: 'partes-del-cuerpo',
          title: 'Las partes de mi cuerpo',
          md: `## Cabeza, tronco y extremidades

Nuestro cuerpo tiene tres partes principales:

- **Cabeza**: ojos, nariz, boca, orejas.
- **Tronco**: pecho, barriga, espalda.
- **Extremidades**: brazos (superiores) y piernas (inferiores).

Para **cuidar** el cuerpo: bañarnos, lavarnos los dientes y las manos, comer frutas y verduras, dormir bien y hacer ejercicio.`,
          items: [
            sc('¿En qué parte del cuerpo están los ojos?', ['En la cabeza', 'En el tronco', 'En las piernas'], 'Los ojos están en la **cabeza**.'),
            match('Une cada parte con el grupo al que pertenece.', [['Brazos', 'extremidades'], ['Barriga', 'tronco'], ['Nariz', 'cabeza']], 'El cuerpo tiene **cabeza, tronco y extremidades**.'),
            sc('¿Qué hábito cuida el cuerpo?', ['Lavarse las manos antes de comer', 'Comer solo dulces', 'Dormir muy poco'], 'Lavarse las manos evita **enfermedades**.'),
          ],
        },
        {
          key: 'los-cinco-sentidos',
          title: 'Los cinco sentidos',
          md: `## Así conocemos el mundo

| Sentido | Órgano | Nos sirve para… |
|---|---|---|
| **Vista** | ojos | ver colores y formas |
| **Oído** | orejas | escuchar sonidos |
| **Olfato** | nariz | sentir olores |
| **Gusto** | lengua | sentir sabores |
| **Tacto** | piel | sentir si algo es suave, áspero, frío o caliente |`,
          items: [
            match('Une cada sentido con su órgano.', [['Vista', 'ojos'], ['Olfato', 'nariz'], ['Gusto', 'lengua']], 'Cada sentido tiene su **órgano**.'),
            sc('¿Con qué sentido sabes que el café está caliente al tocar la taza?', ['Tacto', 'Oído', 'Vista'], 'La **piel** siente frío y calor.'),
            sc('¿Qué sentido usas para escuchar música?', ['Oído', 'Gusto', 'Olfato'], 'Escuchamos con el **oído**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué órgano usamos para oler una flor?', ['La nariz', 'La lengua', 'Las orejas'], 'Olemos con la **nariz**.'),
        sc('¿Cuántos sentidos tenemos?', ['5', '3', '10'], 'Tenemos **5 sentidos**.'),
        tf('La piel es el órgano del tacto.', true, 'Con la **piel** sentimos texturas y temperaturas.'),
      ],
    },
    {
      key: 'plantas-animales-materiales',
      title: 'Plantas, animales y materiales',
      lessons: [
        {
          key: 'plantas-y-animales',
          title: 'Plantas y animales',
          md: `## Las partes de la planta

- **Raíz**: toma agua del suelo.
- **Tallo**: sostiene la planta.
- **Hojas**: fabrican el alimento con la luz del sol.
- **Flor** y **fruto**: dan las semillas.

## Los animales

Algunos tienen **pelo** (perro), otros **plumas** (gallina) o **escamas** (pez). Unos caminan, otros vuelan, nadan o se arrastran.`,
          items: [
            sc('¿Qué parte de la planta toma el agua del suelo?', ['La raíz', 'La flor', 'El fruto'], 'La **raíz** absorbe el agua.'),
            match('Une cada animal con lo que cubre su cuerpo.', [['Gallina', 'plumas'], ['Pez', 'escamas'], ['Perro', 'pelo']], 'Los animales tienen **coberturas** diferentes.'),
            sc('¿Qué animal vuela?', ['El colibrí', 'La vaca', 'El pez'], 'El **colibrí** vuela.'),
          ],
        },
        {
          key: 'materiales',
          title: '¿De qué está hecho?',
          md: `## Los materiales

| Material | Ejemplo | Cómo es |
|---|---|---|
| Madera | mesa, lápiz | dura, viene de los árboles |
| Metal | cuchara, llave | duro y brillante |
| Vidrio | ventana, vaso | transparente, se rompe |
| Plástico | balde, botella | liviano |
| Tela | camiseta | suave |

> Muchos objetos se pueden **reciclar**: separa el plástico, el papel y el vidrio.`,
          items: [
            sc('¿De qué material suele ser una ventana?', ['Vidrio', 'Tela', 'Madera blanda'], 'Las ventanas son de **vidrio**: deja pasar la luz.'),
            match('Une cada objeto con su material.', [['Camiseta', 'tela'], ['Cuchara', 'metal'], ['Lápiz', 'madera']], 'Cada objeto está hecho de un **material**.'),
            tf('El plástico se puede reciclar.', true, 'Separarlo ayuda a **cuidar** el planeta.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué parte de la planta fabrica su alimento con la luz del sol?', ['Las hojas', 'La raíz', 'Las semillas'], 'Las **hojas**.'),
        sc('¿Qué material es transparente?', ['El vidrio', 'La madera', 'El metal'], 'El **vidrio**.'),
        tf('Todos los animales tienen plumas.', false, 'Algunos tienen **pelo, escamas o piel desnuda**.'),
      ],
    },
  ],
  final: [
    sc('¿Cuál es un ser vivo?', ['Un frailejón', 'Una roca', 'Un balón'], 'El **frailejón** es una planta.'),
    sc('¿Qué sentido usamos para ver?', ['La vista', 'El tacto', 'El oído'], 'La **vista**.'),
    sc('¿Qué parte de la planta sostiene las hojas?', ['El tallo', 'La raíz', 'La flor'], 'El **tallo**.'),
    sc('¿Qué cubre el cuerpo de las aves?', ['Plumas', 'Escamas', 'Caparazón'], 'Las aves tienen **plumas**.'),
    sc('¿De qué material es una llave?', ['Metal', 'Tela', 'Vidrio'], 'De **metal**.'),
    tf('Los seres vivos se alimentan.', true, 'Es una de sus **características**.'),
  ],
}
