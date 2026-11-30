/**
 * Moderación automática de textos escritos por estudiantes (foro).
 * - Bloquea groserías e insultos comunes en español de Colombia (también con letras cambiadas: «p3rr4», «h.p»).
 * - Bloquea datos personales: teléfonos, correos, direcciones web y redes sociales (protección de menores),
 *   también escritos con trucos: dígitos de otros alfabetos, «arroba», «punto com» o números en palabras.
 * No reemplaza la moderación humana: los mensajes también se pueden reportar y ocultar.
 */
const BAD_WORDS = [
  'hijueputa', 'hijuepucha', 'hpta', 'hp', 'gonorrea', 'malparido', 'malparida', 'marica', 'maricon', 'gay de mierda', 'puta', 'puto',
  'perra', 'zorra', 'mierda', 'carechimba', 'chimba de', 'pirobo', 'piroba', 'sapo hijo', 'culo', 'verga', 'mamon', 'mamona',
  'idiota', 'estupido', 'estupida', 'imbecil', 'tarado', 'tarada', 'retrasado', 'retrasada', 'boba hp', 'bobo hp', 'cabron', 'pendejo',
  'pendeja', 'joder', 'follar', 'porno', 'matate', 'te voy a matar', 'suicidate', 'gordo asqueroso', 'negro asqueroso',
]

/** Quita tildes y diacríticos. */
const stripAccents = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')

/** Normaliza para comparar: minúsculas, sin tildes y con los reemplazos típicos de letras por números o signos. */
export function normalizeForModeration(text: string): string {
  return stripAccents(text.slice(0, 6000).normalize('NFKC'))
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/[4@]/g, 'a')
    .replace(/3/g, 'e')
    .replace(/[1!|]/g, 'i')
    .replace(/0/g, 'o')
    .replace(/[5$]/g, 's')
    .replace(/7/g, 't')
    .replace(/(\w)[.\-_*](?=\w\b)/g, '$1') // «h.p», «h-p»
    .replace(/(.)\1{2,}/g, '$1') // «putaaaa» → «puta»
    .replace(/[^a-zñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const BAD_RE = new RegExp(`(^|\\s)(${BAD_WORDS.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?=\\s|$)`)

export type ModerationResult = { ok: true } | { ok: false; reason: 'language' | 'personal'; message: string }

/** Números escritos con palabras (también con las letras ya normalizadas: «tres» → «tres», «cero» → «cero»). */
const NUMBER_WORD = '(cero|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)'
const SPELLED_PHONE = new RegExp(`(^|\\s)(${NUMBER_WORD}\\s+){6,}${NUMBER_WORD}(\\s|$)`)

/**
 * Prepara el texto para buscar datos personales: NFKC convierte los caracteres «de ancho completo»,
 * cualquier dígito de otro alfabeto se cambia por un dígito normal, y «arroba» / «punto com» escritos
 * con palabras se convierten en «@» y «.com».
 */
export function normalizeForPII(text: string): string {
  // Primero se limita el largo y se juntan los espacios: así ninguna expresión regular puede volverse lenta.
  return stripAccents(text.slice(0, MAX_LEN).normalize('NFKC').replace(/\p{Nd}/gu, (d) => (/[0-9]/.test(d) ? d : '0')))
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/ ?\( ?arroba ?\) ?| ?arroba ?/g, '@')
    .replace(/ ?\(at\) ?/g, '@')
    .replace(/ (punto|dot) (?=[a-z]{2,4}\b)/g, '.')
}

/** Largo máximo que se analiza (los mensajes del foro tienen como máximo 3000 caracteres). */
const MAX_LEN = 6000

export function moderateText(text: string): ModerationResult {
  const raw = normalizeForPII(text)
  const words = normalizeForModeration(text)
  const personal =
    /[\w.+-]+\s*@\s*[\w-]+\s*\.\s*[a-z]{2,}/.test(raw) ||
    /\b(gmail|hotmail|outlook|yahoo|icloud)\b/.test(raw) ||
    /(https?:\/\/|www\.)/.test(raw) ||
    /\b[\w-]+\.(com|co|net|org|me|ly|gg|io|tv)\b/.test(raw) ||
    // 7 o más dígitos seguidos, aunque estén separados por espacios, puntos, guiones o paréntesis.
    /(\+?\d[\s.\-_()]{0,2}){7,}/.test(raw) ||
    // Teléfonos escritos con palabras: «tres cero cero uno dos tres cuatro».
    SPELLED_PHONE.test(` ${words} `) ||
    /\b(whatsapp|wasap|wpp|whats|instagram|insta|tiktok|facebook|telegram|snapchat|discord|celular)\b/.test(words)
  if (personal) {
    return { ok: false, reason: 'personal', message: 'Por tu seguridad no se permiten teléfonos, correos, enlaces ni redes sociales en el foro.' }
  }
  if (BAD_RE.test(` ${words} `)) {
    return { ok: false, reason: 'language', message: 'Tu mensaje tiene palabras que no están permitidas. Escríbelo de forma respetuosa.' }
  }
  return { ok: true }
}
