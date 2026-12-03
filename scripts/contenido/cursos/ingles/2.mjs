import { match, ord, sc, tf, short, mc, deParejas } from '../../dsl.mjs'

export default {
  tema: 'My family, my body and my feelings',
  summary: 'La familia, partes del cuerpo, números hasta el 20, juguetes, sentimientos e instrucciones del salón en inglés para 2.º.',
  description: 'Un curso para **2.º** que presenta en inglés a la **familia**, las **partes del cuerpo**, los números hasta el **20**, los **sentimientos** y las instrucciones que se usan en clase.',
  c: 'ING-2',
  objectives: ['Presentar a los miembros de la familia.', 'Nombrar partes del cuerpo.', 'Contar del 1 al 20.', 'Expresar sentimientos sencillos.', 'Comprender instrucciones de clase.'],
  glossary: [['family', 'Familia.'], ['body', 'Cuerpo.'], ['happy', 'Feliz.'], ['sit down', 'Siéntate.']],
  modules: [
    {
      key: 'my-family',
      title: 'Mi familia',
      lessons: [
        {
          key: 'family-members',
          title: 'Family members',
          md: `## La familia

| Inglés | Español |
|---|---|
| **mother / mom** | mamá |
| **father / dad** | papá |
| **sister** | hermana |
| **brother** | hermano |
| **grandmother / grandma** | abuela |
| **grandfather / grandpa** | abuelo |

**This is my mom.** → Esta es mi mamá.`,
          items: deParejas((p) => `¿Qué significa **${p}**?`, [['brother', 'Hermano'], ['grandmother', 'Abuela'], ['father', 'Papá']], (p, e) => `**${p}** = ${e.toLowerCase()}.`),
        },
        {
          key: 'this-is-my',
          title: 'This is my…',
          md: `## Presento a mi familia

- **This is my sister. Her name is Lucía.** → Esta es mi hermana. Se llama Lucía.
- **This is my brother. His name is Juan.** → Este es mi hermano. Se llama Juan.

Usamos **her** para mujeres y **his** para hombres.`,
          items: [
            sc('¿Qué significa **This is my mom**?', ['Esta es mi mamá', 'Este es mi papá', 'Mi mamá es alta'], '**This is my mom** = Esta es mi mamá.'),
            sc('Completa: "This is my brother. ___ name is Pedro."', ['His', 'Her', 'My'], 'Para un hombre usamos **His**.'),
            sc('Completa: "This is my grandma. ___ name is Rosa."', ['Her', 'His', 'Your'], 'Para una mujer usamos **Her**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Cómo se dice **hermana** en inglés?', ['sister', 'brother', 'mother'], 'Hermana = **sister**.'),
        sc('¿Qué significa **grandpa**?', ['Abuelo', 'Papá', 'Tío'], '**grandpa** = abuelo.'),
        match('Une cada palabra con su significado.', [['mom', 'mamá'], ['dad', 'papá'], ['sister', 'hermana']], 'Miembros de la **familia**.'),
      ],
    },
    {
      key: 'body-and-numbers',
      title: 'El cuerpo y los números',
      lessons: [
        {
          key: 'my-body',
          title: 'My body',
          md: `## Partes del cuerpo

- **head** → cabeza
- **eyes** → ojos 👀
- **nose** → nariz 👃
- **mouth** → boca 👄
- **ears** → orejas 👂
- **hands** → manos ✋
- **feet** → pies 🦶

**I have two eyes and one nose.** → Tengo dos ojos y una nariz.`,
          items: [
            match('Une cada parte del cuerpo con su significado.', [['nose', 'nariz'], ['mouth', 'boca'], ['hands', 'manos']], 'Partes del **cuerpo**.'),
            sc('¿Con qué parte del cuerpo ves? **I see with my…**', ['eyes', 'ears', 'feet'], 'Vemos con los **eyes** (ojos).'),
            sc('¿Qué significa **head**?', ['Cabeza', 'Mano', 'Pie'], '**head** = cabeza.'),
          ],
        },
        {
          key: 'numbers-11-20',
          title: 'Numbers 11 to 20',
          md: `## Del 11 al 20

| | | | | |
|---|---|---|---|---|
| 11 **eleven** | 12 **twelve** | 13 **thirteen** | 14 **fourteen** | 15 **fifteen** |
| 16 **sixteen** | 17 **seventeen** | 18 **eighteen** | 19 **nineteen** | 20 **twenty** |

> Del 13 al 19 terminan en **-teen**.`,
          items: [
            sc('¿Qué número es **fifteen**?', ['15', '50', '5'], '**fifteen** = 15.'),
            sc('¿Cómo se dice **20** en inglés?', ['twenty', 'twelve', 'two'], '20 = **twenty**.'),
            sc('¿Cuánto es **ten + eight**?', ['eighteen', 'eight', 'eighty'], '10 + 8 = 18 = **eighteen**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué significa **ears**?', ['Orejas', 'Ojos', 'Pies'], '**ears** = orejas.'),
        sc('¿Qué número es **twelve**?', ['12', '20', '2'], '**twelve** = 12.'),
        sc('¿Cuántos ojos tienes? **I have ___ eyes.**', ['two', 'three', 'ten'], 'Tenemos **two** (dos) ojos.'),
      ],
    },
    {
      key: 'feelings-and-instructions',
      title: 'Sentimientos e instrucciones',
      lessons: [
        {
          key: 'feelings',
          title: 'How do you feel?',
          md: `## ¿Cómo te sientes?

- **happy** → feliz 😀
- **sad** → triste 😢
- **angry** → enojado 😠
- **tired** → cansado 😴
- **hungry** → con hambre 🍽️

**How are you? — I'm happy, thank you!** → ¿Cómo estás? — ¡Estoy feliz, gracias!`,
          items: [
            sc('¿Qué significa **sad**?', ['Triste', 'Feliz', 'Cansado'], '**sad** = triste.'),
            sc('Ganaste un premio. ¿Cómo te sientes?', ['happy', 'sad', 'angry'], 'Te sientes **happy** (feliz).'),
            sc('No has almorzado. **I am…**', ['hungry', 'happy', 'tall'], '**hungry** = con hambre.'),
          ],
        },
        {
          key: 'classroom-instructions',
          title: 'Classroom instructions',
          md: `## Instrucciones en clase

- **Sit down.** → Siéntate.
- **Stand up.** → Ponte de pie.
- **Open your book.** → Abre tu libro.
- **Close your book.** → Cierra tu libro.
- **Listen.** → Escucha.
- **Be quiet, please.** → Silencio, por favor.`,
          items: [
            sc('La profesora dice **Stand up**. ¿Qué haces?', ['Me pongo de pie', 'Me siento', 'Abro el libro'], '**Stand up** = ponte de pie.'),
            match('Une cada instrucción con su significado.', [['Sit down', 'siéntate'], ['Listen', 'escucha'], ['Open your book', 'abre tu libro']], 'Instrucciones de **clase**.'),
            tf('**Close your book** significa "cierra tu libro".', true, '**Close** = cerrar.'),
          ],
        },
      ],
      quiz: [
        sc('¿Qué significa **I am tired**?', ['Estoy cansado', 'Estoy feliz', 'Tengo hambre'], '**tired** = cansado.'),
        sc('¿Qué significa **Be quiet, please**?', ['Silencio, por favor', 'Corre, por favor', 'Canta, por favor'], '**quiet** = silencio.'),
        sc('¿Cómo respondes a **How are you?**', ['I\'m fine, thank you.', 'My name is Ana.', 'Goodbye.'], 'Se responde cómo estás: **I\'m fine, thank you.**'),
      ],
    },
  ],
  final: [
    sc('¿Qué significa **mother**?', ['Mamá', 'Hermana', 'Abuela'], '**mother** = mamá.'),
    sc('Completa: "This is my dad. ___ name is Carlos."', ['His', 'Her', 'Its'], 'Para un hombre: **His**.'),
    sc('¿Qué significa **feet**?', ['Pies', 'Manos', 'Ojos'], '**feet** = pies.'),
    sc('¿Qué número es **nineteen**?', ['19', '9', '90'], '**nineteen** = 19.'),
    sc('¿Qué significa **angry**?', ['Enojado', 'Feliz', 'Cansado'], '**angry** = enojado.'),
    sc('¿Qué haces si te dicen **Sit down**?', ['Me siento', 'Me pongo de pie', 'Salgo'], '**Sit down** = siéntate.'),
    mc('¿Cuáles son partes del cuerpo? (marca todas)', ['head', 'nose', 'hands'], ['book', 'chair'], 'Book y chair son **objetos**.'),
    short('Escribe en inglés el número **13**.', ['thirteen'], '13 = **thirteen**.'),
  ],
}
