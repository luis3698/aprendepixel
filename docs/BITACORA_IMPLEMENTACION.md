# Bitácora de implementación — AprendePixel

## Objetivo y estado
Plataforma educativa retro (oscura/verde, pixel art) para primaria y secundaria en Colombia (5 áreas Saber 11).
Requerimientos: `requerimientos-plataforma-educativa.md` (documento interno, excluido del repositorio). Plan aprobado: 8 fases (1–4 = MVP; 5–7 = mejoras; 8 = producción).
**Estado (2026-12-03):** Fases 1–7 funcionales, más las funciones posteriores (ver «Funciones posteriores a la fase 7») y las 11 mejoras innovadoras elegidas por el usuario (ver «Mejoras innovadoras»). Contenido: 55 cursos (uno por grado y área), 450 lecciones, 12 rutas, 4 diagnósticos y 11 simulacros (3.984 preguntas en los archivos; ver «Catálogo actual»). Base de datos: 83 tablas y 34 migraciones (0000–0033). Verificado el 2026-12-03: 171 pruebas y `nuxt typecheck` sin errores; las mejoras se probaron en el navegador con el emulador (ver «Verificaciones»). Repositorio privado: github.com/luis3698/aprendepixel (rama `main`); `.env` y `secrets/` nunca se suben (están en `.gitignore`).

## Mejoras seleccionadas por el usuario (en orden de implementación)
- [x] 1. Cambiar correo y eliminar cuenta: en Perfil → Cuenta. El cambio exige la contraseña, se confirma desde el correo nuevo (enlace de 24 h), avisa al correo anterior y cierra todas las sesiones. La eliminación exige contraseña + escribir ELIMINAR y borra en cascada todos los datos.
- [x] 2. Reportar error en una pregunta: botón "Reportar un error" tras responder (lecciones, repaso y revisión de pruebas), tabla `question_reports` (migración 0010) y cola en `/editor/reportes` para editores y administradores (pendientes, resueltos, descartados; muestra la respuesta registrada). Roles con `npm run user:role`.
- [x] 3. Avatares desbloqueables: 14 avatares (6 libres + 8 nuevos). Cada uno nuevo se gana con una insignia: diagnóstico (Búho guía), primer simulacro (Jaguar), 70 % en simulacro (Cóndor), primer curso, 3 cursos, 10 preguntas dominadas en el repaso y rachas de 7 y 30 días. Galería "Mis avatares" en el perfil; la API impide usar avatares bloqueados (migración 0011, `avatars.unlock_badge_id`).
- [x] 4. Certificados de curso completado: tabla `course_certificates` (migración 0012), se emiten solos al completar un curso. Página `/certificado/AP-XXXX-XXX-XXX` imprimible en A4 horizontal (botón «Descargar PDF / Imprimir»), verificable por código y que solo muestra el alias. Aparecen en Perfil → Mis certificados y en la página del curso. Aviso: reconocimiento interno, no oficial.
- [x] 5. Exportar avance del grupo: botones en el grupo del docente. CSV para Excel (separador «;», BOM UTF-8, protegido contra fórmulas) y página `/docente/informe/:id` imprimible en PDF (A4 horizontal) con resumen por curso y avance por estudiante. Solo alias; solo el docente dueño del grupo puede exportar.
- [x] 6. Simulacros y diagnósticos asignados a grupos: tabla `class_group_test_assignments` (migración 0013). El docente los asigna con fecha límite opcional y ve quién la presentó, su porcentaje y si la entregó tarde; solo cuentan los intentos posteriores a la asignación. El estudiante las ve en «Mis grupos» con enlace directo. Incluidas en el CSV y el informe PDF.
- [x] 7. Práctica adaptativa en `/practica`: nivel por área de 1 a 5 (modelo tipo Elo), la siguiente pregunta se elige cerca de la zona de reto y evitando repetir; modo refuerzo que elige el área más débil; sesiones de 10 preguntas; los errores pasan al repaso y no otorga puntos. Solo usa preguntas de práctica de lección (no revela retos, finales ni simulacros). Tablas `adaptive_skills` y `adaptive_answers` (migración 0014).
- [x] 8. Ejercicios interactivos: campo opcional `widget` en las preguntas (migración 0015, `shared/utils/widgets.ts`). Recta numérica (ubicar un punto, con fracciones o decimales), fracción con figura (sombrear partes de un círculo, barra o cuadrícula) y gráfica de barras (construir la barra que falta). En preguntas numéricas la figura es la forma de responder; en las demás solo se muestra. Funcionan con mouse, dedo y teclado (flechas, Inicio/Fin, Enter), se adaptan al ancho del celular y tienen tabla equivalente para lectores de pantalla. La configuración nunca incluye la respuesta y el importador rechaza ejercicios incoherentes. 7 preguntas nuevas en «Fracciones» (4.º–5.º).
- [x] 9. Panel de editores en `/editor/cursos`: flujo Borrador → En revisión → Publicado (y Archivado), con historial por curso (tabla `course_review_events`, migración 0016). Regla de los cuatro ojos: quien envía un curso a revisión no puede aprobarlo (salvo un administrador). Pedir cambios, despublicar o archivar exige una nota. Revisiones automáticas antes de enviar o publicar (lecciones vacías, claves de respuesta incoherentes = errores; lecciones sin práctica, sin examen final o con reportes pendientes = advertencias). Vista de revisión con todas las lecciones y preguntas con su respuesta (los ejercicios interactivos se dibujan resueltos). El importador ya no cambia el estado de cursos existentes: el `status` del archivo solo se usa al crear el curso.
- [x] 10. Pruebas de práctica tipo Saber (no oficiales) en `content/tests/saber-{3,4,5,9}-practica.json`: 3.º (Lenguaje y Matemáticas, 20 preguntas, 40 min), 4.º como puente entre Saber 3.º y 5.º (Lenguaje, Matemáticas y Ciencias, 18 preguntas, 40 min), 5.º y 9.º (Lenguaje, Matemáticas, Ciencias Naturales y Competencias Ciudadanas, 24 preguntas, 60 y 80 min). 86 preguntas originales con textos y gráficas compartidas, competencia, dificultad y explicación. `/simulacros` ahora agrupa por nivel (básica y Saber 11) y marca la prueba recomendada para el grado del estudiante. Los docentes pueden asignarlas a sus grupos.
- [x] 11. Más simulacros Saber 11: «Simulacro tipo Saber 11 · N.º 2» (25 preguntas, 45 min) y 5 simulacros por área (`saber11-<área>-1`: Lectura Crítica, Matemáticas, Sociales y Ciudadanas, Ciencias Naturales e Inglés; 8 preguntas, 20 min). 65 preguntas originales. `/simulacros` muestra tres grupos: básica, Saber 11 completos y Saber 11 por área (claves que empiezan por `saber11-`).
- [x] 12. Catálogo completo: 40 cursos (5 áreas × 4 bandas × 2). Los 35 nuevos tienen 2 módulos × 2 lecciones, 2 preguntas de práctica por lección, reto por módulo y evaluación final (16 preguntas cada uno). 5 rutas: Primeros pasos, Exploradores 1.º–3.º, Aventura 4.º–5.º, Secundaria 6.º–8.º y Rumbo a Saber 11. Revisar con docentes los datos históricos, legales y económicos antes de producción.

## Funciones posteriores a la fase 7
Detalle de uso en [MANUAL.md](MANUAL.md); aquí solo las decisiones técnicas.
- **Notificaciones push** (migración 0022): Firebase Cloud Messaging; `server/utils/push.ts` solo envía a cuentas activas y a rutas internas; los dispositivos se borran al cerrar sesión, bloquear la cuenta o cambiar la contraseña. Los avisos de logros llevan imagen (`public/notificaciones/<tipo>.png` y `<tipo>-banner.png`, generadas con `npm run imagenes:logros`; el service worker `public/firebase-messaging-sw.js` las muestra).
- **Chat «Tutor Pixel»**: Firebase AI Logic (Gemini Developer API) llamado desde el navegador, con modelo de respaldo, App Check con Fraud Defense (reCAPTCHA Enterprise) como protección real y límite de mensajes en el cliente solo como ayuda. Se puede apagar para todo el sitio desde Ajustes del sitio (`site_settings`, `/api/admin/settings/chat`, `/api/site/status`).
- **Cuaderno de apuntes y foro** (migración 0024): apuntes con frases resaltadas por lección; foro por curso con filtro automático de groserías y datos personales (también disfrazados, con protección contra textos que vuelven lento el filtro), reportes (3 ocultan el mensaje) y moderación; solo se reporta lo que la persona puede ver.
- **Tema claro/oscuro/auto** y **plan de estudio** con recordatorios: tarea programada `study:reminders` cada 5 minutos (`server/tasks/study/reminders.ts`, hora de Colombia).
- **Administración ampliada**: auditoría, anuncios, modo mantenimiento (`server/middleware/03.maintenance.ts`), paquetes de cuentas e importación desde Excel/CSV, reportes en CSV/PDF, banco de preguntas con estadísticas, avisos push por público (migración 0021 para paquetes y actividad).
- **Certificados con diseño propio** (migración 0023): plantillas con elementos validados en servidor (`shared/utils/certificate-design.ts`), imágenes verificadas por contenido real (no por extensión), datos automáticos `{{nombre}}`, `{{curso}}`… y plantilla por curso. El editor (`/admin/certificados/:id`) se rediseñó como estudio de pantalla completa con reglas en mm, guías, capas, zoom, deshacer/rehacer y atajos.
- **Portadas en avisos y anuncios** (migración 0027): los avisos push admiten una portada pixel art elegida entre seis imágenes de `public/notificaciones`; los anuncios del sitio admiten una portada PNG/JPG subida por la administración (tabla `announcement_images`, imagen en `mediumblob`, `announcements.image_id`; se comprueba el formato por los bytes y se borra al quitarla o borrar el anuncio; `GET /api/announcements/image/:id`). Los avisos de la administración ya no se silencian con el sitio abierto: solo los logros y retos (`celebrated`) lo hacen, porque la página ya los celebra.
- **Código de acudiente permanente** (migraciones 0025 y 0026): ya no vence ni es de un solo uso; sirve para hasta 4 acudientes. Se guarda su hash (para buscarlo) y una copia cifrada con AES-256-GCM (`server/utils/crypto-box.ts`, clave `NUXT_ENCRYPTION_KEY`) para volver a mostrarlo. Al desvincular a un acudiente el código se reemplaza (`server/utils/guardian-code.ts`), y un acudiente desvinculado no puede reutilizar un código anterior a su desvinculación.
- **Pixi y celebraciones**: `PixiLive` (ojos que siguen el cursor), `PixelCelebration` (acierto) y `RewardCelebration` (insignia, reto o curso; cola en `useRewards`). Todo respeta «movimiento reducido».
- **Compartir por internet**: `npm run tunel` (Cloudflare Quick Tunnel) inicia el sitio en producción en el puerto 3001, autoriza el dominio en Firebase Authentication y lo quita al cerrar; solo confía en la IP de Cloudflare cuando se inicia con el túnel.
- **Scripts de cuentas** (`server/database/seeds/_accounts.ts`): si el alias «Administrador» ya está en uso, se agrega un número antes de crear la cuenta en Firebase (antes la cuenta quedaba a medias: usuario sin perfil).

## Mejoras innovadoras (solicitud del usuario, 2026-12-02 y 03)
El usuario eligió 11 mejoras de una lista; se implementaron una por una, cada una con su commit. Uso en [MANUAL.md](MANUAL.md); aquí las decisiones técnicas.
- **Mapa de calor del grupo**: `server/utils/mastery.ts` une `attempt_answers` y `adaptive_answers` por competencia; reglas en `shared/utils/mastery.ts` (mínimo 4 respuestas; bajo < 50 %, medio < 75 %, alto ≥ 75 %). `GET /api/teacher/groups/:id/competencias`, componente `docente/MasteryHeatmap`. Solo alias.
- **Asignación inteligente de refuerzos** (migración 0028, `class_group_reinforcements`): `server/utils/reinforcement.ts` elige, para la competencia más débil, una lección publicada con preguntas de práctica de esa competencia, del grado más cercano y aún no hecha. Se completa cuando hay `lesson_progress` completado. Push y auditoría al asignar.
- **Análisis del simulacro** (migración 0029: `attempt_answers.time_ms` y `answer_changes`): el navegador mide el tiempo aproximado por pregunta (tramos de máximo 20 min) y los cambios de respuesta, y los envía en `meta` al entregar. `shared/utils/test-analysis.ts` arma comparación con el intento anterior, lentas, dudas (≥ 2 cambios), sin responder y qué repasar.
- **Alertas tempranas y resumen semanal** (migración 0030, `student_alerts`): reglas puras en `shared/utils/alerts.ts`; `server/utils/early-alerts.ts` evalúa solo a estudiantes con grupo activo o acudiente, deduplica 7 días por tipo y manda una notificación por destinatario. Tareas `alerts:daily` y `guardian:weekly`.
- **Ligas semanales** (migración 0031, `league_members`): `shared/utils/leagues.ts` (semana de Colombia, zonas: hasta 5 o la cuarta parte; sin puntos se baja). Inscripción al sumar puntos (`syncRewards`, solo rol estudiante) o al abrir `/ligas`; los puntos de la semana se leen de `point_ledger`. Cierre idempotente con `cerrarSemana` (tarea `leagues:weekly` o al entrar a la semana siguiente). Alias solo si el perfil es público y con consentimiento.
- **«Explícamelo distinto»**: `useTutorRequest`/`useTutorAvailable` (estado compartido) abren el chat y envían el pedido armado por `pedirExplicacion` (`shared/utils/chat-tutor.ts`, cabe en 500 caracteres; en preguntas pide el concepto sin la respuesta). Sin cambios en el servidor: usa el mismo Firebase AI Logic con App Check.
- **Tarjetas de memoria** (migración 0032, `flashcard_progress`): términos del glosario de los cursos inscritos; mismos intervalos que el repaso (`scheduleAfterReview`). La clave pública es `slug|término normalizado` (no se exponen ids internos).
- **Jefe final del módulo**: solo presentación, sin cambiar la calificación (`shared/utils/boss.ts`). Vida del jefe = aciertos necesarios para aprobar; corazones = errores permitidos + 1, así vencer = aprobar (el resultado final sigue al `passed` del servidor). 6 jefes pixel art originales de 12×12; movimiento reducido respetado.
- **Mapa de Colombia**: mapa de mosaicos (`shared/utils/colombia-grid.ts`, 33 casillas por código DANE, sin archivos de geografía) y `GET /api/admin/map` con agregados por departamento.
- **Encuestas de satisfacción** (migración 0033, `surveys` y `survey_responses`): preguntas NPS/escala/texto validadas en servidor (`shared/utils/surveys.ts`); una respuesta (o omisión) por persona; resultados anónimos. Componente global `SurveyPrompt` en el layout por defecto.

## Acceso con Firebase (solicitud del usuario, 2026-11-30)
- Se empezó de cero: se borraron las cuentas locales anteriores (decisión del usuario).
- Firebase valida contraseñas y envía los correos; `POST /api/auth/session` verifica el ID token (firebase-admin), crea o enlaza la cuenta local por `users.firebase_uid` (migraciones 0017–0018: sin `password_hash` ni tablas de tokens) y abre la sesión propia. Sincroniza correo y verificación en cada ingreso.
- Registro: alias revisado antes (`/api/auth/check-alias`); si el servidor rechaza el perfil, se borra la cuenta recién creada en Firebase. Cuenta a medias → se completa el perfil al ingresar.
- Página `/accion` para los enlaces de Firebase: verificar correo, restablecer contraseña (cierra las demás sesiones) y cambiar correo.
- Eliminar cuenta: contraseña reciente (token de menos de 5 min) → se borra en Firebase y luego todo lo local.
- Desarrollo con el emulador (`npm run firebase:emulador`, proyecto `demo-aprendepixel`). Probado: registro, verificación, ingreso, contraseña incorrecta, restablecimiento y eliminación.

## Sitio de administración `/admin` (solicitud del usuario, 2026-11-30)
- Diseño propio sencillo (`layouts/admin.vue`, clases `adm-*`), ingreso con Firebase y rol `admin` (`middleware/admin.ts`). Cuenta de prueba: `demo.admin@example.com` (emulador); en producción `npm run admin:crear -- correo`.
- Tablero (`/api/admin/stats`): totales y desgloses por departamento, municipio, colegio, grado y curso con filtros en cascada; estudiantes (`/api/admin/students`); usuarios y roles (`/api/admin/users`, suspender también deshabilita en Firebase; nadie puede quitarse su propio rol de admin).
- Contenido: el panel edita el MISMO formato JSON de content/ (exportado de la BD por `server/content/exporter.ts`), lo valida con los mismos esquemas y lo importa con `server/content/importer.ts` (compartido con el script). Lo guardado queda en `admin_content` (migración 0020) y el script de archivos ya no lo sobrescribe. Cursos nuevos en borrador (flujo de revisión); pruebas nuevas sin publicar (`assessments.is_published`); rutas nuevas en borrador.
- Contenido personalizado: `content_audiences` (curso, ruta o prueba → colegio y/o grado). Sin filas lo ven todos; con filas solo quienes coinciden (editores y admin ven todo; docentes coinciden con cualquier grado). **El colegio se confirma por grupos, no por el perfil** (corrección de seguridad elegida por el usuario): un estudiante coincide con los colegios de los grupos a los que se unió con el código del docente; un docente, con los colegios de sus grupos activos. El grado sí sale del perfil. Pendiente opcional: que un administrador confirme a los docentes de cada colegio (hoy el colegio del grupo sale del perfil del docente). Se aplica en catálogo, detalle, lecciones, evaluaciones, rutas, pruebas, recomendaciones, práctica adaptativa y asignaciones de docentes (`server/utils/audience.ts`).
- Solicitudes de colegios (`school_content_requests`): colegio, tipo, grados, descripción y cargo (sin datos personales); al vincular el contenido se limita al colegio y grados pedidos.
- Mensajes de validación de Zod en español (`server/plugins/zod-es.ts`).
- Probado: tablero y filtros, permisos (403/401), roles y suspensión, crear/editar curso desde el formulario, validación, público por colegio y grado (un estudiante de otro colegio no lo ve; uno del colegio y grado sí), solicitudes y vinculación.

## Fase 7 — Accesibilidad ampliada y app sin conexión
- Preferencias (`usePreferences`, `PATCH /api/profile/preferences`, columnas ya existentes en `profiles`): tamaño de texto (escala `--text-scale` en `<html>`), `data-contrast="high"` (tokens redefinidos en `main.css`), `data-motion="reduce"`. Script en `<head>` aplica lo guardado en localStorage antes de pintar. Menú `AccessibilityMenu` ("Aa").
- `ReadAloud`: Web Speech API, por frases, sin autoplay; inglés en en-US. Botón en lecciones; en preguntas si `ttsEnabled`.
- Glosario: tabla `glossary_terms` (migración 0009), `glossary` en `course.json`, `findTermsInText` (sin tildes/mayúsculas, plural simple, palabra completa; pruebas en `text.test.ts`).
- PWA con `@vite-pwa/nuxt` 2.x: estrategia **buildSW** (no injectManifest: falla con SW en TypeScript), `client.registerPlugin: true` (sin esto no se registra), SW en `app/service-worker/sw.ts`. Página sin conexión servida por `server/routes/offline.get.ts` (el módulo convierte `.html` en ruta limpia → el precache pedía "offline" → 404 → instalación fallida).
- SW: precache de assets; NetworkFirst solo para páginas de estudio (`/cursos*`, `/perfil`, `/repaso`) y API de lectura permitida; resto de navegaciones NetworkOnly + página sin conexión. Mensajes `CACHE_URLS` (descargar curso), `SET_USER` (si cambia la persona se borran copias; se envía en cada montaje de la app), `CLEAR_USER_DATA`.
- Cola sin conexión (`useOffline`, IndexedDB `aprendepixel/pendientes`, por usuario): respuestas de práctica/repaso y "completar lección"; se envía en orden al volver la red; errores 4xx se descartan. Guardar copia plana (los Proxy de Vue no se pueden clonar).
- Cierre de sesión seguro: exige respuesta del servidor (sin red se bloquea); luego borra copias, cola y descargas.
- Íconos: `npm run icons` (PNG generado con zlib, sin dependencias). Prueba local: `npm run build` + `npm run serve:prod` (puerto 3001).
- Nota: el navegador integrado de la app de escritorio no conserva registros de service worker; probar con Chrome/Playwright.
- Verificado con Playwright (Chromium real): SW activo con 60 archivos; descarga de curso; sin red abren lecciones descargadas y lo demás muestra la página sin conexión; 2 respuestas + lección completada en cola → al reconectar llegan a la BD en orden (correctas, primer intento); cierre de sesión sin red bloqueado; al iniciar sesión otra cuenta se borran las copias de la anterior.

## Fase 6 — Docentes y acudientes
- Migración 0008: `class_groups` (código de 8 caracteres único), `class_group_members`, `class_group_assignments` (fecha límite), `guardian_link_codes` (solo hash, un uso, 48 h), `guardian_links` (activo/revocado, CHECK no auto-vínculo); `auth_rate_limits` con acciones `join_code` y `guardian_code`.
- Registro con `accountType` (student/teacher/guardian) → rol; docentes y acudientes no hacen la configuración académica. `GET /api/auth/me` devuelve `roles`; `homeFor` envía a `/docente` o `/acudiente`; el correo verificado redirige al panel según rol. Middleware de página `role`.
- Servidor: `server/utils/roles.ts` (`requireRole`, `generateCode` con `crypto.randomInt`), `groups.ts` (`getOwnedGroup` responde 404 si el grupo no es del docente; `lessonsDoneBy` agrupado), `guardian.ts` (`getLinkedStudent`).
- API docente `/api/teacher/groups` (+ `/:id`, PATCH renombrar/código nuevo/archivar, `/assignments`, `/members/:member`). Estudiante: `/api/groups/join`, `/api/groups/mine`, `/api/groups/:id/membership`. Acudiente: `/api/guardian/codes` (lo genera el estudiante), `/my-guardians` (+ DELETE), `/link`, `/students` (+ `/:id/privacy`, DELETE). Nunca se expone el correo.
- UI: `/docente`, `/docente/grupos/:id`, `/acudiente`; en `/perfil` del estudiante `CuentaMyGroups` y `CuentaMyGuardians`.
- Pruebas: `tests/unit/codes.test.ts`. Cuentas de prueba en `tests/fixtures/demo-accounts.json` (docente, segundo docente, acudiente).
- Pendiente para producción: verificar cuentas docentes con la institución.

## Fase 5B — Diagnóstico y simulacros
- `content/tests/*.json` (esquema `standaloneTestSchema`): diagnósticos 1-3, 4-5, 6-8, 9-11 (10 preguntas, 2 por área) y `simulacro-saber11-1` (25 preguntas, 45 min, con textos/tablas compartidos). Preguntas con prefijo `test-<clave>.`; toda pregunta exige competencia (define el área).
- Migración 0007: `assessments.description_md`, `min_grade`, `max_grade`, CHECK de grados y columna generada VIRTUAL `standalone_key` con UNIQUE (unicidad de pruebas sin curso).
- Lógica pura `shared/utils/tests.ts` (desglose por área/competencia, niveles orientativos, `recommendCourses` que nunca sugiere cursos que empiezan más de 1 grado por encima). `parseColombianNumber` en `shared/utils/text.ts` ("68.000" = 68000; la coma es decimal).
- API `/api/tests?type=`, `/api/tests/:key`, `/start` (el servidor guarda la hora de inicio; reanuda intentos vigentes), `/submit` (califica, marca fuera de tiempo con 30 s de gracia, 409 si ya se entregó, errores al repaso, sin puntos; cuenta como día de racha).
- UI: `pruebas/TestRunner` (intro, temporizador con avisos aria-live a 10/5/1 min y entrega automática, resultados, revisión), `/diagnostico` (elige por grado), `/simulacros`, `/simulacros/:key`; invitación al diagnóstico en `/perfil`; `CursosNav` con Diagnóstico y Simulacros.
- Nota: el servidor de desarrollo puede caer con "worker exited" tras muchas recargas en caliente; se soluciona reiniciando `npm run dev`.

## Fase 5A — Repaso, rutas y mapa
- Repaso Leitner (`shared/utils/review.ts`, pruebas en `tests/unit/review.test.ts`): cajas 1–5, intervalos 1/3/7/14/30 días; acierto en caja 5 = dominada. Tabla `review_items` (migración 0006). Entran: primer intento fallido en práctica y respuestas incorrectas de retos/finales (`server/utils/review-queue.ts`). `GET /api/review` (máx. 10 para hoy), `POST /api/review/answer` (409 si aún no toca; no da puntos). Página `/repaso`; aviso en `/perfil` (`reviewDue` en `/api/me/learning`). `npm run review:backfill` carga errores anteriores.
- Rutas: `content/paths.json` → `learning_paths` + `learning_path_courses` (las importa `db:seed:content`; valida que los cursos existan). `GET /api/paths`, `GET /api/paths/:slug` (continuar = curso empezado sin terminar, si no el primero pendiente). Páginas `/cursos/rutas`, `/cursos/rutas/:slug`.
- Mapa de mundos `/cursos/mapa`: 5 mundos × 11 estaciones (una por grado desde 2026-12-02; antes 4 bandas), "Próximamente" donde falta curso; lista ordenada accesible con estado de cada curso.
- Subnavegación `CursosNav` (Catálogo, Rutas, Mapa, Repaso) para mantener la navegación principal en 4 opciones.
- `getPublicQuestionsByIds` y `courseProgressMap` en `server/utils/learning.ts`.

## Fase 4 — Motivación y ranking
- Reglas PUBLICADAS en `shared/utils/gamification.ts` (POINT_RULES, STREAK_RULES, SCORING_NOTES, LEVELS, BADGES, CHALLENGES); se muestran en /puntajes#reglas y /ayuda. Fechas en hora de Colombia (UTC−5).
- Tablas (migración 0005): activity_days, streaks (proyección), point_rules, point_ledger (UNIQUE user+regla+fuente = sin puntos repetidos), badges, user_badges, app_settings (`leaderboard_min_participants`=5).
- Motor `server/services/gamification.ts` → `syncGamification(db, userId)`: reconstruye desde hechos (lecciones, prácticas al primer intento, retos/finales aprobados, cursos, hitos de racha, retos diarios/semanales, insignias) con INSERT IGNORE. Idempotente. Se llama tras completar lección, responder práctica correcta y entregar reto (`server/utils/rewards.ts`, no bloquea si falla).
- Racha: día válido = lección completada o reto/evaluación entregados. Protector: 3 días en una semana ISO → +1 (máx. 2); cubre 1 día perdido; 2 días perdidos reinician.
- API: `GET /api/me/stats`, `GET /api/leaderboard?period=month|all&metric=points|days&scope=national|department|municipality|school&code=`. Ranking: solo visibilidad ≠ private + consentimiento vigente; "solo colegio" solo en su colegio; umbral 5; desempate por quien llegó primero; solo alias y avatar.
- UI: `motivacion/StatsPanel` en /perfil (nivel, racha, calendario 5 semanas, retos, insignias, últimos puntos), /puntajes (periodo, medida puntos/constancia, ámbito, selectores de ubicación, estados ocultos/privados), `RewardToasts` (avisos aria-live).
- Scripts: `npm run gamification:sync` (recalcula a todos), `npm run db:seed:demo` (14 estudiantes DEMO_ sin acceso, @example.com, con estudio simulado; solo desarrollo).

## Catálogo actual: un curso por grado y área (2026-12-02)

Reorganización pedida por el usuario: los 40 cursos por bandas de grado (1–3, 4–5, 6–8, 9–11) se reemplazaron por **55 cursos, uno por cada grado (1.º a 11.º) y área**, con slug `<área>-<grado>` (por ejemplo `matematicas-2`). Cada curso recomienda como prerrequisito el del grado anterior de la misma área. Los 40 cursos anteriores quedaron **archivados** en la base de datos (fuera del catálogo; se conservan progreso, puntos y certificados).

**Referentes**: Derechos Básicos de Aprendizaje (DBA) y Estándares Básicos de Competencias del MEN (Lenguaje, Matemáticas, Ciencias Sociales, Ciencias Naturales), Currículo Sugerido de Inglés y niveles del MCER (A1 en 6.º, A2 en 7.º–8.º, B1 en 10.º–11.º), y competencias de la Guía de orientación Saber 11 en los cursos de 10.º y 11.º. En Matemáticas, la **multiplicación y la división empiezan en 2.º** (tablas del 2, 3, 4, 5 y 10, y división como reparto), como indica el DBA de 2.º.

**Progresión de actividades** (`scripts/contenido/plan.mjs`): la cantidad aumenta con cada grado y la dificultad base sube de 1 a 4 (cursos de dificultad 1 a 5).

| Grado | Módulos × lecciones | Prácticas por lección | Reto por módulo | Evaluación final | Actividades |
|---|---|---|---|---|---|
| 1.º | 3 × 2 | 3 | 3 | 6 | 33 |
| 2.º | 3 × 2 | 3 | 3 | 8 | 35 |
| 3.º | 3 × 2 | 4 | 3 | 8 | 41 |
| 4.º | 4 × 2 | 3 | 4 | 10 | 50 |
| 5.º | 4 × 2 | 4 | 3 | 10 | 54 |
| 6.º | 4 × 2 | 4 | 4 | 12 | 60 |
| 7.º | 4 × 2 | 5 | 4 | 12 | 68 |
| 8.º | 5 × 2 | 4 | 4 | 14 | 74 |
| 9.º | 5 × 2 | 4 | 5 | 14 | 79 |
| 10.º | 5 × 2 | 5 | 4 | 15 | 85 |
| 11.º | 5 × 2 | 5 | 5 | 16 | 91 |

Total: 55 cursos, 450 lecciones y 3.350 actividades (antes: 40 cursos, 165 lecciones y 688 actividades). Rutas: una por grado (`grado-1` … `grado-11`) y «Rumbo a Saber 11» (cursos de 9.º a 11.º); las 5 rutas anteriores quedaron archivadas.

**Generador** (`scripts/contenido/`): cada curso se escribe en `cursos/<área>/<grado>.mjs` con un formato compacto (`dsl.mjs`) y `generar.mjs` produce `content/courses/*`, `content/paths.json` y los simulacros de Saber 11; valida que cada curso cumpla exactamente el plan. En Matemáticas, `cursos/matematicas/_gen.mjs` genera actividades con la respuesta **calculada** (semilla fija: siempre las mismas). `revisar.ts` valida todo con el esquema del importador.

**Simulacros de Saber 11 con la cantidad real de preguntas** (Guía de orientación Saber 11 del ICFES, 2026, cuadernillo estándar: LC 41, MAT 50, SC 50, CN 58, ING 55 = 254 en dos sesiones de 4 h 30 min):
- Por área (`saber11-<área>-1`, formulario A): 41, 50, 50, 58 y 55 preguntas, con unos 2,2 minutos por pregunta (95 a 130 min).
- Completo (formulario B, preguntas distintas): `simulacro-saber11-sesion-1` (MAT 25, LC 41, SC 25, CN 29 = 120) y `simulacro-saber11-sesion-2` (MAT 25, SC 25, CN 29, ING 55 = 134), cada una de 4 h 30 min. Reemplazan a `simulacro-saber11-1` y `-2` (25 preguntas), que quedaron sin publicar.
- 508 preguntas: se reutilizaron las 58 anteriores y se escribieron o generaron 450. Competencias aproximadas a la Guía: Matemáticas 31/47/22 %, Sociales 35/40/25 %, Ciencias 34/34/33 %. Los textos compartidos llevan el encabezado «Responda las preguntas N a M…» con la numeración real; el límite de tiempo del esquema subió a 4 h 30 min (16.200 s).

Contenido de demostración original. Antes de producción, revisar con docentes los datos legales, históricos y económicos (por ejemplo, artículos de la Constitución, fechas de la Independencia y del siglo XX, cifras de población y biodiversidad) y la pertinencia de cada curso para su grado.

## Stack
- Nuxt 4.7 + Vue 3 + TypeScript; Tailwind CSS 4; Zod (validación compartida en `shared/utils`); markdown-it (html deshabilitado).
- MySQL 8.4 (Docker) + Drizzle ORM 0.45 / drizzle-kit 0.31; tsx para scripts; Vitest.
- Auth: Firebase Authentication (contraseñas, verificación, recuperación, cambio de correo, borrado) + sesión propia en BD (cookie HttpOnly `ap_session`). Los correos los envía Firebase; el proyecto ya no usa Nodemailer ni SMTP propio.
- Firebase Cloud Messaging (push) y Firebase AI Logic (chat con Gemini); `@vite-pwa/nuxt` para la app instalable; Chart.js para el tablero; `read-excel-file` para importar cuentas.

## Comandos
```
npm install
copy .env.example .env      # completar NUXT_PUBLIC_FIREBASE_*, NUXT_ENCRYPTION_KEY y secrets/ (ver MANUAL.md §8–9)
npm run db:up               # MySQL 3306 + Adminer http://localhost:8080 (servidor: mysql, usuario: aprendepixel)
npm run db:migrate
npm run db:seed             # catálogos (idempotente)
npm run db:seed:schools     # 17.871 colegios MEN 2025
npm run db:seed:content     # cursos de content/ (solo los modificados; "-- --force" reimporta todo)
npm run content:check       # verifica que cada clave de respuesta acepte la correcta y rechace una incorrecta
npm run firebase:emulador   # emulador de Firebase Auth (otra terminal); panel http://127.0.0.1:4000
npm run usuarios:prueba     # cuentas de prueba en el emulador (incluye admin)
npm run dev                 # http://localhost:3000 (en PowerShell: npm.cmd)
npm run dev:emulador        # lo mismo, apuntando al emulador de Firebase
npm test                    # Vitest (19 archivos, 122 pruebas)
npm run typecheck
npm run tunel               # compartir el sitio por internet (requiere npm run build)
```
Cuentas de prueba (emulador): `tests/fixtures/demo-accounts.json`. Enlaces de correo del emulador: http://127.0.0.1:4000/auth o `GET http://127.0.0.1:9099/emulator/v1/projects/demo-aprendepixel/oobCodes`.

## Contenido (cómo crear cursos)
- `content/competencies.json`: competencias por área (códigos LC-, MAT-, SC-, CN-, ING-). Referencia ICFES a validar contra la guía vigente.
- `content/courses/<slug>/course.json` + `lessons/<clave>.md`. Esquema Zod en `server/content/schema.ts` (valida claves únicas, 1 correcta en single_choice, etc.). **Desde 2026-12-02 estos archivos (y los simulacros de Saber 11) se generan** con `npm run content:generar` a partir de `scripts/contenido/`: se editan las fuentes, no los JSON.
- 7 tipos de pregunta: single_choice, multi_choice, true_false (`answer`), matching (`pairs`), ordering (`items` en orden correcto), numeric (`value`, `tolerance`, `unit`), short_text (`accepted`).
- Ejercicio interactivo opcional en cualquier pregunta: `widget` con `kind` = `number_line` (`min`, `max`, `step`, `labelEvery`, `fractions`, `point` solo si no es numérica), `fraction` (`shape`: circle/bar/grid, `parts`, `shaded` solo si no es numérica) o `bar_chart` (`max`, `step`, `bars`, `ask` = barra que construye el estudiante, sin valor). En preguntas numéricas la respuesta es el número que se forma con la figura.
- El importador usa claves estables: reimportar NO duplica ni borra progreso (verificado). Lecciones/módulos eliminados del JSON se borran (cascada a su progreso); preguntas eliminadas pasan a `retired`.

## Estructura clave
- Esquema `server/database/schema/`: `reference`, `identity`, `profile`, `catalog` (competencies, courses, course_objectives/grades/competencies/prerequisites, modules, lessons), `assessment` (assessments con CHECK de padre por tipo, questions, question_options, question_numeric_answers, question_text_answers, assessment_questions), `progress` (enrollments, lesson_progress, assessment_attempts, attempt_answers); después se sumaron foro, apuntes, acudientes, grupos, gamificación, paquetes, push, certificados y ajustes. 83 tablas; migraciones 0000–0033.
- `server/utils/`: `grading.ts` (funciones puras + `solutionFor`), `learning.ts` (preguntas públicas sin respuestas y con opciones barajadas, claves de respuesta, inscripción, finalización de curso), `markdown.ts`, más auth (`security`, `session`, `rate-limit`, `mail`, `accounts`), `db`.
- API: `courses` (catálogo con filtros area/grade/difficulty/maxMinutes/q), `courses/:slug`, `courses/:slug/lessons/:key` (+ `/complete`), `courses/:slug/assessments/:key` (+ `/answer` para prácticas, `/submit` para retos/final), `me/learning`; además auth, geo, profile.
- Páginas: `/cursos` (filtros en la URL, botón "Para mi grado"), `/cursos/:slug`, `/cursos/:slug/leccion/:key`, `/cursos/:slug/evaluacion/:key`, `/perfil` (continuar estudiando + estadísticas).
- Componentes: `quiz/QuestionInput` (7 tipos, teclado: ordenar con ↑/↓), `quiz/PracticeQuestion`, `quiz/SolutionText`, `pixel/PixelCelebration` (no bloquea, se oculta en 1,6 s, estática con movimiento reducido), `cursos/CourseCard`. Estilos de lectura `.prose-pixel`.

## Reglas pedagógicas implementadas
- Práctica: retroalimentación inmediata, pista opcional, reintento ilimitado, sin pérdida de progreso.
- Completar lección exige responder todas sus preguntas de práctica (actividad significativa, validado en servidor).
- Retos/final: se entregan completos; soluciones y explicaciones solo después; se puede reintentar; aprobación por % (60 retos, 70 final).
- Curso completado = todas las lecciones + final aprobado.
- Calificación siempre en servidor; las respuestas correctas nunca viajan al navegador antes de responder (verificado).

## Pendiente
Decisiones u operaciones que **no** son huecos de código (todo lo planeado está implementado):
- **Firebase local listo, con una salvedad por el túnel**: la clave VAPID y App Check (reCAPTCHA Enterprise, protección de referencia aplicada y protección contra repetición inhabilitada) ya están configurados, y el chat Tutor Pixel y las notificaciones push con portada funcionan con el proyecto real (2026-12-02). Para usar el chat por el túnel de Cloudflare, la clave de reCAPTCHA debe incluir el dominio `trycloudflare.com`.
- **Revisión legal** del tratamiento de datos de menores (Ley 1581 de 2012) antes de operar públicamente.
- **Revisión del contenido con docentes**: los 55 cursos y los 508 ítems de los simulacros de Saber 11 son de demostración (datos legales, históricos y económicos, y adecuación a cada grado; ver «Catálogo actual»). Los simulacros siguen la estructura del ICFES, pero no son preguntas oficiales ni predicen el puntaje.
- **Cuentas docentes**: verificarlas con la institución antes de producción. Opcional: que un administrador confirme a los docentes de cada colegio (hoy el colegio del grupo sale del perfil del docente).
- **Escala**: el ranking se calcula al consultar; si crece el volumen, precalcularlo con una tarea programada.
- **`npm audit`**: los avisos son de paquetes internos de Firebase que el proyecto no usa; revisar al actualizar Firebase (MANUAL §11).
- **No verificado en navegador real**: `prefers-reduced-motion` (la regla CSS y las animaciones nuevas lo respetan, pero no se probó con emulación).
- **Mejoras sin probar con el proyecto real de Firebase**: las notificaciones de alertas, resumen semanal, refuerzos y ascensos de liga, y la respuesta del tutor a «Explícamelo distinto», se probaron solo con el emulador (sin dispositivos registrados ni IA). El envío usa las mismas funciones ya verificadas con Firebase real.
- **Cuentas de Firebase real sin datos locales**: si se reinicia la base de datos, las cuentas que ya existían en Firebase no tienen fila local (ver MANUAL §9 y §12).

## Verificaciones (2026-11-29)
- `nuxt typecheck` sin errores; Vitest 8/8 (todos los tipos, tolerancia numérica, normalización de texto, respuestas malformadas).
- Importador: 1 curso, 9 lecciones, 41 preguntas; segunda ejecución omite (hash); `--force` conserva progreso y no duplica.
- API: lección sin sesión 401; payload sin claves de respuesta; completar sin práctica → 409; reto 2/4 → 50% no aprobado.
- Navegador: catálogo y filtro por grado (estado vacío), detalle con "Continuar", respuesta corta incorrecta→explicación→reintento correcto con celebración, ordenar con botones (anuncio aria-live), selección múltiple, completar lección, reto con advertencia de preguntas sin responder → 75% aprobado y foco en el resultado, perfil con progreso; móvil sin desbordamiento horizontal.
- Lote 2 (2026-11-29): 4 cursos importados sin errores de esquema; `content:check` 121/121 coherentes; catálogo muestra 5 cursos y filtros por grado/área correctos; lección de lectura sin desbordamiento en móvil.
- Fase 4 (2026-11-29): Vitest 21/21 (racha con protectores, semanas ISO, zona horaria, niveles); sync idempotente (2.ª ejecución 0 puntos; 15 usuarios); ranking por API: privados excluidos, "solo colegio" solo en colegio, Antioquia (4) y Cali (3) ocultos por umbral, empates correctos, sin correo/ids/colegio en la respuesta; navegador: panel de perfil, cambio de privacidad → aparece en colegio y no en nacional, avisos "+7 (acierto + reto diario)" y "+10 lección"; total 97 = 78+7+2+10.
- No verificado: `prefers-reduced-motion` en navegador real (regla CSS presente, sin emulación disponible).
- Revisión completa (2026-12-02): `npm test` 19 archivos / 122 pruebas; `nuxt typecheck` sin errores; `content:check` 904 preguntas coherentes. Búsqueda de código sin uso (componentes, composables, utilidades, endpoints, imágenes públicas, dependencias): sin hallazgos. Sitio levantado con el proyecto real de Firebase (`/api/health` con base de datos conectada; `/acceso` y `/cursos` responden 200). Después se probó en navegador, con Firebase real: inicio de sesión, chat Tutor Pixel (App Check con reCAPTCHA Enterprise), portadas de anuncios y el túnel de Cloudflare (`/api/health` por el enlace público). Los anuncios se actualizan solos (al cambiar de página, al volver a la pestaña y cada minuto). También se probó una notificación push con portada enviada desde el panel: Firebase la entregó y llegó al navegador con la imagen, con el sitio abierto.
- Reorganización académica (2026-12-02): `content:generar` en modo estricto (55 cursos, 3.350 actividades, 12 rutas, 7 simulacros de Saber 11 con 41/50/50/58/55 y 120 + 134 preguntas); `content:revisar` sin errores de esquema; `db:seed:content` importó los 55 cursos, archivó los 40 anteriores y despublicó los 2 simulacros reemplazados; `content:check` 4.722 preguntas coherentes; `npm test` 122/122; `nuxt typecheck` sin errores. En el navegador: catálogo con 5 cursos por grado, mapa con 11 estaciones por mundo, rutas por grado (30 a 50 lecciones) y `/simulacros` con los nuevos tamaños. No se presentó un simulacro completo de principio a fin en el navegador.
- Mejoras innovadoras (2026-12-03): `npm test` 27 archivos / 171 pruebas; `nuxt typecheck` sin errores; migraciones 0028–0033 aplicadas. En el navegador, con el emulador y cuentas de prueba: mapa de calor y refuerzos (14 asignados), análisis de un simulacro entregado dos veces, alertas en el grupo del docente y en `/acudiente` con su resumen semanal (la tarea no repite alertas y fuera de horario no actúa), cierre de una semana de liga (de 15, suben 4) e inscripción automática en `/ligas`, tarjetas de memoria (sesión completa con progreso guardado), botón «Explícamelo distinto» que abre el tutor, batalla contra el jefe al entregar un reto aprobado, mapa de Colombia con detalle por departamento, y una encuesta creada, respondida (con validación) y con resultados y NPS.
