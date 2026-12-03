<script setup lang="ts">
import { jefePara, reglasBatalla, simularBatalla, type Turno } from '#shared/utils/boss'

/**
 * Jefe final del módulo. Mientras respondes, el jefe espera y tus ataques se cargan; al entregar,
 * se repite la batalla pregunta por pregunta con tus resultados (acierto = golpe al jefe, error = pierdes un corazón).
 */
const props = defineProps<{
  clave: string
  final?: boolean
  total: number
  aprobarPct: number
  respondidas: number
  resultado: { aciertos: boolean[]; aprobado: boolean } | null
}>()

const jefe = computed(() => jefePara(props.clave, props.final))
const reglas = computed(() => reglasBatalla(props.total, props.aprobarPct))
const { prefs } = usePreferences()

const turno = ref<Turno | null>(null)
const golpe = ref<'jefe' | 'yo' | null>(null)
const terminada = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const vidaJefe = computed(() => turno.value?.vidaJefe ?? reglas.value.vidaJefe)
const corazones = computed(() => turno.value?.corazones ?? reglas.value.corazones)

watch(
  () => props.resultado,
  (r) => {
    clearTimeout(timer)
    turno.value = null
    golpe.value = null
    terminada.value = false
    if (!r) return
    const b = simularBatalla(r.aciertos, props.aprobarPct, r.aprobado)
    const sinMovimiento = prefs.value.reducedMotion || (import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    if (sinMovimiento || !b.turnos.length) {
      turno.value = b.turnos.at(-1) ?? null
      terminada.value = true
      return
    }
    let i = 0
    const paso = () => {
      const t = b.turnos[i]!
      turno.value = t
      golpe.value = t.acierto ? 'jefe' : 'yo'
      i++
      timer = setTimeout(() => {
        golpe.value = null
        if (i < b.turnos.length) timer = setTimeout(paso, 150)
        else terminada.value = true
      }, 450)
    }
    timer = setTimeout(paso, 400)
  },
  { immediate: true },
)
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section class="pixel-frame flex flex-col gap-4 p-5" :aria-label="`Jefe final: ${jefe.nombre}`">
    <div class="flex flex-wrap items-center gap-5">
      <div class="boss-sprite" :class="{ 'boss-hit': golpe === 'jefe', 'boss-down': terminada && resultado?.aprobado }">
        <PixelSprite :map="jefe.map" :palette="jefe.palette" :size="96" :label="jefe.nombre" />
      </div>
      <div class="flex min-w-48 flex-1 flex-col gap-2">
        <p class="pixel-title text-xs text-warning">{{ final ? 'Jefe supremo' : 'Jefe final del módulo' }}</p>
        <h2 class="text-xl font-bold">{{ jefe.nombre }}</h2>
        <p class="text-sm italic text-muted">«{{ jefe.frase }}»</p>
        <div>
          <p class="text-xs text-muted">Vida del jefe: {{ vidaJefe }} / {{ reglas.vidaJefe }}</p>
          <div class="mt-1 h-3 overflow-hidden rounded-sm border-2 border-border bg-bg" role="progressbar" :aria-valuenow="vidaJefe" aria-valuemin="0" :aria-valuemax="reglas.vidaJefe" aria-label="Vida del jefe">
            <div class="h-full bg-danger transition-all duration-300" :style="{ width: `${(vidaJefe / reglas.vidaJefe) * 100}%` }" />
          </div>
        </div>
        <p class="text-sm" :class="golpe === 'yo' && 'me-hit'">
          Tus corazones:
          <span :aria-label="`${corazones} de ${reglas.corazones}`">
            <span v-for="n in reglas.corazones" :key="n" aria-hidden="true">{{ n <= corazones ? '❤️' : '🖤' }}</span>
          </span>
        </p>
      </div>
    </div>

    <p v-if="!resultado" class="text-sm text-muted">
      Cada acierto le quita vida al jefe y cada error te quita un corazón. Necesitas <strong class="text-text">{{ reglas.vidaJefe }} aciertos</strong> para vencerlo.
      Tus ataques se cargan mientras respondes: <strong class="text-text">{{ respondidas }} de {{ total }}</strong>. ¡Al entregar empieza la batalla!
    </p>
    <p v-else-if="!terminada" class="text-sm font-bold" aria-live="polite">⚔️ ¡Batalla en curso! Pregunta {{ turno?.pregunta ?? 1 }}…</p>
    <p v-else class="text-sm font-bold" :class="resultado.aprobado ? 'text-accent' : 'text-warning'" aria-live="polite">
      {{ resultado.aprobado ? `🏆 ¡Venciste a ${jefe.nombre}!` : `${jefe.nombre} sigue en pie. Repasa las explicaciones y vuelve a retarlo.` }}
    </p>
  </section>
</template>

<style scoped>
.boss-sprite {
  transition: transform 0.2s, opacity 0.6s, filter 0.6s;
}
.boss-hit {
  animation: boss-shake 0.35s;
  filter: brightness(2);
}
.boss-down {
  opacity: 0.35;
  filter: grayscale(1);
  transform: rotate(90deg) translateX(10px);
}
.me-hit {
  animation: boss-shake 0.35s;
  color: var(--color-danger, #ef4444);
}
@keyframes boss-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  75% { transform: translateX(6px); }
}
@media (prefers-reduced-motion: reduce) {
  .boss-hit, .me-hit { animation: none; }
  .boss-down { transform: none; }
}
</style>
