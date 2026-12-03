/**
 * Lo que el estudiante está estudiando en la página actual, para que el chat educativo responda sobre eso.
 * Las páginas de lección lo llenan; al salir se borra.
 */
export type ChatContext = { kind: 'lesson' | 'course'; title: string; course?: string; text?: string }

export const useChatContext = () => useState<ChatContext | null>('chat-context', () => null)

/** Registra el contexto mientras la página esté abierta. */
export function provideChatContext(source: () => ChatContext | null) {
  const ctx = useChatContext()
  watch(source, (v) => (ctx.value = v), { immediate: true })
  onBeforeUnmount(() => (ctx.value = null))
}

/** Pedido para el tutor desde otra parte de la página (p. ej. «Explícamelo distinto»): el chat se abre y lo envía. */
export const useTutorRequest = () => useState<string | null>('tutor-request', () => null)

/** Si el tutor está disponible en esta página (activo en el sitio y no oculto durante pruebas con nota). */
export const useTutorAvailable = () => useState<boolean>('tutor-available', () => false)
