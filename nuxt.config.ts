import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'

/** Revisión de la página sin conexión: cambia cuando cambia su contenido (para que el service worker la actualice). */
const offlineRevision = createHash('sha256').update(readFileSync('server/routes/offline.get.ts')).digest('hex').slice(0, 16)

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: true },

  modules: ['@vite-pwa/nuxt'],

  css: ['~/assets/css/main.css'],

  /**
   * App instalable y estudio sin conexión. Service worker propio en app/service-worker/sw.ts
   * (estrategia buildSW: se compila desde TypeScript y recibe la lista de archivos a precargar).
   * Desactivado en desarrollo para no interferir con la recarga en caliente.
   */
  pwa: {
    strategies: 'buildSW',
    filename: 'sw.js',
    registerType: 'autoUpdate',
    manifest: {
      name: 'AprendePixel',
      short_name: 'AprendePixel',
      description: 'Cursos gratuitos con estilo retro para primaria y secundaria en Colombia. Estudia incluso sin conexión.',
      lang: 'es-CO',
      start_url: '/perfil',
      scope: '/',
      display: 'standalone',
      orientation: 'portrait',
      background_color: '#0b120e',
      theme_color: '#0b120e',
      categories: ['education'],
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    buildSW: {
      swSrc: 'app/service-worker/sw.ts',
      globPatterns: ['**/*.{js,css,png,svg,ico,woff2}'],
    },
    // Página sin conexión (ruta del servidor /offline, contenido fijo sin datos personales).
    additionalManifestEntries: [{ url: '/offline', revision: offlineRevision }],
    // registerPlugin: el módulo v2 solo registra el service worker si se activa explícitamente.
    client: { registerPlugin: true, installPrompt: true, periodicSyncForUpdates: 3600 },
    devOptions: { enabled: false },
  },

  vite: {
    plugins: [tailwindcss()],
    // Se preparan de antemano para que las gráficas y Firebase no fallen la primera vez en desarrollo.
    optimizeDeps: { include: ['chart.js', 'vue-chartjs', 'firebase/ai', 'firebase/app-check', 'firebase/messaging'] },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'es-CO' },
      title: 'AprendePixel',
      titleTemplate: '%s · AprendePixel',
      meta: [
        { name: 'description', content: 'Plataforma educativa gratuita con estilo retro para estudiantes de primaria y secundaria en Colombia.' },
        { name: 'theme-color', content: '#0b120e' },
      ],
      // Aplica las preferencias guardadas antes de pintar (evita un destello sin alto contraste o con texto pequeño).
      script: [
        {
          innerHTML: `try{var p=JSON.parse(localStorage.getItem('ap-preferencias')||'{}'),h=document.documentElement;if(p.textSize)h.style.setProperty('--text-scale',p.textSize/100);if(p.highContrast)h.dataset.contrast='high';if(p.reducedMotion)h.dataset.motion='reduce';var l=p.theme==='light'||(p.theme==='system'&&matchMedia('(prefers-color-scheme: light)').matches);h.dataset.theme=l?'light':'dark'}catch(e){}`,
          tagPosition: 'head',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Great+Vibes&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Press+Start+2P&display=swap',
        },
      ],
    },
  },

  // Variables de servidor: se leen de .env (NUXT_DATABASE_URL, NUXT_FIREBASE_*)
  runtimeConfig: {
    databaseUrl: '',
    /** Confiar en X-Forwarded-For solo si la app está detrás de un proxy propio (NUXT_TRUST_PROXY=true). */
    trustProxy: false,
    /** Solo para `npm run tunel`: confiar en la IP que entrega el túnel de Cloudflare (CF-Connecting-IP). */
    trustCloudflare: false,
    /**
     * Firebase Admin (servidor). Con el emulador basta el projectId; en producción se usa la
     * cuenta de servicio en JSON (NUXT_FIREBASE_SERVICE_ACCOUNT). Nunca se envía al navegador.
     */
    firebaseServiceAccount: '',
    /** Ruta a la cuenta de servicio en JSON (alternativa a pegarla en una línea), p. ej. secrets/firebase-admin.json. */
    firebaseServiceAccountFile: '',
    firebaseAuthEmulatorHost: '',
    /** Clave para cifrar datos que se vuelven a mostrar (p. ej. el código de acudientes). Mínimo 32 caracteres. */
    encryptionKey: '',
    public: {
      appName: 'AprendePixel',
      siteUrl: 'http://localhost:3000',
      demoMode: true,
      /** Configuración web de Firebase (es pública por diseño: identifica el proyecto, no da acceso). */
      firebase: {
        apiKey: 'demo-api-key',
        authDomain: 'demo-aprendepixel.firebaseapp.com',
        projectId: 'demo-aprendepixel',
        messagingSenderId: '',
        appId: '',
        /** Clave pública para notificaciones push web (Cloud Messaging → Certificados push web). */
        vapidKey: '',
        /** Modelo de Gemini para el chat educativo (Firebase AI Logic). */
        aiModel: 'gemini-3.8-flash',
        /** Modelo de respaldo si el principal está saturado o no responde a tiempo. */
        aiFallbackModel: 'gemini-flash-lite-latest',
        /** Clave de sitio de reCAPTCHA para Firebase App Check (protege el chat de abusos). */
        appCheckSiteKey: '',
        /** Tipo de reCAPTCHA de App Check: 'enterprise' (Fraud Defense, el que acepta Firebase) o 'v3' (clásico, obsoleto). */
        appCheckProvider: 'enterprise',
        /** URL del emulador de Authentication (vacío en producción). */
        authEmulatorUrl: '',
      },
    },
  },

  /** Tareas programadas del servidor (recordatorios del plan de estudio cada 5 minutos). */
  nitro: {
    experimental: { tasks: true },
    scheduledTasks: { '*/5 * * * *': ['study:reminders'], '0 * * * *': ['alerts:daily', 'guardian:weekly', 'leagues:weekly'] },
  },

  routeRules: {
    '/': { prerender: true },
    '/ayuda': { prerender: true },
    '/privacidad': { prerender: true },
  },
})
