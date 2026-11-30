/**
 * Inicia el sitio en desarrollo apuntando al EMULADOR local de Firebase (sin tocar el .env del proyecto real).
 * Uso: npm run firebase:emulador (en otra terminal) y luego npm run dev:emulador
 */
import { spawn } from 'node:child_process'

const env = {
  ...process.env,
  NUXT_PUBLIC_FIREBASE_API_KEY: 'demo-api-key',
  NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN: 'demo-aprendepixel.firebaseapp.com',
  NUXT_PUBLIC_FIREBASE_PROJECT_ID: 'demo-aprendepixel',
  NUXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL: 'http://127.0.0.1:9099',
  NUXT_FIREBASE_AUTH_EMULATOR_HOST: '127.0.0.1:9099',
}
const child = spawn('npx', ['nuxt', 'dev'], { env, stdio: 'inherit', shell: true })
child.on('exit', (code) => process.exit(code ?? 0))
