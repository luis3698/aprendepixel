/**
 * Comparte el sitio con otras personas por internet desde este computador (túnel gratuito de Cloudflare).
 * Uso: npm run build   (la primera vez y después de cada cambio)
 *      npm run tunel
 *
 * 1. Abre un túnel de Cloudflare hacia el puerto 3001 y obtiene un enlace público https://….trycloudflare.com
 * 2. Autoriza ese dominio en Firebase Authentication (y quita los de túneles anteriores) para poder iniciar sesión.
 * 3. Inicia la compilación de producción con ese enlace (para los correos) y con la IP real de cada visitante.
 * Con Ctrl + C se cierra todo y el dominio se quita de Firebase.
 */
import { spawn } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'

const PORT = '3001'
const require = createRequire(import.meta.url)

try {
  process.loadEnvFile('.env')
} catch {
  /* sin .env: se usan las variables del sistema */
}

if (!existsSync('.output/server/index.mjs')) {
  console.error('\n✘ Falta la compilación de producción. Ejecuta primero:  npm run build\n')
  process.exit(1)
}

/** Busca cloudflared en el PATH o en la carpeta donde lo instala winget. */
function cloudflaredPath() {
  for (const p of ['C:\\Program Files (x86)\\cloudflared\\cloudflared.exe', 'C:\\Program Files\\cloudflared\\cloudflared.exe']) {
    if (existsSync(p)) return p
  }
  return 'cloudflared'
}

/** Agrega o quita el dominio en la lista de dominios autorizados de Firebase Authentication. */
async function setAuthorizedDomain(domain, add) {
  const file = process.env.NUXT_FIREBASE_SERVICE_ACCOUNT_FILE
  if (!file || !existsSync(resolve(file))) {
    console.warn('⚠ No se encontró la cuenta de servicio de Firebase: agrega el dominio a mano en Authentication → Configuración → Dominios autorizados.')
    return
  }
  const { cert } = require('firebase-admin/app')
  const sa = JSON.parse(readFileSync(resolve(file), 'utf8'))
  const { access_token } = await cert(sa).getAccessToken()
  const url = `https://identitytoolkit.googleapis.com/admin/v2/projects/${sa.project_id}/config`
  const headers = { Authorization: `Bearer ${access_token}`, 'Content-Type': 'application/json' }
  const cfg = await (await fetch(url, { headers })).json()
  // Solo se tocan los dominios de túneles (*.trycloudflare.com); los demás quedan igual.
  const others = (cfg.authorizedDomains ?? []).filter((d) => !d.endsWith('.trycloudflare.com'))
  const next = add ? [...others, domain] : others
  const r = await fetch(`${url}?updateMask=authorizedDomains`, { method: 'PATCH', headers, body: JSON.stringify({ authorizedDomains: next }) })
  if (!r.ok) console.warn(`⚠ Firebase no aceptó el cambio de dominios (${r.status}). Agrégalo a mano si es necesario.`)
}

console.log('\n⏳ Abriendo el túnel de Cloudflare…')
const tunnel = spawn(cloudflaredPath(), ['tunnel', '--no-autoupdate', '--url', `http://127.0.0.1:${PORT}`], { stdio: ['ignore', 'pipe', 'pipe'] })
tunnel.on('error', () => {
  console.error('\n✘ No se encontró cloudflared. Instálalo con:  winget install --id Cloudflare.cloudflared\n')
  process.exit(1)
})

const publicUrl = await new Promise((ok, fail) => {
  const timer = setTimeout(() => fail(new Error('Cloudflare no entregó un enlace en 2 minutos. A veces su servicio gratuito tarda: espera un momento y vuelve a ejecutar «npm run tunel».')), 120_000)
  const onData = (chunk) => {
    const m = String(chunk).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/)
    if (m) {
      clearTimeout(timer)
      ok(m[0])
    }
  }
  tunnel.stdout.on('data', onData)
  tunnel.stderr.on('data', onData)
}).catch((e) => {
  console.error(`\n✘ ${e.message}\n`)
  tunnel.kill()
  process.exit(1)
})
const domain = new URL(publicUrl).hostname

console.log('⏳ Autorizando el dominio en Firebase…')
await setAuthorizedDomain(domain, true).catch((e) => console.warn('⚠ No se pudo autorizar el dominio en Firebase:', e.message))

console.log('⏳ Iniciando AprendePixel en modo producción…')
const server = spawn(process.execPath, ['scripts/serve-prod.mjs'], {
  stdio: 'inherit',
  // Solo escucha en este equipo: desde la red local nadie puede saltarse el túnel (ni inventar la IP del visitante).
  env: { ...process.env, PORT, HOST: '127.0.0.1', NITRO_HOST: '127.0.0.1', NUXT_PUBLIC_SITE_URL: publicUrl, NUXT_TRUST_PROXY: 'false', NUXT_TRUST_CLOUDFLARE: 'true' },
})

const line = '═'.repeat(publicUrl.length + 4)
console.log(`\n╔${line}╗\n║  ${publicUrl}  ║\n╚${line}╝`)
console.log('Comparte ese enlace. Este computador y Docker deben seguir encendidos.')
console.log('Para el chat educativo, la clave de Fraud Defense debe incluir el dominio «trycloudflare.com».')
console.log('Para cerrar todo: Ctrl + C\n')

let closing = false
async function shutdown() {
  if (closing) return
  closing = true
  console.log('\n⏳ Cerrando el túnel y quitando el dominio de Firebase…')
  server.kill()
  tunnel.kill()
  await setAuthorizedDomain(domain, false).catch(() => {})
  console.log('✔ Listo. El enlace ya no funciona.')
  process.exit(0)
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
server.on('exit', () => shutdown())
tunnel.on('exit', () => shutdown())
