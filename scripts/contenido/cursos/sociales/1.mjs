import { match, ord, sc, tf, mc } from '../../dsl.mjs'

export default {
  tema: 'Yo, mi familia y mi escuela',
  summary: 'Quién soy, mi familia, mi escuela, normas de convivencia y mi barrio, para 1.º.',
  description: 'Un curso para **1.º** que empieza por lo más cercano: **quién soy**, cómo es mi familia, cómo convivo en la escuela y qué hay en mi barrio o vereda. Aprenderás que todos somos distintos y que las normas nos ayudan a vivir juntos.',
  c: 'SC-1',
  objectives: ['Reconocerme como una persona única con derechos.', 'Identificar los tipos de familia y sus roles.', 'Conocer las personas y espacios de la escuela.', 'Seguir normas de convivencia.', 'Reconocer lugares de mi barrio o vereda.'],
  glossary: [['familia', 'Grupo de personas que se cuidan y viven unidas por el cariño.'], ['norma', 'Regla que nos ayuda a convivir.'], ['vereda', 'Parte de un municipio en el campo.']],
  modules: [
    {
      key: 'yo-y-mi-familia',
      title: 'Yo y mi familia',
      lessons: [
        {
          key: 'quien-soy',
          title: '¿Quién soy?',
          md: `## Soy único

Cada persona tiene un **nombre**, una **edad**, gustos y una historia. Nadie es exactamente igual a otro.

- Tengo un **nombre** que me identifica.
- Tengo un **cuerpo** que debo cuidar.
- Tengo **gustos**: colores, juegos, comidas.
- Tengo **derechos**: a jugar, a estudiar, a ser cuidado y querido.

> Ser diferentes nos hace especiales. ¡Respetemos las diferencias!`,
          items: [
            tf('Todas las personas son exactamente iguales.', false, 'Cada persona es **única**: tiene su nombre, sus gustos y su historia.'),
            sc('¿Qué me identifica ante los demás?', ['Mi nombre', 'Mi juguete favorito', 'El color de mi maleta'], 'El **nombre** nos identifica.'),
            mc('¿Cuáles son derechos de los niños y las niñas? (marca todos)', ['Jugar', 'Estudiar', 'Ser cuidado'], ['Trabajar en una fábrica'], 'Los niños tienen derecho a **jugar, estudiar y ser cuidados**, no a trabajar.'),
          ],
        },
        {
          key: 'mi-familia',
          title: 'Mi familia',
          md: `## Hay muchas clases de familias

- Familias con **papá, mamá e hijos**.
- Familias con **mamá o papá** solo.
- Familias con **abuelos, tíos o primos** que viven juntos.
- Familias que **adoptan** hijos.

Lo importante es que en la familia **nos cuidamos y nos queremos**.

En casa todos ayudamos: tender la cama, recoger los juguetes, poner la mesa.`,
          items: [
            tf('Todas las familias tienen el mismo número de personas.', false, 'Hay familias **grandes y pequeñas**, y todas son valiosas.'),
            sc('¿Qué es lo más importante en una familia?', ['Cuidarnos y querernos', 'Tener una casa grande', 'Tener muchos juguetes'], 'Lo importante es **el cariño y el cuidado**.'),
            sc('¿Cómo puedes ayudar en casa?', ['Recogiendo mis juguetes', 'Dejando todo tirado', 'Gritando'], 'Todos podemos ayudar con **tareas sencillas**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Quiénes pueden formar una familia?', ['Personas que se cuidan y se quieren', 'Solo personas del mismo color', 'Solo vecinos'], 'Una familia se une por **el cariño y el cuidado**.'),
        tf('Tener gustos distintos a los de mis amigos está bien.', true, 'Las diferencias **nos hacen especiales**.'),
        sc('¿Cuál es un deber en casa?', ['Ayudar a poner la mesa', 'Romper los platos', 'No hablar con nadie'], 'Ayudar es un **deber** de todos.'),
      ],
    },
    {
      key: 'mi-escuela',
      title: 'Mi escuela',
      lessons: [
        {
          key: 'personas-de-la-escuela',
          title: 'Las personas de mi escuela',
          md: `## ¿Quiénes trabajan en la escuela?

| Persona | Qué hace |
|---|---|
| **Profesor o profesora** | Enseña y nos guía |
| **Rector o rectora** | Dirige la escuela |
| **Compañeros** | Aprenden y juegan conmigo |
| **Personal de aseo** | Mantiene limpia la escuela |
| **Vigilante** | Cuida la entrada |

Todos merecen **respeto** y un saludo amable.`,
          items: [
            match('Une cada persona con lo que hace.', [['Profesora', 'enseña'], ['Rector', 'dirige la escuela'], ['Personal de aseo', 'mantiene limpia la escuela']], 'Cada persona tiene un trabajo importante.'),
            sc('¿Cómo debemos tratar a las personas de la escuela?', ['Con respeto', 'Con gritos', 'Ignorándolas'], 'Todos merecen **respeto**.'),
            tf('Los compañeros de clase también son parte de la escuela.', true, 'Los **compañeros** aprenden y juegan contigo.'),
          ],
        },
        {
          key: 'normas-de-convivencia',
          title: 'Normas para convivir',
          md: `## ¿Para qué sirven las normas?

Las **normas** nos ayudan a vivir juntos en paz.

En el salón:
- **Levantar la mano** para hablar.
- **Escuchar** cuando otro habla.
- **Compartir** los materiales.
- **Cuidar** lo que es de todos.

Si hay un problema, **hablamos** y buscamos una solución, sin pegar ni insultar.`,
          items: [
            sc('Quieres decir algo en clase. ¿Qué haces?', ['Levanto la mano', 'Grito fuerte', 'Interrumpo a la profesora'], 'Levantar la mano permite que **todos** podamos hablar.'),
            sc('Un compañero tomó tu lápiz sin permiso. ¿Qué es lo mejor?', ['Hablar con él con calma', 'Pegarle', 'Romper su cuaderno'], 'Los problemas se resuelven **hablando**.'),
            tf('Las normas ayudan a que todos convivamos mejor.', true, 'Esa es su **razón de ser**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Quién dirige la escuela?', ['El rector o la rectora', 'El vigilante', 'Un estudiante'], 'El **rector** dirige la escuela.'),
        sc('¿Cuál es una norma del salón?', ['Escuchar cuando otro habla', 'Correr por las mesas', 'Hablar todos a la vez'], 'Escuchar es una norma de **respeto**.'),
        tf('Si alguien me molesta, puedo pegarle.', false, 'Los problemas se resuelven **hablando** o pidiendo ayuda a un adulto.'),
      ],
    },
    {
      key: 'mi-barrio-o-vereda',
      title: 'Mi barrio o mi vereda',
      lessons: [
        {
          key: 'lugares-de-mi-barrio',
          title: 'Lugares de mi barrio',
          md: `## Lugares que nos sirven a todos

En el barrio o la vereda hay lugares importantes:

- **Escuela**: para aprender.
- **Puesto de salud u hospital**: para curarnos.
- **Tienda o plaza de mercado**: para comprar alimentos.
- **Parque**: para jugar.
- **Iglesia o lugar de encuentro**: para reunirse.

En el **campo** hay veredas, fincas, ríos y caminos. En la **ciudad** hay barrios, calles y edificios.`,
          items: [
            match('Une cada lugar con para qué sirve.', [['Puesto de salud', 'curarnos'], ['Parque', 'jugar'], ['Tienda', 'comprar alimentos']], 'Cada lugar presta un **servicio** a la comunidad.'),
            sc('¿Dónde hay más fincas y potreros?', ['En el campo', 'En el centro de la ciudad', 'En un centro comercial'], 'Las fincas están en el **campo**.'),
            tf('El parque es un lugar que todos debemos cuidar.', true, 'Los lugares **públicos** son de todos.'),
          ],
        },
        {
          key: 'cuidar-lo-publico',
          title: 'Cuidamos lo de todos',
          md: `## Lo público es de todos

Las calles, los parques, la escuela y los ríos son **de todos**. Si los cuidamos, todos podemos disfrutarlos.

¿Cómo los cuidamos?
1. Botar la basura en la **caneca**.
2. No rayar paredes ni pupitres.
3. Cuidar las plantas y los animales.
4. Cerrar la llave del agua.`,
          items: [
            ord('Ordena lo que debes hacer con un empaque vacío en el parque.', ['Guardarlo', 'Buscar una caneca', 'Botarlo en la caneca'], 'Así mantenemos **limpio** el parque.'),
            sc('¿Cuál acción cuida lo público?', ['Botar la basura en la caneca', 'Rayar las paredes', 'Arrancar las flores del parque'], 'Botar la basura en la caneca **cuida** lo de todos.'),
            sc('¿De quién son los parques y las calles?', ['De todos', 'Solo del alcalde', 'De nadie'], 'Los lugares públicos son **de todos**.'),
          ],
        },
      ],
      quiz: [
        sc('¿Para qué sirve el puesto de salud?', ['Para atender a los enfermos', 'Para jugar fútbol', 'Para comprar ropa'], 'Allí nos **curan**.'),
        tf('Rayar las paredes de la escuela está bien.', false, 'Debemos **cuidar** lo que es de todos.'),
        sc('¿Cómo se llaman las partes de un municipio en el campo?', ['Veredas', 'Barrios', 'Edificios'], 'En el campo hay **veredas**.'),
      ],
    },
  ],
  final: [
    sc('¿Qué hace única a cada persona?', ['Su nombre, sus gustos y su historia', 'Su ropa', 'Su maleta'], 'Cada persona es **única**.'),
    sc('¿Qué une a una familia?', ['El cariño y el cuidado', 'El dinero', 'El tamaño de la casa'], 'La familia se une por **el cariño**.'),
    sc('¿Qué haces si quieres hablar en clase?', ['Levantar la mano', 'Gritar', 'Interrumpir'], 'Levantar la mano es una **norma**.'),
    sc('¿Quién enseña en la escuela?', ['El profesor o la profesora', 'El vigilante', 'El rector'], 'El **profesor** enseña.'),
    tf('Los lugares públicos, como el parque, son de todos.', true, 'Por eso todos los **cuidamos**.'),
    sc('¿Dónde compramos los alimentos?', ['En la tienda o la plaza de mercado', 'En el puesto de salud', 'En la escuela'], 'En la **tienda** o la **plaza de mercado**.'),
  ],
}
