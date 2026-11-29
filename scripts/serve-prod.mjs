/**
 * Sirve localmente la compilación de producción (.output) para probar la app instalable y el modo sin conexión.
 * Uso: npm run build && npm run serve:prod   → http://localhost:3001
 */
process.env.PORT ||= '3001'
try {
  process.loadEnvFile('.env')
} catch {
  console.warn('No se encontró .env: usa variables de entorno del sistema.')
}
await import('../.output/server/index.mjs')
