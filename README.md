<div align="center">

<img src="public/favicon.svg" alt="Logo de AprendePixel" width="96" height="96">

```text
 █▀█ █▀█ █▀█ █▀▀ █▄ █ █▀▄ █▀▀   █▀█ █ ▀▄▀ █▀▀ █
 █▀█ █▀▀ █▀▄ ██▄ █ ▀█ █▄▀ ██▄   █▀▀ █ █ █ ██▄ █▄▄
```

**▶ PRESS START TO LEARN ◀**

Plataforma educativa gratuita con estilo retro para estudiantes de **1.º a 11.º** en Colombia.
Cursos, retos, rachas, avatares y simulacros tipo Saber en las 5 áreas.

[![CI](https://github.com/luis3698/aprendepixel/actions/workflows/ci.yml/badge.svg)](https://github.com/luis3698/aprendepixel/actions/workflows/ci.yml)
![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?style=flat-square&logo=nuxt.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.4-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth_·_FCM_·_AI_Logic-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Licencia](https://img.shields.io/badge/licencia-propietaria-red?style=flat-square)

</div>

```text
╔══════════════════════════════════════════════════════════════╗
║  ★ MENÚ PRINCIPAL ★                                          ║
║                                                              ║
║   ▸ 1-1  ¿Qué es AprendePixel?                               ║
║   ▸ 1-2  Poderes del juego (funciones)                       ║
║   ▸ 2-1  Equipo necesario (requisitos)                       ║
║   ▸ 2-2  Instalar el juego                                   ║
║   ▸ 2-3  Conectar Firebase                                   ║
║   ▸ 3-1  Controles (comandos)                                ║
║   ▸ 3-2  Mapa del proyecto                                   ║
║   ▸ 4-1  Manual completo  →  docs/MANUAL.md                  ║
╚══════════════════════════════════════════════════════════════╝
```

## ▸ 1-1 · ¿Qué es AprendePixel?

Una aplicación web (celular, tableta y computador) con cursos cortos organizados por **área** y **grado**, con retroalimentación inmediata y una motivación de videojuego: puntos, niveles, rachas, insignias, avatares y puntajes destacados.

| Área | Primaria | Secundaria |
|---|---|---|
| 📖 Lectura | Lectura | Lectura Crítica |
| ➗ Matemáticas | Pensamiento matemático | Matemáticas |
| 🌎 Sociales | Sociedad | Sociales y Ciudadanas |
| 🔬 Ciencias | Ciencias | Ciencias Naturales |
| 💬 Inglés | Inglés | Inglés |

> ⚠ AprendePixel **no es una prueba oficial** y no está afiliado al ICFES ni al Ministerio de Educación Nacional.

## ▸ 1-2 · Poderes del juego

```text
 ┌─ ESTUDIANTE ─────────────────────┐  ┌─ DOCENTE Y ACUDIENTE ────────────┐
 │ ■ 55 cursos (1.º a 11.º) · rutas │  │ ■ Grupos con código              │
 │ ■ 7 tipos de pregunta            │  │ ■ Asignar cursos y simulacros    │
 │ ■ Práctica adaptativa · Repaso   │  │ ■ Avance por estudiante          │
 │ ■ Tarjetas de memoria            │  │ ■ Mapa de calor por competencia  │
 │ ■ Diagnóstico · Simulacros Saber │  │ ■ Refuerzos automáticos          │
 │ ■ Análisis de cada simulacro     │  │ ■ Alertas tempranas              │
 │ ■ Jefe final en cada módulo      │  │ ■ Exportar a CSV y PDF           │
 │ ■ Ligas semanales                │  │ ■ Panel del acudiente con        │
 │ ■ Retos dinámicos · Rachas       │  │   resumen semanal                │
 │ ■ 18 insignias · 20 avatares     │  └──────────────────────────────────┘
 │ ■ Cuaderno de apuntes            │  ┌─ ADMINISTRACIÓN (/admin) ────────┐
 │ ■ Foro de preguntas moderado     │  │ ■ Tablero en vivo con gráficas   │
 │ ■ Plan de estudio + recordatorio │  │ ■ Mapa de Colombia               │
 │ ■ Chat educativo Tutor Pixel     │  │ ■ Usuarios: buscar, bloquear,    │
 │ ■ «Explícamelo distinto» con IA  │  │   eliminar, cambiar correo       │
 │ ■ Notificaciones push            │  │ ■ Paquetes e importar Excel      │
 │ ■ Certificados verificables      │  │ ■ Reportes en Excel y PDF        │
 │ ■ Instalable y sin conexión      │  │ ■ Banco de preguntas             │
 │ ■ Tema oscuro, claro o auto      │  │ ■ Editor de certificados         │
 │ ■ Accesibilidad: Aa, voz,        │  │ ■ Avisos push y anuncios         │
 │   alto contraste                 │  │ ■ Encuestas de satisfacción      │
 └──────────────────────────────────┘  │ ■ Auditoría · Mantenimiento      │
                                       │ ■ Editor de contenido            │
                                       └──────────────────────────────────┘
```

El detalle de cada función, por tipo de cuenta, está en el **[manual](docs/MANUAL.md)**.

## ▸ 2-1 · Equipo necesario

| Objeto | Versión |
|---|---|
| 🟩 [Node.js](https://nodejs.org) | 22.22 o 24.15+ |
| 🐳 [Docker Desktop](https://www.docker.com/products/docker-desktop/) | Reciente (para MySQL) |
| 🔥 Proyecto de [Firebase](https://console.firebase.google.com) | Para el acceso, las notificaciones y el chat |
| 🌿 Git | Cualquiera |

## ▸ 2-2 · Instalar el juego

```text
 NIVEL 1 ░░░░░░░░░░  Dependencias y entorno
```
```powershell
npm install
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Pega el resultado en `NUXT_ENCRYPTION_KEY` del `.env` (cifra el código de acudiente).

> 🪟 En PowerShell, si `npm` dice que la ejecución de scripts está deshabilitada, usa `npm.cmd` (y `npx.cmd`).

```text
 NIVEL 2 ▓▓▓░░░░░░░  Base de datos (MySQL en Docker)
```
```powershell
npm run db:up
npm run db:migrate
npm run db:seed
npm run db:seed:schools
npm run db:seed:content
```

```text
 NIVEL 3 ▓▓▓▓▓▓░░░░  Conectar Firebase  →  ver 2-3
```

```text
 NIVEL 4 ▓▓▓▓▓▓▓▓░░  Crear tu cuenta de administración
```
```powershell
npm run admin:crear -- tu-correo@dominio.com
```

```text
 NIVEL 5 ▓▓▓▓▓▓▓▓▓▓  ¡START!
```
```powershell
npm run dev
```

Abre **<http://localhost:3000>** · Administración: **<http://localhost:3000/admin>** · Base de datos (Adminer): **<http://localhost:8080>**

> 🕹 **Modo práctica sin internet:** `npm run firebase:emulador` en una terminal y `npm run dev:emulador` en otra. Usa cuentas de prueba (`demo.admin@example.com`, contraseña `Demo2026pixel`), pero no tiene notificaciones push ni chat.

## ▸ 2-3 · Conectar Firebase

En la consola de Firebase de tu proyecto:

| # | Dónde | Qué hacer |
|---|---|---|
| 1 | Authentication → Método de acceso | Activar **Correo electrónico/contraseña** |
| 2 | Configuración → General → Tus apps | Copiar `apiKey`, `authDomain`, `projectId`, `messagingSenderId` y `appId` a `NUXT_PUBLIC_FIREBASE_*` |
| 3 | Cloud Messaging → Certificados push web | Clave pública en `NUXT_PUBLIC_FIREBASE_VAPID_KEY` |
| 4 | Cuentas de servicio → Generar clave privada | Guardar el JSON como `secrets/firebase-admin.json` (nunca se sube a git) |
| 5 | AI Logic → Comenzar | Elegir **Gemini Developer API** |
| 6 | App Check (recomendado) | Clave web de Fraud Defense (reCAPTCHA Enterprise) en `NUXT_PUBLIC_FIREBASE_APP_CHECK_SITE_KEY` |

Paso a paso completo, cuotas y seguridad: **[docs/MANUAL.md § 9](docs/MANUAL.md#9-configurar-el-proyecto-real-de-firebase)**.

## ▸ 3-1 · Controles

| Botón | Acción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run dev:emulador` | Servidor de desarrollo con el emulador de Firebase |
| `npm run build` | Compilar para producción (`node .output/server/index.mjs` para ejecutar) |
| `npm test` · `npm run typecheck` | Pruebas unitarias · verificación de tipos |
| `npm run db:migrate` | Aplicar migraciones |
| `npm run db:seed:content` | Importar o actualizar cursos (conserva el progreso) |
| `npm run content:check` | Revisar que cada pregunta acepte su respuesta correcta |
| `npm run content:generar` | Generar cursos, rutas y simulacros Saber 11 desde `scripts/contenido/` |
| `npm run gamification:sync` | Recalcular puntos, rachas e insignias |
| `npm run admin:crear -- <correo>` | Crear una cuenta de administración |
| `npm run user:role -- <correo> <rol> [--quitar]` | Dar o quitar un rol |
| `npm run db:seed:demo` | Estudiantes de demostración (solo desarrollo) |
| `npm run db:studio` | Explorador visual de la base de datos |
| `npm run tunel` | Compartir el sitio por internet desde tu computador (ver el manual) |

## ▸ 3-2 · Mapa del proyecto

```text
 📁 app/            Interfaz: páginas, componentes pixel, composables
 📁 server/         API (Nitro), esquema de la base de datos, servicios
 📁 shared/utils/   Reglas compartidas (validación, retos, chat)
 📁 content/        Cursos en JSON + lecciones en Markdown
 📁 drizzle/        Migraciones SQL versionadas
 📁 data/           Datos públicos (DANE, MEN)
 📁 tests/          Pruebas unitarias
 📁 docs/           Manual y bitácora de implementación
 📁 public/         Íconos y service worker de notificaciones
```

## ▸ 4-1 · Documentación

| Archivo | Contenido |
|---|---|
| 📘 [docs/MANUAL.md](docs/MANUAL.md) | Manual completo: roles, instalación, Firebase, operación, seguridad y solución de problemas |
| 📜 [docs/BITACORA_IMPLEMENTACION.md](docs/BITACORA_IMPLEMENTACION.md) | Decisiones técnicas por fase |
| 🛡 [SECURITY.md](SECURITY.md) | Cómo reportar vulnerabilidades |

### Fuentes de datos de terceros

| Datos | Fuente | Licencia |
|---|---|---|
| Departamentos y municipios (DIVIPOLA) | DANE, vía [datos.gov.co](https://www.datos.gov.co/d/gdxc-w37w) | CC BY-SA 4.0 |
| Directorio de establecimientos educativos (2025) | Ministerio de Educación Nacional, vía [datos.gov.co](https://www.datos.gov.co/d/cfw5-qzt5) | CC BY-SA 4.0 |

Hay **un curso por grado (1.º a 11.º) y área**: 55 cursos con 3.350 actividades que aumentan en cantidad y dificultad con cada grado, alineados con los DBA y los Estándares Básicos de Competencias del MEN. Los simulacros de Saber 11 tienen la cantidad de preguntas del examen real (254 en dos sesiones). Los cursos actuales son **contenido de demostración** y deben ser revisados por docentes antes de usarse en producción.

```text
            ★ GAME OVER? NO: ¡SIGUE APRENDIENDO! ★
```

---

<div align="center">

**© 2026 Luis Gerardo Mancilla Gamboa. Todos los derechos reservados.**

Este proyecto es software propietario ([LICENSE](LICENSE)). Queda prohibida la copia, modificación, distribución,
sublicencia o uso comercial de este software, total o parcial, sin autorización previa y por escrito del autor.

</div>
