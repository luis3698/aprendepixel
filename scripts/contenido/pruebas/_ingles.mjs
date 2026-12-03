/**
 * Inglés (55 preguntas por formulario), organizado como las 7 partes de la prueba de Saber 11:
 * 1 definiciones · 2 avisos · 3 conversaciones · 4 texto para completar (léxico) · 5 lectura literal
 * 6 lectura inferencial · 7 texto para completar (gramática). ING-1 lectura, ING-2 léxico y gramática, ING-3 uso comunicativo.
 */
import { deParejas, sc } from '../dsl.mjs'
import { bloque, conClaves, reusar } from './_comun.mjs'

const I1 = { c: 'ING-1' }
const I2 = { c: 'ING-2' }
const I3 = { c: 'ING-3' }
const def = (pares) => deParejas((d) => `Which word matches this description? **"${d}"**`, pares, (d, w) => `"${d}" → **${w}**.`, I2)

/* ───────────── Formulario A ───────────── */

const clozeLexA = `> **A town that recycles everything**
>
> In Kamikatsu, a small town in Japan, people separate their garbage into more than 40 categories. The town (1) ___ this system in 2003 because it did not want to burn its waste. Today, about 80 % of the garbage is recycled or (2) ___. Residents wash and (3) ___ every bottle before taking it to the recycling center. At first, many people (4) ___ about the extra work, but now they are proud of their town. Visitors from other countries come to (5) ___ how the system works. The town's goal is to (6) ___ zero waste.`

const lecturaA = `> **The girl who counts birds**
>
> Every Saturday at 5 a.m., fifteen-year-old Laura leaves her house in Mocoa with binoculars and a notebook. She is part of a group of young people who count the birds in the forests around the town. The data they collect is sent to a university in Bogotá, where scientists use it to study how birds respond to climate change. "At the beginning, I only knew five or six species," Laura says. "Now I can identify more than a hundred by their songs." Last year, her group discovered a bird that had never been recorded in the region. Laura wants to study biology, but she says the most important thing she has learned is patience: "Birds don't appear when you want them to. You have to wait in silence."`

const inferenciaA = `> **Should students wear uniforms?**
>
> Supporters of school uniforms argue that they reduce bullying, because students cannot be judged by the brand of their clothes. They also say uniforms save time in the morning. However, critics point out that uniforms can be expensive for families with several children, and that they limit students' self-expression. Interestingly, studies have not found clear evidence that uniforms improve academic results. Perhaps the debate is less about clothes and more about what kind of school community we want to build.`

const clozeGramA = `> **My first job**
>
> Last summer I (1) ___ my first job at a bakery in my neighborhood. I (2) ___ every morning at 5 a.m., which was really hard for me. The owner, Don Jorge, (3) ___ me how to make bread and pandebonos. By the end of the summer, I (4) ___ how to prepare five different products. If I (5) ___ the chance, I would work there again next year. Now I understand (6) ___ my parents always say that work teaches responsibility. Since that summer, I (7) ___ saving money for university. I hope I (8) ___ study gastronomy one day. It was (9) ___ experience I have ever had.`

const A = [
  ...reusar('saber11-ingles-1', ['i1-saturday', 'i2-families', 'i3-next-year', 'i4-found', 'i5-sign', 'i6-welcome', 'i7-any', 'i8-how-long'], { 'i1-saturday': 4 }),
  ...conClaves('ina-p1', def([['A person who writes news for a newspaper.', 'journalist'], ['A place where you can see old and valuable objects.', 'museum'], ['You use it to cut paper.', 'scissors'], ['A person who flies a plane.', 'pilot'], ['A machine that keeps food cold.', 'fridge']])),
  ...conClaves('ina-p2', [
    sc('**"Please turn off your mobile phone during the performance."** Where can you see this notice?', ['In a theater', 'In a supermarket', 'At a bus stop'], '*Performance* → **theater**.', I3),
    sc('**"Children under 12 must be accompanied by an adult."** Where can you see this notice?', ['At a swimming pool', 'In a bakery', 'In a library book'], 'Supervisión de niños → **swimming pool**.', I3),
    sc('**"Keep out of reach of children."** Where can you see this notice?', ['On a medicine box', 'On a school door', 'On a bus'], 'Advertencia de **medicamentos**.', I3),
    sc('**"Platform 3: train to the airport."** Where can you see this notice?', ['At a train station', 'At a hospital', 'In a park'], '*Platform, train* → **station**.', I3),
    sc('**"Do not disturb."** Where can you see this notice?', ['On a hotel room door', 'On a beach', 'On a classroom board'], 'Típico de **hoteles**.', I3),
    sc('**"Sale! 50 % off all shoes this week."** What does it mean?', ['Shoes cost half price this week', 'Shoes are free', 'The shop is closed', 'Shoes are more expensive'], '*50 % off* = **mitad de precio**.', I3),
  ]),
  ...conClaves('ina-p3', [
    sc('**"I\'m really sorry, I broke your pencil."**', ['Don\'t worry about it.', 'You\'re welcome.', 'Congratulations!'], 'A una disculpa: **Don\'t worry**.', I3),
    sc('**"Could you help me carry these boxes?"**', ['Sure, no problem.', 'Yes, I could boxes.', 'I\'m 17.'], 'Aceptar ayudar: **Sure, no problem**.', I3),
    sc('**"How often do you go to the gym?"**', ['Three times a week.', 'For two years.', 'At the gym.'], '*How often* = frecuencia.', I3),
    sc('**"What a beautiful dress!"**', ['Thank you! It was a gift.', 'Yes, I dress.', 'You\'re welcome.'], 'Ante un cumplido: **Thank you**.', I3),
    sc('**"Shall we take a taxi or the bus?"**', ['Let\'s take the bus. It\'s cheaper.', 'Yes, we shall.', 'I took a taxi yesterday.'], 'Responde la **elección**.', I3),
    sc('**"I\'ve got an exam tomorrow."**', ['Good luck!', 'Congratulations!', 'Happy birthday!'], 'Antes de un examen: **Good luck!**', I3),
    sc('**"Is it OK if I open the window?"**', ['Of course, go ahead.', 'Yes, it is a window.', 'No, I\'m fine.'], 'Dar permiso: **Of course, go ahead**.', I3),
    sc('**"Where did you buy that bag?"**', ['At the shopping center near my house.', 'Last week.', 'Because I needed it.'], '*Where* pregunta el **lugar**.', I3),
  ]),
  ...conClaves('ina-p4', bloque(clozeLexA, [
    sc('Which word goes in (1)?', ['started', 'opened', 'did'], '*Start a system*.', I2),
    sc('Which word goes in (2)?', ['reused', 'burned', 'bought'], 'Junto a *recycled*: **reused**.', I2),
    sc('Which word goes in (3)?', ['clean', 'drink', 'throw'], 'Lavar y **limpiar** cada botella.', I2),
    sc('Which word goes in (4)?', ['complained', 'enjoyed', 'decided'], 'Se quejaron del **trabajo extra**.', I2),
    sc('Which word goes in (5)?', ['learn', 'forget', 'stop'], 'Vienen a **aprender** cómo funciona.', I2),
    sc('Which word goes in (6)?', ['reach', 'arrive', 'get to it'], '*Reach zero waste*.', I2),
  ])),
  ...conClaves('ina-p5', bloque(lecturaA, [
    sc('Where does Laura live?', ['In Mocoa', 'In Bogotá', 'In Medellín'], 'She leaves her house **in Mocoa**.', I1),
    sc('What time does Laura leave her house on Saturdays?', ['At 5 a.m.', 'At 5 p.m.', 'At noon'], '**At 5 a.m.**', I1),
    sc('What happens to the data the group collects?', ['It is sent to a university in Bogotá', 'It is sold to tourists', 'It is published in a newspaper', 'It is thrown away'], 'It is sent **to a university in Bogotá**.', I1),
    sc('How many species can Laura identify now?', ['More than a hundred', 'Five or six', 'Fifteen', 'Exactly fifty'], '"**More than a hundred** by their songs".', I1),
    sc('What did Laura\'s group discover last year?', ['A bird never recorded in the region', 'A new university', 'A new forest', 'A lost notebook'], 'A bird that had **never been recorded** there.', I1),
    sc('What does Laura want to study?', ['Biology', 'Music', 'Medicine'], 'She wants to study **biology**.', I1),
    sc('According to Laura, what is the most important thing she has learned?', ['Patience', 'Speed', 'Mathematics'], '"The most important thing… is **patience**".', I1),
  ])),
  ...conClaves('ina-p6', bloque(inferenciaA, [
    sc('What is the main purpose of the text?', ['To present arguments for and against school uniforms', 'To sell uniforms', 'To describe a school in Japan', 'To prove that uniforms improve grades'], 'Presenta **ambas posturas**.', I1),
    sc('What does "However" introduce in the text?', ['The critics\' arguments', 'A conclusion', 'An example of bullying', 'A new topic'], 'Introduce las **críticas**.', I1),
    sc('What can we infer about the studies mentioned?', ['They do not support the idea that uniforms improve academic results', 'They prove uniforms improve grades', 'They were done by uniform companies', 'They show uniforms are cheap'], '"Have not found clear evidence".', I1),
    sc('What does "self-expression" mean in the text?', ['Showing your personality', 'Saving money', 'Getting good grades', 'Wearing the same clothes'], 'Expresar **quién eres**.', I1),
    sc('What does the author suggest in the last sentence?', ['The debate is really about the kind of school community people want', 'Uniforms should be banned', 'Uniforms are the most important topic', 'Students should choose their schools'], 'Lleva el debate a otro **nivel**.', I1),
    sc('What is the author\'s attitude?', ['Balanced and reflective', 'Completely against uniforms', 'Completely in favor of uniforms', 'Angry'], 'Presenta ambas posturas y **reflexiona**.', I1),
  ])),
  ...conClaves('ina-p7', bloque(clozeGramA, [
    sc('Which word goes in (1)?', ['got', 'get', 'have got'], 'Pasado: **got**.', I2),
    sc('Which word goes in (2)?', ['had to wake up', 'have to wake up', 'must woke up'], 'Obligación en pasado: **had to**.', I2),
    sc('Which word goes in (3)?', ['taught', 'teached', 'teaches'], 'Pasado irregular: **taught**.', I2),
    sc('Which word goes in (4)?', ['knew', 'know', 'knows'], 'Pasado: **knew**.', I2),
    sc('Which word goes in (5)?', ['had', 'have', 'will have'], 'Segundo condicional: **had**.', I2),
    sc('Which word goes in (6)?', ['why', 'what', 'who'], '*Understand **why***.', I2),
    sc('Which word goes in (7)?', ['have been', 'was', 'am'], 'Presente perfecto continuo con *since*: **have been**.', I2),
    sc('Which word goes in (8)?', ['can', 'could to', 'will can'], '*I hope I **can** study*.', I2),
    sc('Which word goes in (9)?', ['the best', 'the better', 'best'], 'Superlativo con *ever*: **the best**.', I2),
  ])),
]

/* ───────────── Formulario B ───────────── */

const clozeLexB = `> **Coffee: from the farm to your cup**
>
> Colombia is famous (1) ___ its coffee. Most coffee farms are small and (2) ___ by families. The coffee cherries are picked by hand when they are (3) ___ and red. Then the beans are washed and (4) ___ in the sun. After that, they are sold to companies that roast them. Coffee farmers face many (5) ___, such as low prices and climate change. That is why some of them now sell their coffee directly to (6) ___ abroad.`

const lecturaB = `> **A library on a donkey**
>
> For more than twenty years, Luis Soriano, a teacher from La Gloria, in Magdalena, has carried books to remote villages on the backs of two donkeys, Alfa and Beto. His project, called *Biblioburro*, started because he saw that many children in rural areas had no books at home. Every weekend he walks for hours to reach the villages, where children wait for him to read stories aloud. Over the years, his project has received donations from many countries, and he built a small library in his town. In 2010 he was recognized as a hero by an international news channel. "A book is a door," he says, "and every child deserves to open it."`

const inferenciaB = `> **Are we too connected?**
>
> A recent survey of teenagers found that most of them check their phones within ten minutes of waking up. Many said they feel anxious when they cannot see their notifications. Psychologists call this "fear of missing out". On the other hand, the same teenagers said that social networks help them feel close to friends who live far away. Experts do not recommend abandoning technology; instead, they suggest small habits, like keeping the phone out of the bedroom at night.`

const clozeGramB = `> **A trip to remember**
>
> Two years ago, my class (1) ___ to San Andrés for a school trip. We (2) ___ never seen such blue water before. On the second day, while we (3) ___ near the beach, it started to rain heavily. We ran to a small restaurant, (4) ___ a woman served us delicious fried fish. She told us that she (5) ___ on the island all her life. If it (6) ___ not rained, we would never have met her. I (7) ___ forget that trip. I would like (8) ___ there again someday.`

const B = [
  ...reusar('simulacro-saber11-1', ['i1-notice', 'i2-present-perfect', 'i3-superlative', 'i4-birdwatching', 'i5-why'], { 'i4-birdwatching': 2 }),
  ...reusar('simulacro-saber11-2', ['in1-why', 'in2-where', 'in3-goes', 'in4-coffee', 'in5-if'], { 'in1-why': 2 }),
  ...conClaves('inb-p1', def([['A person who takes care of sick people in a hospital.', 'nurse'], ['A place where you can watch films on a big screen.', 'cinema'], ['You need it to open a door.', 'key'], ['A person who designs houses and buildings.', 'architect'], ['Something you wear on your wrist to know the time.', 'watch']])),
  ...conClaves('inb-p2', [
    sc('**"Wet paint. Do not touch."** Where can you see this notice?', ['On a recently painted wall or bench', 'On a menu', 'On a book'], 'Advertencia de **pintura fresca**.', I3),
    sc('**"Return your trays here."** Where can you see this notice?', ['In a cafeteria', 'In a classroom', 'On a bus'], '*Trays* → **cafeteria**.', I3),
    sc('**"Visiting hours: 2 p.m. to 6 p.m."** Where can you see this notice?', ['At a hospital', 'At a beach', 'In a forest'], 'Horario de visitas → **hospital**.', I3),
    sc('**"Mind your head."** What does it mean?', ['Be careful, the ceiling or door is low', 'Think carefully', 'Wear a hat', 'Turn your head'], 'Advierte de un **techo bajo**.', I3),
    sc('**"Tickets cannot be refunded."** What does it mean?', ['You will not get your money back', 'Tickets are free', 'You can change the ticket for free', 'Tickets are sold out'], '*Refund* = **devolver el dinero**.', I3),
  ]),
  ...conClaves('inb-p3', [
    sc('**"Would you like to come to my party on Saturday?"**', ['I\'d love to, thanks!', 'Yes, I like parties yesterday.', 'It\'s Saturday.'], 'Aceptar una invitación: **I\'d love to**.', I3),
    sc('**"I can\'t find my keys anywhere."**', ['Have you looked in your bag?', 'You\'re welcome.', 'Nice to meet you.'], 'Ofrece una **sugerencia**.', I3),
    sc('**"How much does this T-shirt cost?"**', ['It\'s 35,000 pesos.', 'It\'s blue.', 'It\'s from Bogotá.'], '*How much* = precio.', I3),
    sc('**"Excuse me, is this seat free?"**', ['Yes, please sit down.', 'No, I\'m not free tomorrow.', 'Yes, it\'s free of charge.'], 'Responde si el **puesto** está libre.', I3),
    sc('**"I got the scholarship!"**', ['That\'s fantastic! Well done!', 'Oh, I\'m sorry.', 'Never mind.'], 'Ante una buena noticia: **Well done!**', I3),
    sc('**"Do you mind if I use your charger?"**', ['Not at all. Here you are.', 'Yes, I mind charger.', 'I don\'t have a phone call.'], '*Not at all* = no me molesta.', I3),
    sc('**"What\'s the weather like in Tunja?"**', ['It\'s usually cold and cloudy.', 'I like it.', 'It\'s a city.'], 'Describe el **clima**.', I3),
    sc('**"Let\'s meet at the library at four."**', ['OK, see you there.', 'I met her at four.', 'The library is old.'], 'Acepta la **cita**.', I3),
  ]),
  ...conClaves('inb-p4', bloque(clozeLexB, [
    sc('Which word goes in (1)?', ['for', 'of', 'by'], '*Famous **for***.', I2),
    sc('Which word goes in (2)?', ['run', 'ran', 'running'], 'Pasiva: *are **run** by families*.', I2),
    sc('Which word goes in (3)?', ['ripe', 'green', 'dry'], 'Se recogen **maduras** (ripe).', I2),
    sc('Which word goes in (4)?', ['dried', 'cooked', 'frozen'], 'Se **secan** al sol.', I2),
    sc('Which word goes in (5)?', ['challenges', 'advantages', 'holidays'], 'Enfrentan **retos**.', I2),
    sc('Which word goes in (6)?', ['customers', 'farmers', 'teachers'], 'Venden a **clientes** en el exterior.', I2),
  ])),
  ...conClaves('inb-p5', bloque(lecturaB, [
    sc('What is Luis Soriano\'s job?', ['He is a teacher', 'He is a farmer', 'He is a doctor'], 'He is **a teacher**.', I1),
    sc('What are the names of the donkeys?', ['Alfa and Beto', 'Luis and Gloria', 'Bibli and Burro'], '**Alfa and Beto**.', I1),
    sc('Why did he start the project?', ['Many rural children had no books at home', 'He wanted to sell donkeys', 'The government asked him', 'He wanted to travel'], 'Because **children had no books**.', I1),
    sc('When does he visit the villages?', ['Every weekend', 'Every morning', 'Once a year'], '**Every weekend**.', I1),
    sc('What do the children do when he arrives?', ['They listen to stories read aloud', 'They ride the donkeys', 'They sell books'], 'He **reads stories aloud**.', I1),
    sc('What did he build with the help of donations?', ['A small library in his town', 'A school in Bogotá', 'A farm'], '**A small library**.', I1),
    sc('What happened in 2010?', ['He was recognized as a hero by an international channel', 'He stopped the project', 'He bought two more donkeys'], 'Recognized **as a hero**.', I1),
  ])),
  ...conClaves('inb-p6', bloque(inferenciaB, [
    sc('What is the main idea of the text?', ['Phones affect teenagers in positive and negative ways, and small habits can help', 'Teenagers should stop using phones', 'Social networks are always bad', 'Psychologists sell phones'], 'Presenta **ambos lados** y una sugerencia.', I1),
    sc('What does "fear of missing out" refer to?', ['Anxiety about not seeing what others are doing', 'Fear of the dark', 'Fear of losing the phone', 'Fear of exams'], 'Ansiedad por **perderse algo**.', I1),
    sc('What does "On the other hand" introduce?', ['A positive aspect of social networks', 'Another negative effect', 'The conclusion', 'An example of anxiety'], 'Introduce un **aspecto positivo**.', I1),
    sc('What do experts recommend?', ['Small habits, like keeping the phone out of the bedroom', 'Throwing phones away', 'Using phones all night', 'Never talking to friends'], 'Recomiendan **pequeños hábitos**.', I1),
    sc('What can we infer about the survey?', ['Checking the phone early is very common among teenagers', 'Teenagers never use phones', 'The survey was about adults', 'Only one teenager answered'], '"**Most of them** check their phones…".', I1),
    sc('What is the tone of the text?', ['Informative and balanced', 'Humorous', 'Angry', 'Romantic'], 'Es **informativo y equilibrado**.', I1),
  ])),
  ...conClaves('inb-p7', bloque(clozeGramB, [
    sc('Which word goes in (1)?', ['went', 'goes', 'has gone'], 'Pasado con *two years ago*: **went**.', I2),
    sc('Which word goes in (2)?', ['had', 'have', 'has'], 'Pasado perfecto: **had** never seen.', I2),
    sc('Which word goes in (3)?', ['were walking', 'walked', 'are walking'], 'Acción en progreso con *while*: **were walking**.', I2),
    sc('Which word goes in (4)?', ['where', 'which', 'who'], 'Lugar: **where**.', I2),
    sc('Which word goes in (5)?', ['had lived', 'lives', 'will live'], 'Estilo indirecto: **had lived**.', I2),
    sc('Which word goes in (6)?', ['had', 'has', 'would'], 'Tercer condicional: *If it **had** not rained*.', I2),
    sc('Which word goes in (7)?', ['will never', 'never will to', 'don\'t never'], '*I **will never** forget*.', I2),
    sc('Which word goes in (8)?', ['to go', 'going', 'go'], '*Would like **to go***.', I2),
  ])),
]

export const INGLES_A = A
export const INGLES_B = B
