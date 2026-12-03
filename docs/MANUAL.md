# Manual de AprendePixel

Manual de entrega: qué hace la plataforma, cómo se usa con cada tipo de cuenta, cómo se instala y configura, y cómo se opera en el día a día.

## Contenido

1. [Visión general](#1-visión-general)
2. [Tipos de cuenta](#2-tipos-de-cuenta)
3. [Manual del estudiante](#3-manual-del-estudiante)
4. [Manual del docente](#4-manual-del-docente)
5. [Manual del acudiente](#5-manual-del-acudiente)
6. [Manual del editor de contenido](#6-manual-del-editor-de-contenido)
7. [Manual del administrador](#7-manual-del-administrador)
8. [Instalación paso a paso](#8-instalación-paso-a-paso)
9. [Configurar el proyecto real de Firebase](#9-configurar-el-proyecto-real-de-firebase)
10. [Operación y mantenimiento](#10-operación-y-mantenimiento)
11. [Seguridad](#11-seguridad)
12. [Solución de problemas](#12-solución-de-problemas)

---

## 1. Visión general

AprendePixel es una plataforma educativa gratuita, con estilo de videojuego retro, para estudiantes de 1.º a 11.º en Colombia. Trabaja las cinco áreas de las pruebas Saber: Lectura Crítica, Matemáticas, Sociales y Ciudadanas, Ciencias Naturales e Inglés.

| Pieza | Para qué sirve |
|---|---|
| **MySQL 8.4** (Docker en local) | Guarda todo: usuarios, perfiles, cursos, progreso, puntos, grupos, paquetes, notificaciones. |
| **Firebase Authentication** | Guarda las contraseñas y envía los correos de verificación y de recuperación. |
| **Firebase Cloud Messaging** | Envía las notificaciones push al celular o al computador. |
| **Firebase AI Logic (Gemini)** | Genera las respuestas del chat educativo «Tutor Pixel». |
| **Nuxt 4** | El sitio web y la API del servidor, en un mismo proyecto. |

> Los datos **no** se guardan en Firebase: Firebase solo se usa para el acceso, las notificaciones y el chat.

## 2. Tipos de cuenta

| Rol | Qué puede hacer | Dónde entra |
|---|---|---|
| Estudiante | Estudiar, practicar, presentar simulacros, ganar puntos y avatares | `/perfil` |
| Docente | Crear grupos, asignar cursos y pruebas, ver el avance | `/docente` |
| Acudiente | Ver el avance del estudiante vinculado | `/acudiente` |
| Editor | Crear y revisar contenido | `/editor/cursos` |
| Administrador | Todo lo anterior y el sitio de administración | `/admin` |

Una cuenta puede tener varios roles (por ejemplo, administrador y editor).

## 3. Manual del estudiante

### Crear la cuenta
1. Entra a **Ingresar** y escribe tu correo. Si no tienes cuenta, el sitio te lleva al registro.
2. Elige un apodo (alias), una contraseña y el tipo de cuenta **Estudiante**.
3. Si tu colegio te dio un **código de colegio** (formato `PX-XXXXXXX`), escríbelo: tu cuenta queda ligada a ese colegio.
4. Abre el enlace que llega a tu correo para verificar la cuenta.
5. En la bienvenida elige grado, departamento, municipio, colegio y avatar.

### Estudiar
- **Cursos**: hay **un curso por cada grado (1.º a 11.º) y cada área** (Lectura, Matemáticas, Sociales, Ciencias Naturales e Inglés): 55 en total. Cada curso sigue los Derechos Básicos de Aprendizaje (DBA) y los Estándares Básicos de Competencias del MEN para su grado, y recomienda el del grado anterior como base. El catálogo se filtra por área, grado, dificultad y duración; el botón «Para mi grado» filtra automáticamente.
- **Más actividades a mayor grado**: un curso de 1.º tiene 3 módulos, 6 lecciones y 33 actividades; uno de 11.º tiene 5 módulos, 10 lecciones y 91 actividades, y la dificultad también sube. En Matemáticas, la **multiplicación y la división** empiezan en 2.º.
- **Lecciones**: cada lección tiene explicación, palabras clave, lectura en voz alta y preguntas de práctica con pistas y explicación.
- **Retos de módulo y evaluación final**: al aprobarlos se completa el curso y se obtiene el **certificado** (con código de verificación).
- **Jefe final del módulo**: cada reto de módulo es una batalla contra un jefe pixel art (la evaluación final es el «jefe supremo»). Mientras respondes, tus ataques se cargan; al entregar, la batalla se repite pregunta por pregunta: cada acierto le quita vida al jefe y cada error te quita un corazón. Vencer al jefe es lo mismo que aprobar. En la página del curso ves qué jefes ya venciste.
- **«Explícamelo distinto»**: debajo de cada lección, y en cada pregunta de práctica que fallas, puedes pedirle al Tutor Pixel (IA) otra explicación: con un ejemplo de la vida diaria, paso a paso, más sencilla o con una comparación. En las preguntas, el tutor explica el concepto sin darte la respuesta.
- **Rutas de aprendizaje**: una ruta por grado (los cinco cursos de ese grado) y «Rumbo a Saber 11» (los cursos de 9.º a 11.º).
- **Mapa de mundos**: cada área es un mundo pixel art con una estación por grado.
- **Práctica adaptativa**: las preguntas suben o bajan de dificultad según tus respuestas.
- **Repaso**: las preguntas que fallaste vuelven a los 1, 3, 7, 14 y 30 días.
- **Tarjetas de memoria** (Cursos → Tarjetas, `/tarjetas`): las palabras clave del glosario de tus cursos. Piensas qué significa la palabra, volteas la tarjeta (clic o Espacio) y dices si la sabías (teclas 1 y 2). Las que te cuestan vuelven mañana y las que dominas, a los 3, 7, 14 y 30 días. Cada sesión trae hasta 15 tarjetas (como máximo 8 nuevas) y puedes filtrar por curso.
- **Diagnóstico**: 10 preguntas que recomiendan cursos.
- **Simulacros tipo Saber** (3.º, 5.º, 9.º y 11): con tiempo límite. No son oficiales. Los de **Saber 11 tienen la misma cantidad de preguntas que el examen real** (Guía de orientación Saber 11 del ICFES): por área, Lectura Crítica 41, Matemáticas 50, Sociales y Ciudadanas 50, Ciencias Naturales 58 e Inglés 55; y un simulacro completo de 254 preguntas en dos sesiones de 4 h 30 min (120 y 134 preguntas), con preguntas distintas a las de los simulacros por área.
- **Análisis del simulacro**: al entregar un simulacro (y en «Ver mi último resultado») aparece un análisis: cuánto mejoraste frente a tu intento anterior en cada competencia, tu tiempo promedio por pregunta y las que más te tardaron, las preguntas en las que cambiaste la respuesta varias veces (dudas), las que dejaste sin responder y qué competencias repasar primero.

### Motivación
- **Puntos y niveles** por aprendizaje real (no se suman dos veces por lo mismo).
- **Racha**: estudia al menos una lección o práctica al día. Cada semana recibes un protector de racha.
- **Retos dinámicos** (perfil → Retos): hay retos diarios y semanales que dan puntos, más «misiones» que cambian según tu progreso: salvar tu racha, continuar tu siguiente lección, terminar un curso que llevas a más del 50 %, repasar, explorar un área nueva, presentar el diagnóstico o un simulacro. Cuando cumples un reto pasa a «Cumplidos» y aparece otro.
- **Celebraciones**: al acertar una pregunta aparece una animación breve con confeti pixel y Pixi saltando. Al ganar una insignia, cumplir un reto o completar un curso aparece una tarjeta grande con la insignia girando; se cierra sola o con su botón y no bloquea la página. Con «movimiento reducido» (del sistema o del menú **Aa**) las animaciones se muestran quietas.
- **Pixi**: la mascota de la página de inicio; sus ojos siguen el cursor (o el último toque en pantallas táctiles) y parpadea.
- **Insignias**: 18 en total.
- **Avatares**: 20 en total. 6 están libres desde el inicio y 14 se desbloquean con insignias (la galería de avatares dice cómo ganar cada uno).
- **Ligas semanales** (`/ligas`, también desde Puntajes): cada lunes entras a un grupo de hasta 20 estudiantes de tu liga (Bronce, Plata, Oro, Esmeralda y Diamante) en cuanto sumas puntos. Al cerrar la semana (domingo a medianoche, hora de Colombia) los primeros suben de liga y los últimos bajan; si no sumas puntos en la semana, bajas. Solo se ve el alias de quien eligió aparecer en los puntajes públicos; los demás salen como «Estudiante anónimo».
- **Puntajes destacados**: mensual e histórico, nacional, por departamento, municipio y colegio. Por defecto tu perfil es **privado**; tú decides si apareces.

### Cuaderno de apuntes
- En cada lección, abre **📝 Mis apuntes**. Lo que escribas se guarda solo.
- Para **resaltar** una frase, selecciónala en el texto de la lección y pulsa **🖍 Resaltar la frase seleccionada**. La frase queda marcada en amarillo cada vez que vuelvas a la lección.
- En **Perfil → Mi cuaderno de apuntes** (`/apuntes`) ves todos tus apuntes por curso. Puedes buscar en ellos e imprimirlos.

### Foro de preguntas
- En cada curso, el botón **💬 Foro de preguntas** abre el foro de ese curso.
- Puedes hacer preguntas, responder las de otras personas y filtrar por «Sin resolver» o «Mis preguntas».
- Las respuestas de docentes y del equipo aparecen marcadas como **Docente / equipo**. Quien pregunta, o un docente, puede marcar la pregunta como **resuelta**.
- **Seguridad**:
  - No se permiten groserías ni datos personales: teléfonos, correos, enlaces o redes sociales, aunque estén disfrazados («arroba», «punto com», números escritos en palabras).
  - Cualquier mensaje se puede **reportar**. Con 3 reportes se oculta solo hasta que el equipo lo revise.
  - Solo se muestra el alias, nunca el nombre ni el correo.
- Cuando alguien responde tu pregunta, recibes una notificación, si las tienes activadas.

### Plan de estudio
- En **Perfil → Mi plan de estudio** (`/plan`) eliges qué días estudias, a qué hora y cuántos minutos.
- A esa hora (hora de Colombia) recibes un recordatorio por notificación. Si ese día ya estudiaste, no te llega.
- Para recibir los recordatorios hay que activar las notificaciones en ese dispositivo.

### Tema de colores
En el menú **Aa** (arriba a la derecha) puedes elegir el tema **Oscuro**, **Claro** o **Auto**, que sigue el tema del celular o el computador. La preferencia se guarda en tu cuenta.

### Chat educativo «Tutor Pixel»
- Botón **¿Dudas?** en la esquina inferior derecha de todas las páginas.
- Responde solo sobre cómo usar AprendePixel y sobre lo que estás estudiando. En una lección, conoce el contenido de esa lección.
- No aparece durante simulacros, retos de módulo, evaluaciones ni el diagnóstico.
- Límite: 20 mensajes cada 10 minutos.
- No compartas datos personales en el chat.

### Notificaciones
En **Perfil → Notificaciones → Activar notificaciones**. Llegan avisos cuando tu docente te asigna un curso o un simulacro, cuando ganas una insignia, cumples un reto o completas un curso (con una imagen pixel art del logro), cuando alguien responde tu pregunta en el foro, como recordatorio de tu plan de estudio y con novedades de la plataforma. Se desactivan solas al cerrar sesión en ese dispositivo.

### Sin conexión
Puedes instalar la app (menú del navegador → Instalar) y **descargar cursos** para estudiarlos sin internet. Lo que respondas sin conexión se envía solo cuando vuelva la señal.

### Grupos y acudientes
- **Unirme a un grupo**: en el perfil escribe el código que te dio tu docente. En «Mis grupos» ves lo asignado y los **refuerzos para ti**: lecciones que tu docente te asignó para tu competencia más débil.
- **Vincular a un acudiente**: en tu perfil, en **Mis acudientes**, genera tu código y dáselo a tu acudiente. El código es **permanente** (no vence), sirve para varios acudientes (hasta 4 a la vez) y lo puedes cambiar cuando quieras; cambiarlo no desvincula a quienes ya están vinculados.
- **Desvincular a un acudiente**: puedes hacerlo cuando quieras. Tu código cambia solo por uno nuevo, así esa persona no puede volver a entrar con el código que ya conocía; para volver necesita el código nuevo que tú le des. Cada vez que alguien se vincula recibes un aviso.

## 4. Manual del docente

1. Regístrate con el tipo de cuenta **Docente** (o pide al administrador que te dé el rol).
2. En `/docente` crea un **grupo** (nombre, colegio y grado). Se genera un código de 8 caracteres para tus estudiantes.
3. Dentro del grupo:
   - **Asignar curso** con fecha límite opcional.
   - **Asignar simulacro o diagnóstico** con fecha límite opcional.
   - Al asignar, los estudiantes con notificaciones activas reciben un aviso.
   - Ver la **tabla de avance** (solo apodos; nunca el correo).
   - **Exportar** a Excel (CSV) o a un informe en PDF.
   - Quitar estudiantes o archivar el grupo.
   - **Alertas tempranas**: cada mañana se revisa quién lleva 5 o más días sin estudiar, quién perdió una racha de 3 o más días, y a quién le bajaron los aciertos 15 puntos o más (últimas 2 semanas frente a las 4 anteriores). Te llega una notificación (máximo una por semana por cada situación y estudiante) y las ves en el grupo durante 14 días.
   - **Mapa de calor por competencia**: el porcentaje de aciertos de cada estudiante en cada competencia (prácticas, retos, evaluaciones, simulacros y práctica adaptativa), con el promedio del grupo y la competencia más débil de cada uno resaltada. Con menos de 4 respuestas no se muestra.
   - **Refuerzo personalizado**: el botón «✨ Asignar refuerzos» le asigna a cada estudiante una lección que trabaja su competencia más débil, del grado más cercano al suyo y que aún no haya hecho. Reciben un aviso, y en el grupo ves quién ya la completó.
4. Los grupos también confirman el colegio de los estudiantes para el contenido personalizado de ese colegio.
5. En el **foro** de cada curso, tus respuestas aparecen marcadas como «Docente / equipo» y puedes marcar preguntas como resueltas. Los editores y administradores pueden además ocultar o mostrar mensajes.

## 5. Manual del acudiente

1. Regístrate con el tipo de cuenta **Acudiente**.
2. Pide al estudiante su código de acudiente (lo ve en su perfil) y escríbelo en `/acudiente`. Si el estudiante te desvinculó, el código anterior ya no sirve: pídele el nuevo.
3. Verás su progreso, racha, cursos y diagnóstico, y podrás ajustar su visibilidad en los puntajes (queda registrado como consentimiento).
4. **Alertas tempranas**: si el estudiante deja de estudiar, pierde una racha o le bajan los aciertos, te llega una notificación y la ves en su tarjeta.
5. **Resumen semanal**: cada domingo a las 6:00 p. m. te llega un resumen de la semana (días que estudió, lecciones, logros y pruebas) con una sugerencia para conversar con el estudiante. El mismo resumen está siempre en `/acudiente`.

## 6. Manual del editor de contenido

- `/editor/cursos`: crea y edita cursos. Flujo: **borrador → revisión → publicado**. Publicar exige la aprobación de una segunda persona.
- Lecciones en Markdown (sin HTML, por seguridad) y preguntas de 7 tipos: selección única, selección múltiple, verdadero/falso, emparejar, ordenar, numérica y respuesta corta. También hay ejercicios interactivos: recta numérica, fracciones y gráficas de barras.
- `/editor/reportes`: errores reportados por los estudiantes.
- Revisión automática: `npm run content:check` verifica que cada pregunta acepte su respuesta correcta.

### Contenido en archivos (para desarrolladores)

Los 55 cursos y los simulacros de Saber 11 se escriben en `scripts/contenido/` con un formato compacto y se **generan** hacia `content/`:

- `scripts/contenido/cursos/<área>/<grado>.mjs`: un archivo por curso (lecciones en Markdown y actividades). En Matemáticas, muchas actividades se generan con `cursos/matematicas/_gen.mjs`, que **calcula** cada respuesta.
- `scripts/contenido/plan.mjs`: cuántos módulos, lecciones y actividades tiene cada grado. El generador se detiene si un curso no cumple el plan.
- `scripts/contenido/pruebas/`: simulacros de Saber 11 (`saber11.mjs` arma las pruebas; `_lectura.mjs`, `_matematicas.mjs`, etc. tienen las preguntas).

Para cambiar un curso o un simulacro, edita su fuente y ejecuta:

```powershell
npm.cmd run content:generar
npm.cmd run content:revisar
npm.cmd run db:seed:content
npm.cmd run content:check
```

No edites a mano `content/courses/*` ni los `content/tests/saber11-*` y `simulacro-saber11-sesion-*`: se sobrescriben al generar. Los cursos que se editan desde `/admin` siguen mandando sobre los archivos. Los cursos que desaparecen de los archivos se **archivan** al importar (salen del catálogo, pero se conservan el progreso y los certificados), y las pruebas sin archivo se despublican.

## 7. Manual del administrador

El sitio de administración está en `/admin`, con su propio ingreso (solo para el rol administrador).

### Tablero
- **En vivo**: usuarios en línea ahora (con actividad en los últimos 5 minutos), activos hoy, en la semana y en el mes. Gráficas: activos por día y rol (30 días), en línea por rol, activos de la semana por rol y por colegio, y registros por día. Se actualiza cada 15 segundos mientras la pestaña esté visible.
- **Avance de aprendizaje**: totales y desgloses por departamento, municipio, colegio, grado y curso, con filtros en cascada.

### Estudiantes
Listado con ubicación, avance, puntos y última actividad.

### Mapa de Colombia
- **Mapa de Colombia** (`/admin/mapa`) muestra cada departamento (y Bogotá) como una casilla ubicada aproximadamente donde está en el mapa.
- El color indica el valor frente al departamento con más: estudiantes, activos en 30 días, % de activos, lecciones completadas o % de aciertos (30 días). Se puede filtrar por grado.
- Al tocar una casilla se ve el detalle del departamento; al lado hay una tabla ordenada con los mismos datos.
- Solo usa agregados; los estudiantes sin municipio ni colegio se cuentan aparte.

### Usuarios
- **Buscar** por nombre (alias), correo o colegio, y filtrar por rol, estado, colegio y paquete.
- Panel de gestión de cada cuenta:
  - **Restablecer contraseña**: Firebase envía el correo de restablecimiento al correo actual.
  - **Cambiar correo**: actualiza Firebase y la base de datos, cierra sus sesiones y puede enviar el restablecimiento al correo nuevo.
  - **Roles**: dar o quitar docente, acudiente, editor o administrador.
  - **Bloquear o reactivar**: también deshabilita la cuenta en Firebase y cierra sus sesiones.
  - **Eliminar**: borra la cuenta en Firebase y todos sus datos. Hay que escribir `ELIMINAR` para confirmar.
- **Acciones en bloque**: sobre las cuentas seleccionadas o sobre todas las de un colegio o paquete filtrado. Primero se cuentan las cuentas y luego hay que escribir la palabra de confirmación (`BLOQUEAR`, `REACTIVAR` o `ELIMINAR`). Las acciones en bloque nunca tocan administradores ni tu propia cuenta.

### Paquetes de cuentas
Un **paquete** es un lote de cuentas de un colegio, con un código único (`PX-XXXXXXX`), un cupo máximo opcional y una fecha de vencimiento opcional.
- **Crear cuentas en lote**: pega hasta 200 líneas `correo, apodo`. Cada persona recibe un correo para crear su contraseña.
- **Código de registro**: los estudiantes que se registran solos con el código quedan dentro del paquete y del colegio.
- **Bloquear el paquete**: el código deja de servir. Para bloquear las cuentas del paquete, usa **Usuarios → filtro por paquete → acción en bloque**.

### Notificaciones
Envía avisos push a **todas las cuentas**, a un **rol**, a un **colegio** o a un **paquete**:
1. Elige el público y escribe el título (80 caracteres), el mensaje (240) y, si quieres, la página que se abre al tocar la notificación (una ruta del sitio, por ejemplo `/cursos`). También puedes elegir una **portada** pixel art (trofeo, llama, estrella, libro, casa o reto): es la imagen grande de la notificación, con vista previa en el formulario. Chrome y Edge la muestran en computador y Android; otros sistemas solo muestran el ícono.
2. Usa **Contar destinatarios** para ver cuántas cuentas y dispositivos lo recibirán.
3. **Enviar aviso** pide confirmación. El historial muestra cuántos avisos se entregaron y cuántos fallaron.

Solo reciben avisos las cuentas activas que activaron las notificaciones en su perfil. Los avisos de la administración siempre se muestran, aunque el sitio esté abierto; solo los logros y retos llegan en silencio con el sitio a la vista, porque la página ya los celebra.

### Certificados
En **Certificados** se diseñan certificados propios y se asignan a los cursos:
1. **Crear y diseñar**: escribe un nombre y pulsa el botón. La plantilla empieza con un diseño base (marco, título, nombre, curso y fecha).
2. **Estudio de pantalla completa**: el editor muestra la hoja A4 horizontal sobre una mesa de trabajo, con **reglas en milímetros**, marcas de corte, **guías de alineación**, **zoom** (ajustar a la pantalla o un porcentaje), un panel de **capas** y un inspector con las propiedades del elemento elegido. Los paneles de la izquierda son Elementos, Imágenes, Fondo, Capas y Cursos.
   - Haz clic en un elemento para seleccionarlo y arrástralo para moverlo.
   - Con el cuadro azul de la esquina cambias su tamaño; las imágenes conservan su proporción, salvo que mantengas Mayús.
   - Atajos: flechas para mover (Mayús = 10 px), Supr para borrar, Ctrl+D para duplicar, Ctrl+Z y Ctrl+Y para deshacer y rehacer.
3. **Agregar**: textos, el nombre del estudiante, rectángulos, círculos y líneas. En el panel derecho se cambian la fuente (legible, clásica, manuscrita, pixel), el tamaño, el color, la alineación, el giro, la opacidad y el orden de las capas.
4. **Datos automáticos**: en cualquier texto puedes escribir `{{nombre}}`, `{{curso}}`, `{{area}}`, `{{grados}}`, `{{horas}}`, `{{fecha}}`, `{{codigo}}` y `{{url}}`. Al mostrarse el certificado se cambian por los datos reales. «Ver con datos de ejemplo» muestra cómo quedará.
5. **Firmas, logos e imágenes**: sube PNG o JPG de hasta 2 MB. Las firmas quedan mejor en PNG con fondo transparente. Cada imagen se puede agregar al lienzo o usar como fondo. Solo se aceptan imágenes reales: un archivo SVG o con otro formato se rechaza aunque tenga la extensión .png.
6. **Guardar cambios** y, abajo, elige los **cursos** que usarán la plantilla → **Guardar cursos**. Un curso solo puede usar una plantilla; los cursos sin plantilla usan el diseño por defecto.
7. Los estudiantes ven y descargan el certificado en `/certificado/<código>`. El botón «Descargar PDF / Imprimir» genera una hoja A4 horizontal exacta. Los certificados ya emitidos también toman el diseño nuevo.

### Reportes
En **Reportes** eliges un reporte y lo filtras por departamento, municipio, colegio o grado. Hay 8 reportes:
- estudiantes uno por uno;
- avance por colegio, municipio, departamento y grado;
- avance por curso;
- resultados de simulacros y diagnósticos;
- actividad diaria de los últimos 30 días.

Botones:
- **Descargar para Excel (CSV)**: descarga todas las filas. El archivo abre bien en Excel con tildes y está protegido contra fórmulas maliciosas.
- **Imprimir o guardar como PDF**: imprime una hoja A4 horizontal, con la fecha y los filtros usados.

Cada descarga queda en la auditoría. Los reportes con datos de estudiantes son confidenciales.

### Banco de preguntas
- **Preguntas** muestra todas las preguntas (más de 900).
  - Se buscan por texto y se filtran por área, tipo y dificultad.
  - Se pueden ordenar por «más difíciles» (menos aciertos) o «más respondidas».
- Al hacer clic en una pregunta ves:
  - su enunciado, la respuesta correcta y la explicación;
  - en qué lecciones o pruebas se usa;
  - el porcentaje de acierto de los estudiantes.
- **Reutilizar en un diagnóstico o simulacro** agrega una copia al final de la prueba elegida. Se guarda con el mismo sistema del editor de contenido, así que se puede seguir editando. Una prueba no puede tener la misma pregunta dos veces.

### Importar cuentas desde Excel
1. En **Paquetes de cuentas → Crear cuentas**, sube un archivo **.xlsx** o **.csv** con las columnas `correo` y `alias`. Pueden ir en cualquier orden; las demás columnas se ignoran.
2. La vista previa marca las filas con errores: correo inválido, alias muy corto o correo repetido. Solo se crean las filas correctas, hasta 2000 por archivo.
3. Al confirmar, las cuentas se crean por partes de 200 y cada persona recibe el correo para crear su contraseña.
4. Usa el botón **Descargar plantilla** para tener el formato listo. El alias es el nombre visible en la plataforma: no uses el nombre completo de los estudiantes.

### Anuncios en el sitio
- **Anuncios** muestra un aviso arriba de todas las páginas del sitio.
- Puede ir a todas las personas, a estudiantes, docentes, acudientes o a un colegio.
- Tiene fecha de inicio y de fin opcional (hora de Colombia), un estilo (información, buena noticia o importante) y un enlace opcional.
- Puede llevar una **portada**: una imagen PNG o JPG de hasta 2 MB (máximo 4000 × 4000 px) que se muestra arriba del anuncio. Funciona mejor en formato panorámico, por ejemplo 1200 × 400 px. El formulario muestra una vista previa y permite quitarla; al reemplazarla o borrar el anuncio, la imagen anterior se elimina.
- Cada persona lo puede cerrar.
- Un anuncio nuevo aparece sin recargar: al cambiar de página, al volver a la pestaña o como máximo en un minuto.
- Se puede editar, desactivar o borrar.

### Encuestas de satisfacción
- **Encuestas** (`/admin/encuestas`) crea encuestas para todas las personas, estudiantes, docentes o acudientes, con fecha de cierre opcional.
- Tipos de pregunta: recomendación (0 a 10, para el **NPS**), escala (1 a 5) y texto libre; cada una puede ser opcional. Al crearla se sugiere una plantilla.
- Cada persona la ve una sola vez, en una tarjeta abajo a la izquierda del sitio (unos segundos después de entrar y nunca durante pruebas con nota). Puede responderla u omitirla.
- Los **resultados** son anónimos: NPS con promotores, pasivos y detractores, promedio y distribución de cada escala, y los comentarios. Se puede cerrar o reabrir la encuesta.

### Auditoría
- **Auditoría** guarda quién hizo qué en la administración: cambios de roles, bloqueos, borrados, cambios de correo, paquetes, publicaciones, certificados, avisos, moderación del foro, reportes descargados y ajustes.
- Se busca por texto, tipo de acción y fechas, y se descarga en CSV.
- El registro no se puede editar ni borrar desde el sitio.

### Ajustes del sitio
**Chat educativo «Tutor Pixel»**
- En **Ajustes del sitio** puedes **activar o desactivar el chat** para todo el sitio. Al desactivarlo (pide confirmación), el botón «¿Dudas?» desaparece para todas las personas en unos segundos, sin reiniciar el sitio, y puedes volver a activarlo cuando quieras.
- Para cortar por completo el uso de Gemini (por ejemplo, por costos), desactiva también Firebase AI Logic en la consola de Firebase.

**Modo mantenimiento**
- Activas el **modo mantenimiento**, con un mensaje y la hora estimada de regreso.
- Mientras está activo, quienes visitan el sitio ven una página de mantenimiento y la API responde «en mantenimiento». La administración sigue funcionando, y las cuentas de administración y de editores pueden usar el sitio para revisarlo.
- La página de inicio pública puede seguir viéndose porque es estática, pero no se puede entrar ni estudiar.

### Contenido y solicitudes de colegios
- Crear y editar cursos, pruebas y rutas; limitarlos a ciertos colegios o grados (**contenido personalizado**).
- **Solicitudes de colegios**: registrar lo que pide un colegio, crear el contenido, vincularlo y seguir su estado.

## 8. Instalación paso a paso

Necesitas **Node.js 22.22 o 24.15+**, **Docker Desktop** y **Git**.

```powershell
npm install
Copy-Item .env.example .env
npm run db:up
npm run db:migrate
npm run db:seed
npm run db:seed:schools
npm run db:seed:content
```

> **Windows (PowerShell):** si aparece «la ejecución de scripts está deshabilitada» al usar `npm`, escribe `npm.cmd` en su lugar (por ejemplo `npm.cmd run dev`). Los comandos de este manual funcionan igual.

Genera también la clave que cifra el código de acudiente y pégala en `NUXT_ENCRYPTION_KEY` del `.env` (64 caracteres hexadecimales):

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Sin esa clave el sitio funciona, pero el estudiante solo ve su código de acudiente en el momento de crearlo y no puede volver a consultarlo.

### Opción A: con el proyecto real de Firebase (producción y demostración final)
Llena el `.env` (ver la sección 9) y ejecuta:

```powershell
npm run admin:crear -- tu-correo@dominio.com
npm run dev
```

Si el correo ya existe en tu proyecto de Firebase, el comando pide `--forzar` y **recrea** esa cuenta (nueva contraseña y nuevo UID). Si el alias «Administrador» ya lo usa otra cuenta, el comando agrega un número al alias.

### Opción B: sin internet, con el emulador de Firebase (desarrollo)
No hace falta tocar el `.env`. En una terminal:

```powershell
npm run firebase:emulador
```

En otra terminal:

```powershell
npm run dev:emulador
```

Cuentas de prueba del emulador (todas con la contraseña `Demo2026pixel`): `demo.admin@example.com`, `demo.estudiante1@example.com`, `demo.docente1@example.com`, `demo.acudiente1@example.com`, `demo.editor1@example.com`. Se crean con `npm run usuarios:prueba` (con las variables del emulador; ver `scripts/dev-emulador.mjs`). Con el emulador no hay notificaciones push ni chat.

Abre <http://localhost:3000>. Adminer (visor de la base de datos) está en <http://localhost:8080>.

## 9. Configurar el proyecto real de Firebase

En <https://console.firebase.google.com>, con tu proyecto:

1. **Authentication → Método de acceso**: activa **Correo electrónico/contraseña**.
2. **Authentication → Configuración → Dominios autorizados**: debe estar `localhost` y, en producción, tu dominio.
3. **Authentication → Plantillas**: idioma español. En producción, *URL de acción* = `https://<tu-dominio>/accion`.
4. **Configuración del proyecto → General → Tus apps**: registra una app web y copia los valores al `.env`:

   | Valor de Firebase | Variable del `.env` |
   |---|---|
   | `apiKey` | `NUXT_PUBLIC_FIREBASE_API_KEY` |
   | `authDomain` | `NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN` |
   | `projectId` | `NUXT_PUBLIC_FIREBASE_PROJECT_ID` |
   | `messagingSenderId` | `NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` |
   | `appId` | `NUXT_PUBLIC_FIREBASE_APP_ID` |

5. **Configuración del proyecto → Cloud Messaging → Certificados push web**: genera el par de claves y copia la clave pública en `NUXT_PUBLIC_FIREBASE_VAPID_KEY`.
6. **Configuración del proyecto → Cuentas de servicio → Generar nueva clave privada**: guarda el archivo JSON en `secrets/` (por ejemplo `secrets/firebase-admin.json`) y deja su ruta en `NUXT_FIREBASE_SERVICE_ACCOUNT_FILE`. La carpeta `secrets/` nunca se sube a git. **No compartas este archivo con nadie.**

   > Atajo para el paso 4: con `npx firebase login` iniciado, `npx firebase apps:sdkconfig WEB <appId> --project <id-del-proyecto>` imprime `apiKey`, `authDomain`, `projectId`, `messagingSenderId` y `appId`. La clave privada (este paso) y la clave VAPID (paso 5) solo se obtienen en la consola.
7. **Firebase AI Logic** (menú *Compilación* / *AI Logic*): pulsa *Comenzar* y elige **Gemini Developer API**. El modelo se cambia con `NUXT_PUBLIC_FIREBASE_AI_MODEL` (por defecto `gemini-3.8-flash`). Si está saturado o no responde en 20 segundos, el chat usa el modelo de respaldo `NUXT_PUBLIC_FIREBASE_AI_FALLBACK_MODEL` (por defecto `gemini-flash-lite-latest`).
8. **Muy recomendado – App Check** (si «Aplicar» está activo para AI Logic, el chat no funciona sin esto):
   1. Entra a Google Cloud **con la misma cuenta de Google del proyecto de Firebase** y revisa que arriba a la izquierda esté seleccionado ese proyecto (no otro).
   2. Habilita la API **reCAPTCHA Enterprise** (Fraud Defense): `https://console.cloud.google.com/apis/library/recaptchaenterprise.googleapis.com?project=<id-del-proyecto>`.
   3. En *Seguridad → reCAPTCHA* crea una clave: tipo **Web**, dominios `localhost` y el de producción, **sin** desafío de casilla. Copia el **ID de la clave**.
   4. En Firebase → *App Check* → *Apps* → tu app web → **Fraud Defense**: pega el ID de la clave y guarda.
   5. Copia el mismo ID en `NUXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY` (con `NUXT_PUBLIC_FIREBASE_APP_CHECK_PROVIDER=enterprise`).
   6. Deja **Aplicar (Enforce)** activo para Firebase AI Logic. Así nadie puede usar tu cuota de Gemini desde fuera del sitio.
   > reCAPTCHA clásico (v3, con clave secreta) ya no se puede registrar en Firebase.
9. **Google Cloud → APIs → Cuotas y presupuesto**: define un límite de peticiones a la API de Gemini y una alerta de presupuesto.
10. Deja **vacías** `NUXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL` y `NUXT_FIREBASE_AUTH_EMULATOR_HOST`.
11. Crea la cuenta de administración: `npm run admin:crear -- tu-correo@dominio.com`.

Las cuentas del emulador no existen en el proyecto real: con Firebase real se empieza desde cero. Las cuentas que ya existan en el proyecto real (por ejemplo, de una instalación anterior) no tienen fila en una base de datos nueva y **no se crean solas al ingresar**: el sitio responde «Tu registro no se completó». Para recuperar una cuenta de administración usa `npm run admin:crear -- <correo> --forzar` (recrea su acceso con una contraseña nueva), o enlaza una fila local existente cambiando `users.firebase_uid` por el UID real de Firebase.

## 10. Operación y mantenimiento

| Comando | Para qué |
|---|---|
| `npm run dev` | Servidor de desarrollo (Firebase real según `.env`) |
| `npm run dev:emulador` | Servidor de desarrollo con el emulador |
| `npm run build` y `node .output/server/index.mjs` | Compilar y ejecutar en producción |
| `npm run db:migrate` | Aplicar migraciones nuevas (siempre después de actualizar el código) |
| `npm run db:seed:content` | Importar o actualizar cursos (conserva el progreso) |
| `npm run gamification:sync` | Recalcular puntos, rachas e insignias |
| `npm run admin:crear -- <correo>` | Crear o actualizar una cuenta de administración |
| `npm run user:role -- <correo> <rol> [--quitar]` | Dar o quitar un rol |
| `npm test` / `npm run typecheck` | Pruebas y verificación de tipos |
| `npm run content:check` | Verifica que cada pregunta acepte su respuesta correcta |
| `npm run content:generar` | Genera los cursos, rutas y simulacros de Saber 11 desde `scripts/contenido/` |
| `npm run content:revisar` | Valida el contenido generado con el esquema (sin tocar la base de datos) |
| `npm run db:seed:schools` | Importa los colegios del MEN (17.871) |
| `npm run usuarios:prueba` | Cuentas de prueba en el emulador (nunca corre contra Firebase real) |
| `npm run db:seed:demo` | Estudiantes de demostración sin acceso (solo desarrollo) |
| `npm run review:backfill` | Carga al repaso los errores anteriores de cada estudiante |
| `npm run icons` | Regenera los íconos de la app instalable |
| `npm run imagenes:logros` | Regenera las imágenes pixel art de las notificaciones de logros (`public/notificaciones/`) |
| `npm run serve:prod` | Ejecuta la versión compilada en el puerto 3001 (después de `npm run build`) |
| `npm run tunel` | Comparte el sitio por internet (ver más abajo) |
| `npm run db:studio` | Explorador visual de la base de datos |

**Tareas automáticas** (corren mientras el servidor esté encendido; no hay que configurar nada más):

| Tarea | Cuándo | Qué hace |
|---|---|---|
| `study:reminders` | Cada 5 minutos | Recordatorios del plan de estudio |
| `alerts:daily` | 8:00 a. m. (hora de Colombia) | Alertas tempranas a docentes y acudientes |
| `guardian:weekly` | Domingos, 6:00 p. m. | Resumen semanal a los acudientes |
| `leagues:weekly` | Lunes, 0:00 | Cierra la semana de las ligas (si no corre, la semana se cierra cuando cada estudiante entra a la siguiente) |

Las tres últimas se revisan cada hora y solo actúan a su hora de Colombia, sin importar la zona horaria del servidor. En desarrollo se pueden ejecutar a mano: `POST /_nitro/tasks/<nombre>` con el cuerpo `{"payload":{"force":true}}`.

### Compartir el sitio desde tu computador (túnel)
Sirve para mostrarle AprendePixel a alguien en otra red, sin contratar un servidor.

1. La primera vez, instala el programa del túnel:
   ```powershell
   winget install --id Cloudflare.cloudflared
   ```
2. Compila el proyecto. Hazlo la primera vez y cada vez que cambie el código:
   ```powershell
   npm.cmd run build
   ```
3. Con Docker encendido (`npm.cmd run db:up`), abre el túnel:
   ```powershell
   npm.cmd run tunel
   ```
4. En la terminal aparece un enlace como `https://palabras-al-azar.trycloudflare.com`. Compártelo.
5. Para cerrarlo, pulsa **Ctrl + C**; si Windows pregunta «¿Desea terminar el trabajo por lotes?», responde **S**.

Qué hace el comando automáticamente:
- inicia el sitio en modo producción, en el puerto 3001, usando el enlace para los correos de Firebase;
- autoriza ese dominio en Firebase Authentication y quita los de túneles anteriores;
- al cerrarlo, quita el dominio de Firebase.

Ten en cuenta:
- El enlace **cambia cada vez** que abres el túnel.
- Tu computador y Docker deben seguir encendidos mientras otras personas lo usen.
- Para que el **chat educativo** funcione por el túnel, la clave web de Fraud Defense (Google Cloud → Seguridad → reCAPTCHA) debe tener en sus dominios `trycloudflare.com`. Se agrega una sola vez y sirve para todos los enlaces del túnel.
- Mientras el túnel está abierto, el sitio es **público**: compártelo solo con quien deba verlo.
- Es para demostraciones y pruebas. Para el uso diario con estudiantes se recomienda un servidor (VPS).

**Copias de seguridad**: la información vive en MySQL. En producción usa un MySQL administrado con copias automáticas diarias, o `mysqldump` programado.

**Despliegue**: servidor Node.js 22+ con HTTPS, MySQL 8 y las variables del `.env` (en producción `NUXT_PUBLIC_SITE_URL` debe ser la URL pública con `https`).

## 11. Seguridad

- **Contraseñas**: las maneja Firebase; nunca se guardan en la base de datos.
- **Sesiones**: cookie `HttpOnly` y `SameSite=Lax`. En la base de datos solo se guarda el hash del token. Cambiar la contraseña o el correo cierra todas las sesiones.
- **CSRF**: las peticiones que modifican datos deben venir del propio sitio (`Sec-Fetch-Site` y `Origin`).
- **Inyección SQL**: todas las consultas usan parámetros (Drizzle y `sql` con valores enlazados); los comodines de búsqueda se escapan.
- **XSS**: Markdown sin HTML, textos escapados al mostrarlos y respuestas del chat como texto plano. En producción hay una política de contenido (CSP) estricta, además de `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy` y HSTS.
- **Límites de intentos** en el ingreso, el registro y la recuperación.
- **Calificación solo en el servidor**: las respuestas correctas nunca se envían antes de responder.
- **Privacidad de menores**: sin fotos, documento, teléfono ni dirección; los puntajes son privados por defecto, con un umbral mínimo de participantes.
- **Código de acudiente**: se guarda cifrado (AES-256-GCM) con `NUXT_ENCRYPTION_KEY`, que vive solo en el `.env`; para validarlo se compara su hash. Al desvincular a un acudiente el código cambia solo, y quien fue desvinculado no puede volver con el código anterior. Máximo 4 acudientes por estudiante y límite de intentos al vincular. **Si pierdes la clave**, los códigos guardados dejan de poder mostrarse y cada estudiante genera uno nuevo.
- **Notificaciones**: solo enlazan a páginas del propio sitio y solo llegan a cuentas activas. Al cerrar sesión, al bloquear la cuenta o al cambiar la contraseña se borran los dispositivos registrados.
- **Foro**: filtro automático de groserías y datos personales (también disfrazados), límite de publicaciones por hora, reportes de la comunidad y moderación del equipo. Solo se puede reportar lo que la persona puede ver.
- **Auditoría**: las acciones de la administración quedan registradas, sin contraseñas ni datos sensibles.
- **Chat**: se llama a Gemini desde el navegador (Firebase AI Logic). El límite de mensajes del navegador es solo una ayuda; la protección real es **App Check con Aplicar activado**, junto con las cuotas de Google Cloud (sección 9, pasos 8 y 9).
- **Dependencias (`npm audit`)**: los avisos actuales están en paquetes internos de Firebase (Firestore y gRPC), que este proyecto no usa. La «solución» automática instalaría versiones antiguas de Firebase y Nuxt, así que no se aplica. Hay que revisarlo de nuevo al actualizar Firebase.
- Antes de operar públicamente se requiere una revisión legal del tratamiento de datos de menores (Ley 1581 de 2012).

## 12. Solución de problemas

| Problema | Solución |
|---|---|
| «Falta configurar Firebase en el servidor» | Falta `secrets/firebase-admin.json` o `NUXT_FIREBASE_SERVICE_ACCOUNT_FILE`. |
| No llega el correo de verificación | Revisa el spam y las plantillas de Authentication. Con el emulador, los enlaces aparecen en <http://127.0.0.1:4000/auth>. |
| `auth/unauthorized-domain` | Agrega el dominio en Authentication → Dominios autorizados. |
| El chat dice «no está disponible» | Revisa que Firebase AI Logic esté activado con la Gemini Developer API. Si App Check está en «Aplicar», la clave de Fraud Defense debe ser del mismo proyecto y su API debe estar habilitada. Si Google dice que el modelo está saturado o ya no existe, cambia `NUXT_PUBLIC_FIREBASE_AI_MODEL`. |
| Notificaciones «bloqueadas en el navegador» | Ícono del candado junto a la dirección → Notificaciones → Permitir. En iPhone, primero hay que instalar la app en la pantalla de inicio. |
| El botón «Enviar aviso» está desactivado | Falta la clave VAPID o la cuenta de servicio, o el sitio está usando el emulador. |
| Las gráficas del tablero salen vacías la primera vez | Recarga la página (Vite prepara la librería de gráficas la primera vez). |
| Error de conexión a MySQL | `npm run db:up` y espera a que el contenedor esté listo. |
| En PowerShell: «la ejecución de scripts está deshabilitada» | Usa `npm.cmd` (y `npx.cmd`) en lugar de `npm` y `npx`. |
| El emulador dice «Port 9099 is not open» o «port taken» | Ya hay un emulador abierto. Ciérralo (Ctrl + C en su terminal) antes de lanzar otro. |
| Nuxt pregunta por la telemetría al arrancar | Responde «No», o define `NUXT_TELEMETRY_DISABLED=1`. |
| El estudiante no ve su código de acudiente al volver a su perfil | Falta `NUXT_ENCRYPTION_KEY` en el `.env`. Defínela y pídele que cree el código otra vez. |
| «Tu registro no se completó» al ingresar con una cuenta que sí está en Firebase | La base de datos no tiene la fila local de esa cuenta. Para administradores: `npm run admin:crear -- <correo> --forzar`. Para otras cuentas, enlaza la fila existente con `users.firebase_uid` o pide que se registren de nuevo con otro correo. |
