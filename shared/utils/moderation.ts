/**
 * Moderación automática de textos escritos por estudiantes (foro).
 * - Bloquea groserías e insultos comunes en español de Colombia (también con letras cambiadas: «p3rr4», «h.p»).
 * - Bloquea datos personales: teléfonos, correos, direcciones web y redes sociales (protección de menores).
 * No reemplaza la moderación humana: los mensajes también se pueden reportar y ocultar.
 */
const BAD_WORDS = [
  'hijueputa', 'hijuepucha', 'hpta', 'hp', 'gonorrea', 'malparido', 'malparida', 'marica', 'maricon', 'gay de mierda', 'puta', 'puto',
  'perra', 'zorra', 'mierda', 'carechimba', 'chimba de', 'pirobo', 'piroba', 'sapo hijo', 'culo', 'verga', 'mamon', 'mamona',
  'idiota', 'estupido', 'estupida', 'imbecil', 'tarado', 'tarada', 'retrasado', 'retrasada', 'boba hp', 'bobo hp', 'cabron', 'pendejo',
  'pendeja', 'joder', 'follar', 'porno', 'matate', 'te voy a matar', 'suicidate', 'gordo asqueroso', 'negro asqueroso',
]

/** Normaliza para comparar: minúsculas, sin tildes y con los reemplazos típicos de letras por números o signos. */
export function normalizeForModeration(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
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

export function moderateText(text: string): ModerationResult {
  const raw = text.toLowerCase()
  if (
    /[\w.+-]+@[\w-]+\.[\w.]+/.test(raw) ||
    /(https?:\/\/|www\.)/.test(raw) ||
    /\b[\w-]+\.(com|co|net|org|me|ly|gg|io|tv)\b/.test(raw) ||
    /(\+?\d[\s.-]?){7,}/.test(raw) ||
    /\b(whatsapp|wasap|wpp|instagram|insta|tiktok|facebook|telegram|snapchat|discord)\b/.test(normalizeForModeration(text))
  ) {
    return { ok: false, reason: 'personal', message: 'Por tu seguridad no se permiten teléfonos, correos, enlaces ni redes sociales en el foro.' }
  }
  if (BAD_RE.test(` ${normalizeForModeration(text)} `)) {
    return { ok: false, reason: 'language', message: 'Tu mensaje tiene palabras que no están permitidas. Escríbelo de forma respetuosa.' }
  }
  return { ok: true }
}
