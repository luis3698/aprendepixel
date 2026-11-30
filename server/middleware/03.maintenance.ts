/**
 * Modo mantenimiento: mientras esté activo, el sitio de estudiantes muestra un aviso y la API responde 503.
 * Siguen funcionando: la administración (/admin y su API), el ingreso, los archivos estáticos y
 * cualquier petición de una cuenta con rol de administrador o editor (para poder revisar el sitio).
 */
const ALWAYS_OPEN = [/^\/_nuxt\//, /^\/__nuxt/, /^\/_nitro\//, /^\/api\/admin\//, /^\/api\/auth\//, /^\/api\/site\/status$/, /^\/admin(\/|$)/, /^\/icons\//, /\.(js|css|png|jpg|svg|ico|webmanifest|woff2?)$/]

export default defineEventHandler(async (event) => {
  // Al generar las páginas estáticas (compilación) no se consulta la base de datos.
  if (import.meta.prerender) return
  const path = event.path.split('?')[0] ?? '/'
  if (ALWAYS_OPEN.some((re) => re.test(path))) return
  const m = await getMaintenance()
  if (!m.enabled) return
  const user = await getSessionUser(event).catch(() => null)
  if (user) {
    const roles = await getUserRoles(user.id)
    if (roles.includes('admin') || roles.includes('editor')) return
  }
  setResponseStatus(event, 503)
  setHeader(event, 'Retry-After', 600)
  if (path.startsWith('/api/')) {
    return { statusCode: 503, message: m.message || 'AprendePixel está en mantenimiento. Vuelve en un rato.' }
  }
  setHeader(event, 'Content-Type', 'text/html; charset=utf-8')
  return maintenancePage(m)
})

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/** Página fija, sin scripts, que se muestra a los estudiantes durante el mantenimiento. */
function maintenancePage(m: Maintenance) {
  return `<!doctype html>
<html lang="es-CO"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>En mantenimiento · AprendePixel</title><meta name="robots" content="noindex">
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b120e;color:#e8f3ec;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;padding:24px}
main{max-width:520px;border:2px solid #2a4033;box-shadow:6px 6px 0 #050906;background:#111b15;padding:32px;text-align:center}
h1{font-family:"Courier New",monospace;color:#4ade80;letter-spacing:2px;font-size:22px;margin:0 0 16px}
p{line-height:1.6;color:#c8d6cc}.until{color:#fcd34d;font-weight:700}
.px{font-size:48px;line-height:1}
</style></head>
<body><main>
<div class="px" aria-hidden="true">🛠️</div>
<h1>EN MANTENIMIENTO</h1>
<p>${esc(m.message || 'Estamos mejorando AprendePixel. Vuelve en un rato: tu progreso está guardado.')}</p>
${m.until ? `<p class="until">Volvemos: ${esc(m.until)}</p>` : ''}
<p><a href="/" style="color:#4ade80">Intentar de nuevo</a></p>
</main></body></html>`
}
