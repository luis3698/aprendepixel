import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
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
          innerHTML: `try{var p=JSON.parse(localStorage.getItem('ap-preferencias')||'{}'),h=document.documentElement;if(p.textSize)h.style.setProperty('--text-scale',p.textSize/100);if(p.highContrast)h.dataset.contrast='high';if(p.reducedMotion)h.dataset.motion='reduce'}catch(e){}`,
          tagPosition: 'head',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Press+Start+2P&display=swap',
        },
      ],
    },
  },

  // Variables de servidor: se leen de .env (NUXT_DATABASE_URL, NUXT_SMTP_*)
  runtimeConfig: {
    databaseUrl: '',
    smtpHost: 'smtp.gmail.com',
    smtpPort: 465,
    smtpUser: '',
    smtpPass: '',
    public: {
      appName: 'AprendePixel',
      siteUrl: 'http://localhost:3000',
      demoMode: true,
    },
  },

  routeRules: {
    '/': { prerender: true },
    '/ayuda': { prerender: true },
    '/privacidad': { prerender: true },
  },
})
