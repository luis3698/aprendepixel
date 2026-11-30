<div align="center">

<img src="public/favicon.svg" alt="Logo de AprendePixel" width="72" height="72">

# AprendePixel

**Plataforma educativa gratuita con estética retro para estudiantes de primaria y secundaria en Colombia.**

Cursos cortos, prácticas con retroalimentación inmediata, rachas y puntajes destacados para fortalecer las cinco áreas evaluadas por la prueba Saber 11.

![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt.js&logoColor=white)
![Vue](https://img.shields.io/badge/Vue-3-4FC08D?logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.4-4479A1?logo=mysql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Licencia](https://img.shields.io/badge/licencia-propietaria-red)

</div>

---

## Tabla de contenido

- [Descripción](#descripción)
- [Características](#características)
- [Tecnologías](#tecnologías)
- [Requisitos previos](#requisitos-previos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Modelo de datos](#modelo-de-datos)
- [Contenido educativo](#contenido-educativo)
- [Pruebas y calidad](#pruebas-y-calidad)
- [Seguridad y privacidad](#seguridad-y-privacidad)
- [Fuentes de datos de terceros](#fuentes-de-datos-de-terceros)
- [Estado y hoja de ruta](#estado-y-hoja-de-ruta)
- [Licencia](#licencia)

## Descripción

**AprendePixel** es una aplicación web adaptable a celular, tableta y computador que ofrece cursos organizados por **área** y **grado** (1.º a 11.º). Su identidad visual se inspira en los videojuegos retro —tema oscuro, acentos verdes y animaciones pixel art originales— sin sacrificar la legibilidad ni la accesibilidad.

La plataforma apoya la preparación **gradual** en las competencias relacionadas con Saber 11:

| Área | Nombre para primaria | Nombre para secundaria |
|---|---|---|
| Lectura | Lectura | Lectura Crítica |
| Matemáticas | Pensamiento matemático | Matemáticas |
| Sociales | Sociedad | Sociales y Ciudadanas |
| Ciencias | Ciencias | Ciencias Naturales |
| Inglés | Inglés | Inglés |

> AprendePixel **no es una prueba oficial**, no está afiliado al ICFES ni al Ministerio de Educación Nacional y sus puntajes son internos: no predicen ni reemplazan resultados oficiales.

## Características

### Cuentas y perfil
- Acceso por correo: el sistema guía a **iniciar sesión** o **registrarse** según el caso.
- Registro, ingreso, **verificación por enlace**, **recuperación de contraseña**, cambio de correo y eliminación de la cuenta con **Firebase Authentication**.
- Configuración inicial: grado, selector en cascada **departamento → municipio → colegio** (17.871 establecimientos oficiales) y avatar pixel art.
- Opción **"No encuentro mi colegio"** con solicitud de revisión.
- Sin fotos: solo avatares pixel art, para proteger la privacidad de menores. Hay 14 avatares; 8 se desbloquean ganando insignias (diagnóstico, simulacros, cursos, repaso y rachas).
- Certificados de curso completado en PDF (imprimibles y verificables por código, sin datos personales).

### Aprendizaje
- Catálogo con búsqueda y filtros por **área, grado, dificultad y duración**, con atajo "Para mi grado".
- **40 cursos** (5 áreas × 4 bandas de grados, de 1.º a 11.º) con **módulos, lecciones, prácticas, retos de módulo y evaluación final**, y 5 rutas de aprendizaje.
- **7 tipos de pregunta**: selección única y múltiple, verdadero/falso, emparejar, ordenar, respuesta numérica y respuesta corta.
- Retroalimentación inmediata con explicación, pista opcional y reintentos sin penalización.
- **Animación pixel art** en las respuestas correctas, que no bloquea la navegación y respeta `prefers-reduced-motion`.
- Progreso persistente y botón **"Continuar estudiando"**.
- **Repaso inteligente** (repetición espaciada con el sistema Leitner): las preguntas falladas vuelven en 1, 3, 7, 14 y 30 días hasta dominarlas.
- **Práctica adaptativa**: las preguntas se ajustan al nivel del estudiante en cada área (sube si acierta, baja si falla) y un modo refuerzo trabaja el área más débil.
- **Panel de editores**: flujo borrador → revisión → publicado con historial, aprobación por una segunda persona y revisiones automáticas del contenido.
- **Ejercicios interactivos**: ubicar puntos en la recta numérica, sombrear fracciones en figuras y construir gráficas de barras, también con teclado y en el celular.
- **Rutas de aprendizaje**: secuencias de cursos hacia una meta, con progreso global.
- **Mapa de mundos**: cada área es un mundo pixel art con estaciones por banda de grados.
- **Diagnóstico inicial** por banda de grados (10 preguntas, 2 por área) con resultados por área y cursos recomendados adecuados a la edad.
- **Simulacros tipo Saber 3.º, 5.º, 9.º y 11** (y una práctica puente para 4.º), simulacros completos y por área de Saber 11, con tiempo límite controlado por el servidor, preguntas con textos y tablas de contexto, y resultados por área y competencia (orientativos, sin la escala del ICFES).

### Motivación y comunidad
- **Puntos** por aprendizaje verificable, con reglas publicadas y sin repeticiones.
- **Rachas** con protectores semanales, **niveles**, **insignias** y **retos diarios y semanales**.
- **Puntajes destacados** mensuales e históricos (por puntos o por días de estudio), a nivel nacional, departamental, municipal y por colegio.
- Ranking con **participación voluntaria**, alias, privacidad por defecto y **umbral mínimo de participantes**.

### Docentes y acudientes
- **Tipo de cuenta** al registrarse: estudiante, docente o acudiente.
- **Modo docente**: grupos con código para unirse, cursos asignados con fecha límite y tabla de avance por estudiante (solo alias; nunca el correo).
- **Simulacros y diagnósticos asignados** al grupo con fecha límite y resultados por estudiante.
- **Exportar el avance** del grupo a Excel (CSV) o a un informe en PDF.
- **Panel de acudiente**: el estudiante genera un código personal de un solo uso (vence en 48 h); el acudiente ve su progreso, racha y diagnóstico, y puede ajustar su visibilidad en los puntajes (queda registrado como consentimiento).
- El estudiante controla todo: puede salir de un grupo o desvincular a un acudiente cuando quiera.

### Sitio de administración (`/admin`)

Un segundo sitio, con diseño sencillo y su propio ingreso (solo cuentas con rol de administrador):

- **Tablero** con totales (estudiantes, activos en 7 y 30 días, lecciones, cursos completados, pruebas) y desgloses por **departamento, municipio, colegio, grado y curso**, con filtros en cascada.
- **Estudiantes**: listado con ubicación, avance, puntos y última actividad; búsqueda y orden.
- **Usuarios y roles**: dar o quitar roles (docente, editor, administrador…) y suspender cuentas (también en Firebase).
- **Contenido**: crear y editar cursos (módulos, lecciones en Markdown, preguntas de los 7 tipos, retos y evaluación final), pruebas y rutas; revisión y publicación con el flujo editorial; editor JSON avanzado.
- **Contenido personalizado**: cualquier curso, ruta o prueba se puede limitar a ciertos colegios y/o grados. El colegio se confirma con los grupos de los docentes (no con lo que cada estudiante escribe en su perfil).
- **Solicitudes de colegios**: registrar lo que pide un colegio, crear el contenido, vincularlo (queda limitado a ese colegio y grados) y seguir su estado.

### App instalable y sin conexión
- Se puede **instalar** en el celular o el computador (manifiesto e íconos propios).
- **Descargar un curso** para estudiarlo sin internet: lecciones, prácticas y glosario.
- Las respuestas y lecciones completadas sin conexión se guardan en el dispositivo y **se envían solas al reconectar**, en orden.
- Privacidad en equipos compartidos: las copias guardadas pertenecen a una sola persona y se borran al cerrar sesión o si inicia sesión otra cuenta; el cierre de sesión exige conexión para revocar la sesión en el servidor.

### Accesibilidad
- Menú **"Aa"**: tamaño de texto (90 % a 150 %), **alto contraste** y **movimiento reducido**, guardados en la cuenta.
- **Lectura en voz alta** de lecciones y preguntas con la voz del navegador (sin reproducción automática).
- **Glosario** por curso y palabras clave en cada lección.
- Navegación completa con teclado, foco visible, enlace "Saltar al contenido" y regiones `aria-live`.
- Contrastes de color verificados para WCAG AA y tipografía de alta legibilidad.
- Diseño *mobile first* con barra de navegación inferior en celulares.

## Tecnologías

| Capa | Tecnología |
|---|---|
| Framework | [Nuxt 4](https://nuxt.com) (Vue 3 + servidor Nitro) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS 4 |
| Base de datos | MySQL 8.4 |
| ORM y migraciones | Drizzle ORM + drizzle-kit |
| Validación | Zod (compartida entre cliente y servidor) |
| Autenticación | Firebase Authentication (contraseñas y correos) + sesión propia en base de datos |
| Correo | Nodemailer (SMTP) |
| Contenido | Markdown (markdown-it) + JSON validado |
| Pruebas | Vitest |
| Entorno local | Docker Compose (MySQL + Adminer) |

## Requisitos previos

- [Node.js](https://nodejs.org) 22.22 o 24.15 en adelante (versiones requeridas por Nuxt 4)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (para la base de datos local)
- Git

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Crear el archivo de entorno a partir de la plantilla
cp .env.example .env          # En Windows (PowerShell): Copy-Item .env.example .env

# 3. Iniciar MySQL y Adminer
npm run db:up

# 4. Crear las tablas
npm run db:migrate

# 5. Cargar datos de referencia, colegios y cursos
npm run db:seed
npm run db:seed:schools
npm run db:seed:content

# 6. Iniciar el emulador de Firebase (déjalo abierto en otra terminal)
npm run firebase:emulador

# 7. (Opcional) Cuentas de prueba en el emulador (estudiante, docentes, acudiente, editor y admin)
npm run usuarios:prueba

# 8. (Opcional) Crear estudiantes de demostración para ver el ranking
npm run db:seed:demo
```

### Firebase Authentication

En desarrollo se usa el **emulador oficial de Firebase** (no necesita cuenta de Google ni Java): las cuentas viven en tu computador y se guardan en la carpeta `.firebase-emulador/`. Los correos no se envían: los enlaces de verificación y de restablecimiento aparecen en <http://127.0.0.1:4000/auth> y en la terminal del emulador.

Para usar un proyecto real de Firebase:

1. Crea el proyecto en <https://console.firebase.google.com> y activa **Authentication → Correo electrónico/contraseña**.
2. En **Configuración del proyecto → General → Tus apps**, registra una app web y copia `apiKey`, `authDomain` y `projectId` a las variables `NUXT_PUBLIC_FIREBASE_*`.
3. En **Cuentas de servicio**, genera una clave privada y pega el JSON (en una sola línea) en `NUXT_FIREBASE_SERVICE_ACCOUNT`.
4. Deja vacías `NUXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL` y `NUXT_FIREBASE_AUTH_EMULATOR_HOST`.
5. En **Authentication → Plantillas**, cambia la *URL de acción* a `https://<tu-dominio>/accion` y el idioma a español.
6. Crea la cuenta de administración: `npm run admin:crear -- tu-correo@dominio.com`.

### Variables de entorno

| Variable | Descripción |
|---|---|
| `NUXT_DATABASE_URL` | Cadena de conexión a MySQL |
| `NUXT_PUBLIC_SITE_URL` | URL pública del sitio (se usa en los enlaces de los correos) |
| `NUXT_SMTP_HOST` / `NUXT_SMTP_PORT` | Servidor SMTP |
| `NUXT_SMTP_USER` / `NUXT_SMTP_PASS` | Credenciales SMTP (en Gmail, una *contraseña de aplicación*) |
| `NUXT_PUBLIC_FIREBASE_API_KEY` / `_AUTH_DOMAIN` / `_PROJECT_ID` | Configuración web de Firebase |
| `NUXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL` / `NUXT_FIREBASE_AUTH_EMULATOR_HOST` | Emulador de Firebase (solo desarrollo) |
| `NUXT_FIREBASE_SERVICE_ACCOUNT` | Cuenta de servicio de Firebase en JSON (solo producción; nunca se envía al navegador) |

Si no se configura SMTP, en desarrollo los correos se muestran en la consola del servidor como `[DEMO MAIL]`.

## Uso

```bash
npm run dev
```

Abre <http://localhost:3000>. El visor de base de datos Adminer queda disponible en <http://localhost:8080> (servidor `mysql`).

### Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run firebase:emulador` | Emulador local de Firebase Authentication (panel en <http://127.0.0.1:4000>) |
| `npm run usuarios:prueba` | Cuentas de prueba en el emulador (`tests/fixtures/demo-accounts.json`) |
| `npm run admin:crear -- <correo> [contraseña]` | Crear o actualizar la cuenta de administración |
| `npm run build` / `npm run preview` | Compilación y vista previa de producción |
| `npm run typecheck` | Verificación de tipos |
| `npm test` | Pruebas unitarias |
| `npm run db:up` / `db:down` | Iniciar / detener los contenedores |
| `npm run db:generate` | Generar una migración tras cambiar el esquema |
| `npm run db:migrate` | Aplicar migraciones |
| `npm run db:studio` | Explorador visual de Drizzle |
| `npm run db:seed` | Catálogos (geografía, grados, áreas, roles, reglas) |
| `npm run db:seed:schools` | Directorio de colegios |
| `npm run db:seed:content` | Importar cursos (`-- --force` para reimportar todo) |
| `npm run db:seed:demo` | Estudiantes de demostración (solo desarrollo) |
| `npm run content:check` | Verificar la coherencia de las claves de respuesta |
| `npm run gamification:sync` | Recalcular puntos, rachas e insignias |
| `npm run user:role -- <correo> <rol> [--quitar]` | Asignar o quitar un rol (p. ej. `editor`) a una cuenta |
| `npm run review:backfill` | Cargar al repaso los errores anteriores |
| `npm run icons` | Regenerar los íconos PNG de la app instalable |
| `npm run serve:prod` | Servir la compilación de producción en el puerto 3001 (para probar el modo sin conexión) |

## Estructura del proyecto

```
.
├── app/                    # Interfaz (Nuxt)
│   ├── assets/css/         # Tokens de diseño y estilos base
│   ├── components/         # Componentes: ui, pixel, quiz, cursos, cuenta, motivacion
│   ├── composables/        # Estado compartido (sesión, recompensas)
│   ├── layouts/            # Estructura de página
│   ├── middleware/         # Protección de rutas
│   ├── pages/              # Rutas: inicio, acceso, cursos, lecciones, puntajes, perfil…
│   └── plugins/
├── server/                 # Backend (Nitro)
│   ├── api/                # Endpoints REST
│   ├── content/            # Esquema del formato de cursos
│   ├── database/
│   │   ├── schema/         # Tablas por dominio (Drizzle)
│   │   └── seeds/          # Cargas de datos y utilidades
│   ├── middleware/         # CSRF
│   ├── services/           # Motor de motivación
│   └── utils/              # Sesiones, seguridad, correo, calificación…
├── shared/utils/           # Validaciones y reglas compartidas cliente/servidor
├── content/                # Cursos (JSON + lecciones en Markdown)
├── data/                   # Conjuntos de datos públicos (DANE, MEN)
├── drizzle/                # Migraciones SQL versionadas
├── tests/                  # Pruebas unitarias y datos de prueba
├── public/                 # Archivos estáticos
└── docker-compose.yml
```

## Modelo de datos

Base de datos relacional normalizada (3FN) con **55 tablas** organizadas por dominio, claves foráneas, restricciones `CHECK` y `UNIQUE`, y tablas de hechos *append-only* (intentos, respuestas y libro de puntos) que permiten auditar y recalcular cualquier total.

| Dominio | Tablas principales |
|---|---|
| Referencia | `departments`, `municipalities`, `grades`, `subject_areas`, `data_sources` |
| Identidad | `users`, `roles`, `sessions`, tokens de verificación y recuperación, `consents` |
| Perfil | `profiles`, `schools`, `school_campuses`, `avatars`, `school_requests` |
| Catálogo | `courses`, `modules`, `lessons`, `competencies`, `course_*`, `learning_paths`, `glossary_terms` |
| Evaluación | `assessments`, `questions`, `question_options`, respuestas numéricas y de texto |
| Progreso | `enrollments`, `lesson_progress`, `assessment_attempts`, `attempt_answers`, `review_items` |
| Motivación | `activity_days`, `streaks`, `point_rules`, `point_ledger`, `badges`, `user_badges` |
| Acompañamiento | `class_groups`, `class_group_members`, `class_group_assignments`, `guardian_link_codes`, `guardian_links` |

Las entidades expuestas en URLs usan identificadores públicos ULID; los identificadores internos nunca se exponen.

## Contenido educativo

Los cursos viven en `content/courses/<slug>/`:

```
content/courses/fracciones-4-5/
├── course.json        # Metadatos, módulos, preguntas y evaluaciones
└── lessons/
    ├── partes-de-un-todo.md
    └── …
```

Las pruebas independientes (diagnósticos y simulacros) viven en `content/tests/<clave>.json` y las rutas de aprendizaje en `content/paths.json`.

El importador valida cada archivo antes de tocar la base de datos, usa claves estables para actualizar sin duplicar y **conserva el progreso de los estudiantes** al reimportar.

| Curso | Área | Grados |
|---|---|---|
| Detectives de cuentos | Lectura | 1.º–3.º |
| Fracciones: partes de un todo | Matemáticas | 4.º–5.º |
| My Daily Routine | Inglés | 4.º–5.º |
| La célula: unidad de la vida | Ciencias Naturales | 6.º–8.º |
| Constitución de 1991 y participación ciudadana | Sociales y Ciudadanas | 9.º–11.º |

Los cursos actuales son **contenido de demostración** y deben ser revisados por docentes antes de su uso en producción.

## Pruebas y calidad

```bash
npm test                 # Calificación, rachas, repaso espaciado, resultados por área, recomendaciones y números en formato colombiano
npm run typecheck        # Tipado estricto
npm run content:check    # Cada pregunta acepta su respuesta correcta y rechaza una incorrecta
```

## Seguridad y privacidad

La plataforma está dirigida a menores de edad. Entre otras medidas: contraseñas gestionadas por Firebase Authentication (nunca se guardan en nuestra base de datos), sesiones seguras, límites de intentos, protección CSRF, calificación solo en el servidor, recolección mínima de datos (sin documento, teléfono, dirección ni fotos) y rankings privados por defecto.

Consulta [SECURITY.md](SECURITY.md) para reportar vulnerabilidades.

> Antes de operar públicamente se requiere una revisión legal de tratamiento de datos de menores (Ley 1581 de 2012 y normas concordantes).

## Fuentes de datos de terceros

| Datos | Fuente | Licencia |
|---|---|---|
| Departamentos y municipios (DIVIPOLA) | Departamento Administrativo Nacional de Estadística (DANE), vía [datos.gov.co](https://www.datos.gov.co/d/gdxc-w37w) | CC BY-SA 4.0 |
| Directorio de establecimientos educativos (2025) | Ministerio de Educación Nacional, vía [datos.gov.co](https://www.datos.gov.co/d/cfw5-qzt5) | CC BY-SA 4.0 |
| Competencias de referencia Saber 11 | [ICFES](https://www.icfes.gov.co/evaluaciones-icfes/saber-11/) (consulta; no se republica material oficial) | — |

Los archivos de `data/` conservan la licencia CC BY-SA 4.0 de sus titulares. Del directorio de colegios solo se usan código, nombre, municipio y sector.

## Estado y hoja de ruta

- [x] **Fase 1** — Identidad visual, navegación y páginas públicas
- [x] **Fase 2** — Cuentas, verificación, recuperación y perfil académico
- [x] **Fase 3** — Catálogo, lecciones, evaluaciones y progreso
- [x] **Fase 4** — Puntos, rachas, insignias, retos y ranking
- [x] **Fase 5 (parte A)** — Repaso espaciado, rutas de aprendizaje y mapa de mundos
- [x] **Fase 5 (parte B)** — Diagnóstico inicial y simulacros tipo Saber 11
- [x] Catálogo completo: 40 cursos de las 5 áreas para 1.º a 11.º y 5 rutas de aprendizaje
- [x] **Fase 6** — Modo docente y panel de acudientes
- [x] **Fase 7** — Aplicación instalable sin conexión y accesibilidad ampliada
- [ ] **Fase 8** — Despliegue a producción

## Licencia

Este proyecto es **software propietario**. Consulta el archivo [LICENSE](LICENSE).

---

<div align="center">

**© 2026 Luis Gerardo Mancilla Gamboa. Todos los derechos reservados.**

Queda prohibida la copia, modificación, distribución, sublicencia o uso comercial de este software,
total o parcial, sin autorización previa y por escrito del autor.

</div>
