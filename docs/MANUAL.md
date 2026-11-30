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
- **Cursos**: catálogo con filtros por área, grado, dificultad y duración. El botón «Para mi grado» filtra automáticamente.
- **Lecciones**: cada lección tiene explicación, palabras clave, lectura en voz alta y preguntas de práctica con pistas y explicación.
- **Retos de módulo y evaluación final**: al aprobarlos se completa el curso y se obtiene el **certificado** (con código de verificación).
- **Rutas de aprendizaje**: secuencias de cursos hacia una meta.
- **Mapa de mundos**: cada área es un mundo pixel art.
- **Práctica adaptativa**: las preguntas suben o bajan de dificultad según tus respuestas.
- **Repaso**: las preguntas que fallaste vuelven a los 1, 3, 7, 14 y 30 días.
- **Diagnóstico**: 10 preguntas que recomiendan cursos.
- **Simulacros tipo Saber** (3.º, 5.º, 9.º y 11): con tiempo límite. No son oficiales.

### Motivación
- **Puntos y niveles** por aprendizaje real (no se suman dos veces por lo mismo).
- **Racha**: estudia al menos una lección o práctica al día. Cada semana recibes un protector de racha.
- **Retos dinámicos** (perfil → Retos): hay retos diarios y semanales que dan puntos, más «misiones» que cambian según tu progreso: salvar tu racha, continuar tu siguiente lección, terminar un curso que llevas a más del 50 %, repasar, explorar un área nueva, presentar el diagnóstico o un simulacro. Cuando cumples un reto pasa a «Cumplidos» y aparece otro.
- **Insignias**: 18 en total.
- **Avatares**: 20 en total. 6 están libres desde el inicio y 14 se desbloquean con insignias (la galería de avatares dice cómo ganar cada uno).
- **Puntajes destacados**: mensual e histórico, nacional, por departamento, municipio y colegio. Por defecto tu perfil es **privado**; tú decides si apareces.

### Chat educativo «Tutor Pixel»
- Botón **¿Dudas?** en la esquina inferior derecha de todas las páginas.
- Responde solo sobre cómo usar AprendePixel y sobre lo que estás estudiando. En una lección, conoce el contenido de esa lección.
- No aparece durante simulacros, retos de módulo, evaluaciones ni el diagnóstico.
- Límite: 20 mensajes cada 10 minutos.
- No compartas datos personales en el chat.

### Notificaciones
En **Perfil → Notificaciones → Activar notificaciones**. Llegan avisos cuando tu docente te asigna un curso o un simulacro, y novedades de la plataforma. Se desactivan solas al cerrar sesión en ese dispositivo.

### Sin conexión
Puedes instalar la app (menú del navegador → Instalar) y **descargar cursos** para estudiarlos sin internet. Lo que respondas sin conexión se envía solo cuando vuelva la señal.

### Grupos y acudientes
- **Unirme a un grupo**: en el perfil escribe el código que te dio tu docente.
- **Vincular a un acudiente**: genera un código personal (vence en 48 horas) y dáselo a tu acudiente. Puedes desvincularlo cuando quieras.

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
4. Los grupos también confirman el colegio de los estudiantes para el contenido personalizado de ese colegio.

## 5. Manual del acudiente

1. Regístrate con el tipo de cuenta **Acudiente**.
2. Pide al estudiante su código de vinculación y escríbelo en `/acudiente`.
3. Verás su progreso, racha, cursos y diagnóstico, y podrás ajustar su visibilidad en los puntajes (queda registrado como consentimiento).

## 6. Manual del editor de contenido

- `/editor/cursos`: crea y edita cursos. Flujo: **borrador → revisión → publicado**. Publicar exige la aprobación de una segunda persona.
- Lecciones en Markdown (sin HTML, por seguridad) y preguntas de 7 tipos: selección única, selección múltiple, verdadero/falso, emparejar, ordenar, numérica y respuesta corta. También hay ejercicios interactivos: recta numérica, fracciones y gráficas de barras.
- `/editor/reportes`: errores reportados por los estudiantes.
- Revisión automática: `npm run content:check` verifica que cada pregunta acepte su respuesta correcta.

## 7. Manual del administrador

El sitio de administración está en `/admin`, con su propio ingreso (solo para el rol administrador).

### Tablero
- **En vivo**: usuarios en línea ahora (con actividad en los últimos 5 minutos), activos hoy, en la semana y en el mes. Gráficas: activos por día y rol (30 días), en línea por rol, activos de la semana por rol y por colegio, y registros por día. Se actualiza cada 15 segundos mientras la pestaña esté visible.
- **Avance de aprendizaje**: totales y desgloses por departamento, municipio, colegio, grado y curso, con filtros en cascada.

### Estudiantes
Listado con ubicación, avance, puntos y última actividad.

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
1. Elige el público y escribe el título (80 caracteres), el mensaje (240) y, si quieres, la página que se abre al tocar la notificación (una ruta del sitio, por ejemplo `/cursos`).
2. Usa **Contar destinatarios** para ver cuántas cuentas y dispositivos lo recibirán.
3. **Enviar aviso** pide confirmación. El historial muestra cuántos avisos se entregaron y cuántos fallaron.

Solo reciben avisos las cuentas activas que activaron las notificaciones en su perfil.

### Certificados
En **Certificados** se diseñan certificados propios y se asignan a los cursos:
1. **Crear y diseñar**: escribe un nombre y pulsa el botón. La plantilla empieza con un diseño base (marco, título, nombre, curso y fecha).
2. **Lienzo** (hoja A4 horizontal):
   - Haz clic en un elemento para seleccionarlo y arrástralo para moverlo.
   - Con el cuadro azul de la esquina cambias su tamaño; las imágenes conservan su proporción, salvo que mantengas Mayús.
   - Atajos: flechas para mover (Mayús = 10 px), Supr para borrar, Ctrl+D para duplicar, Ctrl+Z y Ctrl+Y para deshacer y rehacer.
3. **Agregar**: textos, el nombre del estudiante, rectángulos, círculos y líneas. En el panel derecho se cambian la fuente (legible, clásica, manuscrita, pixel), el tamaño, el color, la alineación, el giro, la opacidad y el orden de las capas.
4. **Datos automáticos**: en cualquier texto puedes escribir `{{nombre}}`, `{{curso}}`, `{{area}}`, `{{grados}}`, `{{horas}}`, `{{fecha}}`, `{{codigo}}` y `{{url}}`. Al mostrarse el certificado se cambian por los datos reales. «Ver con datos de ejemplo» muestra cómo quedará.
5. **Firmas, logos e imágenes**: sube PNG o JPG de hasta 2 MB. Las firmas quedan mejor en PNG con fondo transparente. Cada imagen se puede agregar al lienzo o usar como fondo. Solo se aceptan imágenes reales: un archivo SVG o con otro formato se rechaza aunque tenga la extensión .png.
6. **Guardar cambios** y, abajo, elige los **cursos** que usarán la plantilla → **Guardar cursos**. Un curso solo puede usar una plantilla; los cursos sin plantilla usan el diseño por defecto.
7. Los estudiantes ven y descargan el certificado en `/certificado/<código>`. El botón «Descargar PDF / Imprimir» genera una hoja A4 horizontal exacta. Los certificados ya emitidos también toman el diseño nuevo.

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

### Opción A: con el proyecto real de Firebase (producción y demostración final)
Llena el `.env` (ver la sección 9) y ejecuta:

```powershell
npm run admin:crear -- tu-correo@dominio.com
npm run dev
```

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
6. **Configuración del proyecto → Cuentas de servicio → Generar nueva clave privada**: guarda el archivo JSON como `secrets/firebase-admin.json`. La carpeta `secrets/` nunca se sube a git. **No compartas este archivo con nadie.**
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

Las cuentas del emulador no existen en el proyecto real: con Firebase real se empieza desde cero.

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
- **Notificaciones**: solo enlazan a páginas del propio sitio y solo llegan a cuentas activas. Al cerrar sesión, al bloquear la cuenta o al cambiar la contraseña se borran los dispositivos registrados.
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
