<script setup lang="ts">
import type { Content, GenerativeModel } from 'firebase/ai'

/**
 * Chat educativo flotante («Tutor Pixel»): responde solo sobre AprendePixel y lo que el estudiante está estudiando.
 * Usa Firebase AI Logic (Gemini) desde el navegador. Se oculta durante simulacros, retos y diagnóstico.
 */
type Msg = { role: 'user' | 'model'; text: string; error?: boolean }

const route = useRoute()
const { user } = useAuth()
const context = useChatContext()
const open = ref(false)
const input = ref('')
const messages = ref<Msg[]>([])
const sending = ref(false)
const list = ref<HTMLElement>()
const field = ref<HTMLTextAreaElement>()
const demo = computed(() => import.meta.client && firebaseIsDemo())
// La administración puede apagar el chat para todo el sitio (Ajustes del sitio). Se revisa al cargar y al cambiar de página.
const { data: siteStatus, refresh: refreshStatus } = useFetch<{ chat: { enabled: boolean; message: string } }>('/api/site/status', { server: false, lazy: true })
watch(() => route.path, () => refreshStatus())
const chatOff = computed(() => siteStatus.value?.chat.enabled === false)
const hidden = computed(() => chatHiddenOn(route.path) || chatOff.value || !siteStatus.value)

/** Historial de la conversación (se envía al modelo en cada pregunta). */
let history: Content[] = []
let lastContextKey = ''
const models = new Map<string, GenerativeModel>()
/** Si el modelo no empieza a responder en este tiempo, se intenta con el de respaldo. */
const FIRST_CHUNK_MS = 20_000
const RATE_KEY = 'ap-chat-envios'

const SUGGESTIONS = computed(() =>
  context.value?.kind === 'lesson'
    ? ['Explícame esta lección con un ejemplo', 'Hazme una pregunta para practicar', '¿Qué debo recordar de este tema?']
    : ['¿Cómo funcionan las rachas?', '¿Qué curso me recomiendas empezar?', '¿Cómo me uno al grupo de mi docente?'],
)

watch(open, async (v) => {
  if (!v) return
  await nextTick()
  field.value?.focus()
})
// Si aparece una prueba con nota, el chat se cierra.
watch(hidden, (h) => h && (open.value = false))

// «Explícamelo distinto» y otros pedidos desde la página: se abre el chat y se envía el mensaje.
const request = useTutorRequest()
const available = useTutorAvailable()
watch(hidden, (h) => (available.value = !h), { immediate: true })
watch(request, async (text) => {
  if (!text) return
  request.value = null
  if (hidden.value) return
  open.value = true
  await nextTick()
  if (user.value && !demo.value) send(text)
})

/** Modelo principal y de respaldo (se usa si el principal está saturado o no responde a tiempo). */
function modelNames() {
  const cfg = firebasePublicConfig()
  return [...new Set([cfg.aiModel || 'gemini-3.8-flash', cfg.aiFallbackModel || 'gemini-flash-lite-latest'])]
}

async function getModel(name: string) {
  const cached = models.get(name)
  if (cached) return cached
  await ensureAppCheck()
  const { getAI, getGenerativeModel, GoogleAIBackend } = await import('firebase/ai')
  const ai = getAI(useFirebaseApp(), { backend: new GoogleAIBackend(), useLimitedUseAppCheckTokens: !!firebasePublicConfig().appCheckSiteKey })
  const model = getGenerativeModel(ai, {
    model: name,
    systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
    generationConfig: { maxOutputTokens: 700, temperature: 0.4 },
  })
  models.set(name, model)
  return model
}

/** Pide la respuesta en streaming; falla si no llega el primer fragmento a tiempo. */
async function ask(name: string, prompt: string, onText: (t: string) => void) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FIRST_CHUNK_MS)
  try {
    const chat = (await getModel(name)).startChat({ history: [...history] })
    const result = await chat.sendMessageStream(prompt, { signal: controller.signal })
    let first = true
    for await (const chunk of result.stream) {
      if (first) {
        clearTimeout(timer)
        first = false
      }
      onText(chunk.text())
    }
    return chat
  } finally {
    clearTimeout(timer)
  }
}

function rateAllowed() {
  let sent: number[] = []
  try {
    sent = JSON.parse(localStorage.getItem(RATE_KEY) || '[]')
  } catch {
    sent = []
  }
  const now = Date.now()
  const r = chatRateCheck(Array.isArray(sent) ? sent.filter((n) => typeof n === 'number') : [], now)
  if (r.allowed) {
    try {
      localStorage.setItem(RATE_KEY, JSON.stringify([...r.recent, now]))
    } catch {
      /* sin almacenamiento: se permite igual */
    }
  }
  return r
}

async function scrollDown() {
  await nextTick()
  list.value?.scrollTo({ top: list.value.scrollHeight })
}

async function send(text = input.value) {
  const question = text.trim().slice(0, CHAT_MAX_CHARS)
  if (!question || sending.value) return
  // Por si la administración lo apagó mientras la página estaba abierta.
  await refreshStatus()
  if (chatOff.value) {
    open.value = false
    return
  }
  const rate = rateAllowed()
  if (!rate.allowed) {
    messages.value.push({ role: 'model', text: `Hiciste muchas preguntas seguidas. Descansa un momento y vuelve en ${Math.ceil(rate.retryInMs / 60000)} minuto(s).`, error: true })
    return scrollDown()
  }
  input.value = ''
  messages.value.push({ role: 'user', text: question })
  const answer = reactive<Msg>({ role: 'model', text: '' })
  messages.value.push(answer)
  sending.value = true
  await scrollDown()
  try {
    const key = `${route.path}|${context.value?.title ?? ''}`
    const prompt = buildTutorMessage(question, { path: route.path, pageTitle: document.title.replace(/ · AprendePixel$/, ''), grade: user.value?.profile?.gradeNumber ?? null, context: context.value }, key !== lastContextKey)
    lastContextKey = key
    let lastError: unknown = null
    let chat: Awaited<ReturnType<typeof ask>> | null = null
    for (const name of modelNames()) {
      try {
        answer.text = ''
        chat = await ask(name, prompt, (t) => {
          answer.text += t
          scrollDown()
        })
        lastError = null
        break
      } catch (e) {
        lastError = e
        // Si ya se mostró parte de la respuesta, no se repite con otro modelo.
        if (answer.text) break
      }
    }
    if (lastError) throw lastError
    // Solo se conservan los últimos 12 mensajes para no gastar de más.
    if (chat) history = (await chat.getHistory()).slice(-12)
    if (!answer.text.trim()) answer.text = 'No tengo una respuesta para eso. ¿Puedes preguntarlo de otra forma?'
  } catch (e) {
    console.error('[chat]', e)
    answer.error = true
    answer.text = navigator.onLine ? 'El tutor no está disponible en este momento. Inténtalo de nuevo en unos minutos.' : 'No hay conexión a internet. El tutor necesita internet para responder.'
    lastContextKey = ''
  } finally {
    sending.value = false
    await scrollDown()
  }
}

/** Quita las marcas de Markdown (negritas, títulos) para mostrar texto limpio; nunca se interpreta como HTML. */
const plain = (t: string) => t.replace(/\*\*(.+?)\*\*/g, '$1').replace(/__(.+?)__/g, '$1').replace(/^#{1,6}\s+/gm, '').replace(/^\s*\*\s+/gm, '- ')

function onKey(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    send()
  }
}

function reset() {
  messages.value = []
  history = []
  lastContextKey = ''
}
</script>

<template>
  <div v-if="!hidden" class="tutor" :class="open && 'is-open'">
    <section v-if="open" id="tutor-panel" class="tutor-panel pixel-frame" role="dialog" aria-labelledby="tutor-title" @keydown.esc="open = false">
      <header class="tutor-head">
        <div>
          <h2 id="tutor-title" class="font-pixel text-xs text-accent">TUTOR PIXEL</h2>
          <p class="text-xs text-muted">{{ context ? `Te ayudo con «${context.title}»` : 'Te ayudo con la plataforma y tus cursos' }}</p>
        </div>
        <div class="flex gap-1">
          <button v-if="messages.length" type="button" class="tutor-icon" aria-label="Borrar la conversación" title="Nueva conversación" @click="reset">↺</button>
          <button type="button" class="tutor-icon" aria-label="Cerrar el chat" @click="open = false">✕</button>
        </div>
      </header>

      <div ref="list" class="tutor-list" aria-live="polite">
        <template v-if="demo">
          <p class="tutor-msg model">El chat educativo funciona cuando el sitio usa el proyecto real de Firebase con Firebase AI Logic activado.</p>
        </template>
        <template v-else-if="!user">
          <p class="tutor-msg model">¡Hola! Soy Tutor Pixel. <NuxtLink to="/acceso" class="underline">Inicia sesión</NuxtLink> para hacerme preguntas sobre tus cursos.</p>
        </template>
        <template v-else>
          <p v-if="!messages.length" class="tutor-msg model">¡Hola, {{ user.profile?.alias ?? 'estudiante' }}! Pregúntame sobre lo que estás estudiando o sobre cómo usar AprendePixel.</p>
          <p v-for="(m, i) in messages" :key="i" class="tutor-msg" :class="[m.role, m.error && 'error']">
            <span class="sr-only">{{ m.role === 'user' ? 'Tú:' : 'Tutor:' }}</span>{{ m.role === 'model' ? plain(m.text) : m.text }}<span v-if="sending && i === messages.length - 1 && !m.text" class="tutor-dots" aria-label="Escribiendo">▮▮▮</span>
          </p>
          <div v-if="!messages.length" class="flex flex-wrap gap-2">
            <button v-for="s in SUGGESTIONS" :key="s" type="button" class="tutor-chip" @click="send(s)">{{ s }}</button>
          </div>
        </template>
      </div>

      <form v-if="user && !demo" class="tutor-form" @submit.prevent="send()">
        <label for="tutor-input" class="sr-only">Tu pregunta</label>
        <textarea id="tutor-input" ref="field" v-model="input" rows="2" :maxlength="CHAT_MAX_CHARS" placeholder="Escribe tu pregunta…" @keydown="onKey" />
        <button class="btn btn-primary" :disabled="sending || !input.trim()">{{ sending ? '…' : 'Enviar' }}</button>
      </form>
      <p class="tutor-note">Respuestas generadas con IA: pueden tener errores. No compartas datos personales.</p>
    </section>

    <button type="button" class="tutor-fab" :aria-expanded="open" aria-controls="tutor-panel" :aria-label="open ? 'Cerrar el tutor' : 'Abrir el tutor: pregúntame tus dudas'" @click="open = !open">
      <svg viewBox="0 0 10 10" width="30" height="30" shape-rendering="crispEdges" aria-hidden="true">
        <path d="M1 1h8v1H1zM0 2h1v5H0zM9 2h1v5H9zM1 7h3v1H1zM6 7h3v1H6zM3 8h2v1H3zM3 4h1v1H3zM6 4h1v1H6z" fill="currentColor" />
      </svg>
      <span class="tutor-fab-label">¿Dudas?</span>
    </button>
  </div>
</template>

<style scoped>
.tutor {
  position: fixed;
  right: 16px;
  bottom: 84px;
  z-index: 40;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}
@media (min-width: 768px) {
  .tutor { bottom: 24px; right: 24px; }
}
.tutor-fab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: 2px solid var(--color-accent);
  background: var(--color-surface);
  color: var(--color-accent);
  box-shadow: 4px 4px 0 var(--color-border);
  font-family: var(--font-pixel);
  font-size: 10px;
}
.tutor-fab:hover,
.tutor-fab:focus-visible { transform: translate(-1px, -1px); }
.tutor-panel {
  display: flex;
  flex-direction: column;
  width: min(380px, calc(100vw - 32px));
  height: min(520px, calc(100dvh - 180px));
  background: var(--color-bg);
}
.tutor-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  padding: 12px;
  border-bottom: 2px solid var(--color-border);
}
.tutor-icon {
  width: 32px;
  height: 32px;
  border: 2px solid var(--color-border);
  color: var(--color-muted);
}
.tutor-icon:hover { color: var(--color-text); }
.tutor-list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
}
.tutor-msg {
  max-width: 90%;
  padding: 8px 10px;
  border: 2px solid var(--color-border);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-size: 0.9rem;
  line-height: 1.45;
}
.tutor-msg.model { align-self: flex-start; background: var(--color-surface); }
.tutor-msg.user { align-self: flex-end; border-color: var(--color-accent); }
.tutor-msg.error { border-color: var(--color-danger); }
.tutor-chip {
  padding: 6px 10px;
  border: 2px dashed var(--color-border);
  font-size: 0.8rem;
  text-align: left;
}
.tutor-chip:hover { border-color: var(--color-accent); color: var(--color-accent); }
.tutor-form {
  display: flex;
  gap: 8px;
  padding: 10px 12px 4px;
  border-top: 2px solid var(--color-border);
}
.tutor-form textarea {
  flex: 1;
  resize: none;
  padding: 6px 8px;
  border: 2px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 0.9rem;
}
.tutor-note {
  padding: 4px 12px 10px;
  font-size: 0.7rem;
  color: var(--color-muted);
}
.tutor-dots { animation: tutor-blink 1s steps(2) infinite; letter-spacing: 2px; }
@keyframes tutor-blink { 50% { opacity: 0.2; } }
@media (prefers-reduced-motion: reduce) {
  .tutor-dots { animation: none; }
  .tutor-fab:hover { transform: none; }
}
</style>
