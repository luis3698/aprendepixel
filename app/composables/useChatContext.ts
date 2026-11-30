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
