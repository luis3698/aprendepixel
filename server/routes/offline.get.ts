/**
 * GET /offline — página que muestra el service worker cuando no hay conexión y la página pedida no está guardada.
 * Es fija (sin datos de la persona), así que se puede precargar con seguridad.
 * Se sirve desde una ruta y no como /offline.html porque el módulo PWA convierte las direcciones .html en rutas limpias.
 */
const OFFLINE_HTML = `<!doctype html>
<html lang="es-CO">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#0b120e">
    <title>Sin conexión · AprendePixel</title>
    <style>
      :root { color-scheme: dark; }
      body { margin: 0; min-height: 100dvh; display: grid; place-items: center; background: #0b120e; color: #e8f3ec;
        font-family: system-ui, sans-serif; line-height: 1.6; padding: 16px; }
      main { max-width: 28rem; text-align: center; border: 2px solid #2a4033; box-shadow: 4px 4px 0 0 #050906;
        border-radius: 4px; padding: 2rem 1.5rem; background: #111b15; }
      img { image-rendering: pixelated; }
      h1 { font-size: 1.4rem; margin: 1rem 0 0.5rem; }
      p { color: #a3b8aa; margin: 0.5rem 0; }
      a, button { display: inline-block; margin-top: 1rem; min-height: 44px; padding: 0.6rem 1.2rem; font: inherit; font-weight: 700;
        color: #052e16; background: #4ade80; border: 0; border-radius: 4px; cursor: pointer; text-decoration: none; }
      a.secondary { background: transparent; color: #e8f3ec; border: 2px solid #2a4033; }
      :focus-visible { outline: 3px solid #d9f99d; outline-offset: 3px; }
    </style>
  </head>
  <body>
    <main>
      <img src="/icons/icon-192.png" alt="" width="72" height="72">
      <h1>Estás sin conexión</h1>
      <p>Esta página no está guardada en tu dispositivo.</p>
      <p>Los cursos que descargaste siguen disponibles. Tus respuestas se guardan y se enviarán cuando vuelvas a tener internet.</p>
      <button type="button" onclick="location.reload()">Reintentar</button>
      <a class="secondary" href="/cursos">Ver cursos</a>
    </main>
  </body>
</html>`

export default defineEventHandler((event) => {
  setResponseHeader(event, 'content-type', 'text/html; charset=utf-8')
  return OFFLINE_HTML
})
