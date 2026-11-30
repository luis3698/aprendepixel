<script setup lang="ts">
/** Pie de página con enlaces, contacto y redes. Los datos de contacto son de ejemplo para la demostración. */
const year = new Date().getFullYear()

const explore = [
  { to: '/cursos', label: 'Cursos' },
  { to: '/simulacros', label: 'Simulacros' },
  { to: '/practica', label: 'Práctica adaptativa' },
  { to: '/puntajes', label: 'Puntajes' },
]
const help = [
  { to: '/ayuda', label: 'Centro de ayuda' },
  { to: '/privacidad', label: 'Privacidad y datos' },
  { to: '/acceso', label: 'Crear cuenta o entrar' },
]
const contacts = [
  { label: 'Línea gratuita nacional', value: '01 8000 123 456', href: 'tel:018000123456' },
  { label: 'WhatsApp', value: '+57 300 123 4567', href: 'https://wa.me/573001234567' },
  { label: 'Bogotá', value: '(601) 555 0123', href: 'tel:+576015550123' },
  { label: 'Soporte', value: 'soporte@aprendepixel.example', href: 'mailto:soporte@aprendepixel.example' },
  { label: 'Colegios y alianzas', value: 'colegios@aprendepixel.example', href: 'mailto:colegios@aprendepixel.example' },
]
// Íconos 8×8 en pixel art (cada letra «x» es un pixel encendido).
const socials = [
  { name: 'Facebook', href: 'https://facebook.com/', map: ['....xxx.', '...x....', '...x....', '.xxxxx..', '...x....', '...x....', '...x....', '...x....'] },
  { name: 'Instagram', href: 'https://instagram.com/', map: ['xxxxxxxx', 'x.....xx', 'x..xx..x', 'x.x..x.x', 'x.x..x.x', 'x..xx..x', 'x......x', 'xxxxxxxx'] },
  { name: 'YouTube', href: 'https://youtube.com/', map: ['........', 'xxxxxxxx', 'xx.xxxxx', 'xx..xxxx', 'xx...xxx', 'xx..xxxx', 'xx.xxxxx', 'xxxxxxxx'] },
  { name: 'TikTok', href: 'https://tiktok.com/', map: ['....x...', '....xx..', '....x.x.', '....x...', '.xx.x...', 'x..xx...', 'x..x....', '.xx.....'] },
  { name: 'X', href: 'https://x.com/', map: ['x......x', '.x....x.', '..x..x..', '...xx...', '...xx...', '..x..x..', '.x....x.', 'x......x'] },
]
const pixels = (map: string[]) =>
  map.flatMap((row, y) => [...row].map((c, x) => (c === 'x' ? { x, y } : null)).filter((p): p is { x: number; y: number } => !!p))
</script>

<template>
  <footer class="mt-16 border-t-2 border-border bg-surface pb-24 md:pb-0">
    <div class="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
      <section>
        <p class="font-pixel text-xs text-accent">APRENDE<span class="text-text">PIXEL</span></p>
        <p class="mt-3 text-muted">Plataforma educativa gratuita para estudiantes de primaria y bachillerato en Colombia.</p>
        <p class="mt-3 text-muted">Calle 00 # 00-00, Bogotá D. C., Colombia</p>
        <p class="mt-1 text-muted">Atención: lunes a viernes, 7:00 a. m. – 6:00 p. m.</p>
      </section>

      <nav aria-labelledby="pie-explora">
        <h2 id="pie-explora" class="font-pixel text-xs text-text">EXPLORA</h2>
        <ul class="mt-3 grid gap-2">
          <li v-for="l in explore" :key="l.to"><NuxtLink :to="l.to" class="text-muted underline-offset-4 hover:text-text hover:underline">{{ l.label }}</NuxtLink></li>
        </ul>
        <h2 class="mt-6 font-pixel text-xs text-text">AYUDA</h2>
        <ul class="mt-3 grid gap-2">
          <li v-for="l in help" :key="l.to"><NuxtLink :to="l.to" class="text-muted underline-offset-4 hover:text-text hover:underline">{{ l.label }}</NuxtLink></li>
        </ul>
      </nav>

      <section aria-labelledby="pie-contacto">
        <h2 id="pie-contacto" class="font-pixel text-xs text-text">CONTACTO</h2>
        <ul class="mt-3 grid gap-3">
          <li v-for="c in contacts" :key="c.label">
            <span class="block text-xs text-muted">{{ c.label }}</span>
            <a :href="c.href" class="break-all text-text underline-offset-4 hover:text-accent hover:underline" :target="c.href.startsWith('http') ? '_blank' : undefined" :rel="c.href.startsWith('http') ? 'noopener noreferrer' : undefined">{{ c.value }}</a>
          </li>
        </ul>
      </section>

      <section aria-labelledby="pie-redes">
        <h2 id="pie-redes" class="font-pixel text-xs text-text">SÍGUENOS</h2>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li v-for="s in socials" :key="s.name">
            <a :href="s.href" target="_blank" rel="noopener noreferrer" :aria-label="`AprendePixel en ${s.name} (se abre en otra pestaña)`" class="pie-red">
              <svg viewBox="0 0 8 8" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">
                <rect v-for="(p, i) in pixels(s.map)" :key="i" :x="p.x" :y="p.y" width="1" height="1" fill="currentColor" />
              </svg>
            </a>
          </li>
        </ul>
        <p class="mt-4 text-xs text-muted">¿Eres docente o rector? Escríbenos para crear cuentas para todo tu colegio.</p>
      </section>
    </div>
    <div class="border-t-2 border-border">
      <p class="mx-auto max-w-6xl px-4 py-4 text-xs text-muted">
        © {{ year }} AprendePixel · Proyecto educativo gratuito. No es una entidad oficial ni está afiliado al ICFES o al MEN.
        Los teléfonos, correos y redes de este pie son datos de ejemplo.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.pie-red {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 2px solid var(--color-border);
  background: var(--color-bg);
  color: var(--color-muted);
  box-shadow: 3px 3px 0 var(--color-border);
  transition: transform 0.1s, color 0.1s;
}
.pie-red:hover,
.pie-red:focus-visible {
  color: var(--color-accent);
  transform: translate(-1px, -1px);
}
@media (prefers-reduced-motion: reduce) {
  .pie-red { transition: none; }
  .pie-red:hover { transform: none; }
}
</style>
