import { match, ord, sc, tf, mc } from '../../dsl.mjs'

const leyenda = `> **La leyenda de la Madremonte**
>
> En las montañas de Antioquia y del Eje Cafetero, los abuelos cuentan que en lo profundo del bosque vive la Madremonte, una mujer cubierta de musgo y hojas, con un sombrero de ramas que le tapa la cara. Dicen que protege los ríos y los árboles. Cuando alguien tala sin necesidad, ensucia las quebradas o caza por diversión, la Madremonte desata tormentas y hace que el culpable se pierda en el monte. Por eso, los campesinos de antes pedían permiso al bosque antes de entrar.`

const expositivo = `> **Los colibríes**
>
> Los colibríes son las aves más pequeñas del mundo. Colombia es uno de los países con más especies: se han registrado más de 160.
>
> Para mantenerse en el aire, baten sus alas muy rápido: algunas especies llegan a 80 aleteos por segundo. Además, son las únicas aves que pueden volar hacia atrás.
>
> Se alimentan sobre todo del néctar de las flores. Al pasar de flor en flor, llevan el polen de una a otra, por lo que ayudan a que las plantas se reproduzcan.`

const tabla = `| Deporte favorito | Estudiantes |
|---|---|
| Fútbol | 14 |
| Baloncesto | 6 |
| Patinaje | 8 |
| Natación | 4 |`

export default {
  tema: 'Mitos, leyendas y textos que explican',
  summary: 'Mitos y leyendas colombianas, textos expositivos, idea principal y secundaria, conectores, acentuación y tablas para 4.º.',
  description: 'Un curso para **4.º** que recorre relatos de la tradición oral colombiana, lee textos que **explican** un tema, encuentra la idea principal de cada párrafo, usa conectores y aplica las reglas de acentuación.',
  c: 'LC-2',
  objectives: ['Diferenciar mito y leyenda y reconocer relatos colombianos.', 'Identificar la idea principal y las secundarias de un texto expositivo.', 'Usar conectores para unir ideas.', 'Clasificar palabras en agudas, graves y esdrújulas.', 'Leer información en tablas.'],
  glossary: [['leyenda', 'Relato tradicional que mezcla hechos y lugares reales con elementos fantásticos.'], ['mito', 'Relato tradicional que explica el origen del mundo o de la naturaleza con dioses o seres sobrenaturales.'], ['idea principal', 'Lo más importante que dice un texto o un párrafo.'], ['conector', 'Palabra que une ideas: además, pero, porque, por eso.']],
  modules: [
    {
      key: 'tradicion-oral',
      title: 'Mitos y leyendas',
      lessons: [
        {
          key: 'leyendas-colombianas',
          title: 'Leyendas de Colombia',
          md: `## Relatos que pasan de boca en boca

Las **leyendas** se transmiten de generación en generación. Ocurren en **lugares reales** (montañas, ríos, pueblos) pero tienen **seres fantásticos**: la Llorona, el Mohán, la Patasola, la Madremonte…

${leyenda}

Muchas leyendas sirven para **enseñar normas**: cuidar la naturaleza, no salir de noche, respetar a los mayores.`,
          items: [
            sc(`${leyenda}\n\n¿Qué protege la Madremonte?`, ['Los ríos y los árboles', 'Las ciudades', 'Los animales de la casa'], 'El texto dice que **protege los ríos y los árboles**.'),
            sc(`${leyenda}\n\n¿Qué enseñanza transmite esta leyenda?`, ['Hay que respetar y cuidar la naturaleza.', 'Hay que cazar en el bosque.', 'Las tormentas son buenas.'], 'Castiga a quien daña el bosque: enseña a **cuidar la naturaleza**.'),
            tf(`${leyenda}\n\nLa leyenda menciona lugares reales de Colombia.`, true, 'Habla de las montañas de **Antioquia y del Eje Cafetero**.'),
          ],
        },
        {
          key: 'mito-y-leyenda',
          title: 'Mito o leyenda',
          md: `## ¿En qué se diferencian?

| Mito | Leyenda |
|---|---|
| Explica el **origen** del mundo, del ser humano o de la naturaleza. | Cuenta un hecho extraordinario en un **lugar conocido**. |
| Sus personajes son **dioses** o seres sobrenaturales. | Sus personajes son **personas o seres fantásticos** del campo. |
| Ejemplo: Bachué, madre de los muiscas, surgió de la laguna de Iguaque. | Ejemplo: el Mohán, que habita el río Magdalena. |`,
          items: [
            sc('Un relato muisca cuenta que Bachué salió de una laguna para poblar la Tierra. ¿Qué tipo de relato es?', ['Mito', 'Noticia', 'Receta'], 'Explica el **origen** de las personas con un ser sobrenatural: es un **mito**.'),
            sc('¿Qué tienen en común el mito y la leyenda?', ['Ambos son relatos de la tradición oral.', 'Ambos son textos científicos.', 'Ambos dan instrucciones.'], 'Los dos se transmiten **de boca en boca** en una cultura.'),
            match('Une cada relato con su tipo.', [['Explica cómo se creó el Sol', 'mito'], ['Un espanto en un camino de Boyacá', 'leyenda']], 'El **mito** explica orígenes; la **leyenda** ocurre en lugares conocidos.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cuál de estos personajes pertenece a una leyenda colombiana?', ['La Patasola', 'Caperucita Roja', 'Pinocho'], 'La **Patasola** es un personaje de las leyendas del campo colombiano.'),
        sc('Un relato explica por qué existe el arcoíris con dioses que pelean. ¿Qué es?', ['Un mito', 'Una leyenda', 'Una noticia'], 'Explica un **origen** con dioses: es un **mito**.'),
        tf('Las leyendas se transmiten de generación en generación.', true, 'Son parte de la **tradición oral**.'),
        sc(`${leyenda}\n\n¿Qué hacían los campesinos antes de entrar al bosque?`, ['Pedían permiso', 'Cantaban', 'Encendían fuego'], 'El texto dice que **pedían permiso al bosque**.'),
      ],
    },
    {
      key: 'textos-expositivos',
      title: 'Textos que explican',
      lessons: [
        {
          key: 'idea-principal',
          title: 'La idea principal',
          md: `## Lo más importante

Un **texto expositivo** explica un tema con datos reales. Cada párrafo tiene una **idea principal** y otras **secundarias** que la amplían.

${expositivo}

- Párrafo 1: los colibríes son las aves más pequeñas y Colombia tiene muchas especies.
- Párrafo 2: cómo vuelan.
- Párrafo 3: de qué se alimentan y cómo ayudan a las plantas.`,
          items: [
            sc(`${expositivo}\n\n¿Cuál es el tema del texto?`, ['Los colibríes', 'Las flores', 'Los aviones'], 'Todo el texto habla de **los colibríes**.'),
            sc(`${expositivo}\n\n¿Cuál es la idea principal del tercer párrafo?`, ['Los colibríes se alimentan de néctar y ayudan a las plantas.', 'Los colibríes vuelan hacia atrás.', 'Colombia tiene 160 especies.'], 'El tercer párrafo trata de su **alimentación y su papel con el polen**.'),
            tf(`${expositivo}\n\nEl texto cuenta una historia con personajes inventados.`, false, 'Es un texto **expositivo**: explica datos reales.'),
          ],
        },
        {
          key: 'conectores',
          title: 'Conectores',
          md: `## Palabras que unen ideas

| Para… | Conectores |
|---|---|
| Sumar ideas | y, además, también |
| Oponer | pero, sin embargo |
| Explicar la causa | porque, ya que |
| Mostrar la consecuencia | por eso, por lo tanto |

"Los colibríes visitan muchas flores; **por eso** ayudan a polinizarlas."`,
          items: [
            sc('Completa: "Quería salir a jugar, ___ estaba lloviendo."', ['pero', 'además', 'por eso'], '**Pero** une dos ideas opuestas.'),
            sc('Completa: "Estudié mucho; ___ me fue bien en la prueba."', ['por eso', 'pero', 'aunque'], '**Por eso** muestra la consecuencia.'),
            match('Une cada conector con su uso.', [['además', 'sumar ideas'], ['porque', 'explicar la causa'], ['sin embargo', 'oponer ideas']], 'Cada conector expresa una relación distinta.'),
          ],
        },
      ],
      quiz: [
        sc(`${expositivo}\n\n¿Qué dato del texto es verdadero?`, ['Pueden volar hacia atrás.', 'Son las aves más grandes.', 'Comen solo insectos.'], 'El texto dice que son **las únicas aves que vuelan hacia atrás**.'),
        sc('¿Qué conector expresa una causa?', ['porque', 'pero', 'además'], '**Porque** explica la causa.'),
        sc('¿Qué tipo de texto explica un tema con datos reales?', ['Expositivo', 'Narrativo', 'Poético'], 'El texto **expositivo** explica.'),
        tf('Cada párrafo de un texto suele tener una idea principal.', true, 'Sí: cada párrafo desarrolla una **idea principal**.'),
      ],
    },
    {
      key: 'acentuacion',
      title: 'Acentuación',
      lessons: [
        {
          key: 'silaba-tonica',
          title: 'La sílaba tónica',
          md: `## La sílaba que suena más fuerte

En toda palabra hay una sílaba que se pronuncia con más fuerza: la **sílaba tónica**.

- ca-**mión** · **ár**-bol · **mú**-si-ca

Según dónde está:

- **Agudas**: en la última sílaba (ca-**fé**, re-**loj**).
- **Graves o llanas**: en la penúltima (**ca**-sa, **lá**-piz).
- **Esdrújulas**: en la antepenúltima (**pá**-ja-ro, **mú**-si-ca).`,
          items: [
            sc('¿Qué tipo de palabra es **camión**?', ['Aguda', 'Grave', 'Esdrújula'], 'Ca-**mión**: la fuerza está en la última sílaba → **aguda**.'),
            sc('¿Qué tipo de palabra es **pájaro**?', ['Esdrújula', 'Aguda', 'Grave'], '**Pá**-ja-ro: antepenúltima sílaba → **esdrújula**.'),
            sc('¿Qué tipo de palabra es **mesa**?', ['Grave', 'Aguda', 'Esdrújula'], '**Me**-sa: penúltima sílaba → **grave**.'),
          ],
        },
        {
          key: 'reglas-de-tilde',
          title: '¿Cuándo lleva tilde?',
          md: `## Reglas generales

- **Agudas**: llevan tilde si terminan en **n, s o vocal**: can**ción**, com**pás**, so**fá**. (Pero: re**loj**, pa**red** — no.)
- **Graves**: llevan tilde si **no** terminan en n, s o vocal: **ár**bol, **lá**piz, **fá**cil. (Pero: **ca**sa, **jo**ven — no.)
- **Esdrújulas**: **siempre** llevan tilde: **mú**sica, **mé**dico, **brú**jula.`,
          items: [
            sc('¿Cuál palabra está bien escrita?', ['árbol', 'arbol', 'arból'], 'Es grave y termina en **l**: lleva tilde → **árbol**.'),
            mc('¿Cuáles palabras deben llevar tilde? (marca todas)', ['música', 'canción'], ['pared', 'casa'], '**Música** es esdrújula (siempre tilde) y **canción** es aguda terminada en n.'),
            tf('Todas las palabras esdrújulas llevan tilde.', true, 'Las **esdrújulas siempre** llevan tilde.'),
          ],
        },
      ],
      quiz: [
        sc('¿Por qué **sofá** lleva tilde?', ['Es aguda y termina en vocal.', 'Es grave y termina en a.', 'Es esdrújula.'], 'So-**fá** es aguda terminada en vocal.'),
        sc('¿Cuál palabra es grave sin tilde?', ['joven', 'lápiz', 'camión'], '**Jo**-ven es grave y termina en **n**: no lleva tilde.'),
        sc('¿Qué tipo de palabra es **brújula**?', ['Esdrújula', 'Aguda', 'Grave'], '**Brú**-ju-la: esdrújula.'),
        tf('La palabra "reloj" lleva tilde porque es aguda.', false, 'Es aguda, pero termina en **j** (no en n, s o vocal): no lleva tilde.'),
      ],
    },
    {
      key: 'textos-discontinuos',
      title: 'Tablas y textos con datos',
      lessons: [
        {
          key: 'leer-tablas',
          title: 'Leer una tabla',
          md: `## Información en filas y columnas

Una **tabla** organiza datos. Primero lee el **título** de cada columna, luego busca la fila que necesitas.

${tabla}

- El deporte más votado es el **fútbol** (14).
- Hay **32** estudiantes en total (14 + 6 + 8 + 4).`,
          items: [
            sc(`${tabla}\n\n¿Qué deporte prefieren menos estudiantes?`, ['Natación', 'Baloncesto', 'Patinaje'], '**Natación** tiene el número más bajo: 4.'),
            sc(`${tabla}\n\n¿Cuántos estudiantes más prefieren fútbol que patinaje?`, ['6', '8', '14'], '14 − 8 = **6**.'),
            tf(`${tabla}\n\nEl baloncesto es el segundo deporte más votado.`, false, 'El segundo es **patinaje** (8); el baloncesto tiene 6.'),
          ],
        },
        {
          key: 'integrar-texto-y-datos',
          title: 'Texto y datos juntos',
          md: `## Leer todo junto

Muchos textos combinan **párrafos, tablas, imágenes y gráficos** (por ejemplo, un afiche o una infografía).

Para entenderlos:

1. Lee el título: ¿de qué trata?
2. Mira los datos: ¿qué compara la tabla o el gráfico?
3. Relaciona: ¿qué dice el texto sobre esos datos?
4. Saca una conclusión que **se apoye** en lo que leíste.`,
          items: [
            sc(`${tabla}\n\nUn estudiante concluye: "Al curso le gustan más los deportes de balón". ¿Por qué tiene sentido?`, ['Fútbol y baloncesto suman 20 de 32 votos.', 'Porque la natación es en piscina.', 'Porque el patinaje tiene 8 votos.'], 'Fútbol (14) + baloncesto (6) = **20**, más de la mitad de 32.'),
            sc('¿Qué debes mirar primero en una tabla?', ['Los títulos de las columnas', 'El último número', 'El color'], 'Los **títulos** dicen qué significa cada dato.'),
            tf('Una infografía combina texto, imágenes y datos.', true, 'La **infografía** integra varios tipos de información.'),
          ],
        },
      ],
      quiz: [
        sc(`${tabla}\n\n¿Cuántos estudiantes respondieron en total?`, ['32', '28', '14'], '14 + 6 + 8 + 4 = **32**.'),
        sc('¿Cómo se llama un texto que combina imágenes, datos y textos cortos para explicar un tema?', ['Infografía', 'Fábula', 'Poema'], 'Es una **infografía**.'),
        tf(`${tabla}\n\nMás de la mitad del curso prefiere el fútbol.`, false, '14 de 32 es **menos de la mitad** (la mitad sería 16).'),
        sc('Al leer un gráfico, ¿qué conclusión es válida?', ['La que se apoya en los datos que muestra.', 'La que más me gusta.', 'Cualquiera, si suena bien.'], 'Una conclusión válida **se apoya en los datos**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué tipo de relato explica el origen del mundo con dioses?', ['Mito', 'Noticia', 'Instructivo'], 'Eso es un **mito**.'),
    sc(`${leyenda}\n\n¿Cómo describe el texto a la Madremonte?`, ['Cubierta de musgo y hojas', 'Con alas de colibrí', 'Vestida de blanco'], 'Es una mujer **cubierta de musgo y hojas**.'),
    sc(`${expositivo}\n\n¿Por qué los colibríes ayudan a las plantas?`, ['Porque llevan el polen de flor en flor.', 'Porque comen insectos.', 'Porque vuelan hacia atrás.'], 'Al pasar de flor en flor **llevan el polen**.'),
    sc(`${expositivo}\n\n¿Cuántas especies de colibrí se han registrado en Colombia?`, ['Más de 160', '80', '16'], 'Más de **160** especies.'),
    sc('Completa: "Me gusta leer; ___, voy a la biblioteca cada semana."', ['por eso', 'pero', 'aunque'], '**Por eso** introduce una consecuencia.'),
    sc('¿Cuál palabra es esdrújula?', ['médico', 'mesa', 'papel'], '**Mé**-di-co: esdrújula.'),
    mc('¿Cuáles palabras están bien escritas? (marca todas)', ['lápiz', 'café'], ['arbol', 'musica'], '**Lápiz** (grave terminada en z) y **café** (aguda terminada en vocal). Árbol y música necesitan tilde.'),
    sc(`${tabla}\n\nSi 4 estudiantes cambian de natación a baloncesto, ¿cuántos preferirían baloncesto?`, ['10', '8', '6'], '6 + 4 = **10**.'),
    tf('Las leyendas solo cuentan hechos que de verdad pasaron.', false, 'Las leyendas mezclan lugares reales con **elementos fantásticos**.'),
    ord('Ordena los pasos para leer una tabla.', ['Leer el título', 'Leer los títulos de las columnas', 'Buscar la fila del dato', 'Sacar una conclusión'], 'Primero el contexto, luego los datos y al final la conclusión.'),
  ],
}
