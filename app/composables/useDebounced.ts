import type { Ref } from 'vue'

/** Copia de un ref que se actualiza solo cuando deja de cambiar por `ms` milisegundos (búsquedas al escribir). */
export function refDebounced<T>(source: Ref<T>, ms = 300): Ref<T> {
  const out = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined
  watch(source, (v) => {
    clearTimeout(timer)
    timer = setTimeout(() => (out.value = v), ms)
  })
  return out
}
