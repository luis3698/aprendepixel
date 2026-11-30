/**
 * Cabeceras de seguridad para todas las respuestas.
 * - CSP: solo se cargan recursos del propio sitio, Google Fonts y los servicios de Firebase.
 * - Sin iframes de otros sitios (clickjacking), sin adivinar tipos MIME, referrer mínimo.
 * En desarrollo la CSP se omite porque Vite necesita eval y WebSockets para recargar.
 */
const FIREBASE = [
  'https://identitytoolkit.googleapis.com',
  'https://securetoken.googleapis.com',
  'https://firebaseinstallations.googleapis.com',
  'https://fcmregistrations.googleapis.com',
  'https://firebasevertexai.googleapis.com',
  'https://firebaselogging.googleapis.com',
  'https://firebaseappcheck.googleapis.com',
  'https://content-firebaseappcheck.googleapis.com',
  'https://www.google.com/recaptcha/',
]

const CSP = [
  "default-src 'self'",
  // Nuxt inserta el estado inicial en un <script> en línea.
  // reCAPTCHA Enterprise (Firebase App Check del chat).
  "script-src 'self' 'unsafe-inline' https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  `connect-src 'self' ${FIREBASE.join(' ')}`,
  "frame-src 'self' https://*.firebaseapp.com https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

export default defineEventHandler((event) => {
  setResponseHeaders(event, {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    ...(import.meta.dev ? {} : { 'Content-Security-Policy': CSP, 'Strict-Transport-Security': 'max-age=31536000; includeSubDomains' }),
  })
})
