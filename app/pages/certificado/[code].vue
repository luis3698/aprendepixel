<script setup lang="ts">
/**
 * Certificado de curso completado: se puede ver, verificar e imprimir/guardar como PDF.
 * Es un reconocimiento interno de AprendePixel, no un documento oficial.
 */
type Certificate = {
  code: string
  alias: string
  title: string
  slug: string
  area: string
  areaColor: string
  estimatedMinutes: number
  isDemo: boolean
  completedAt: string
  issuedAt: string
  grades: number[]
  /** Diseño personalizado del curso (null = diseño por defecto). */
  design: CertDesign | null
}

const route = useRoute()
const { data: cert, error } = await useFetch<Certificate>(`/api/certificates/${encodeURIComponent(String(route.params.code))}`)
useSeoMeta({ title: () => (cert.value ? `Certificado: ${cert.value.title}` : 'Certificado'), robots: 'noindex' })

const fmt = (d: string) => new Date(d).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Bogota' })
const hours = computed(() => (cert.value ? Math.max(1, Math.round(cert.value.estimatedMinutes / 60)) : 0))
const gradeText = computed(() => {
  const g = cert.value?.grades ?? []
  if (!g.length) return ''
  return g.length === 1 ? `${g[0]}.º grado` : `${g[0]}.º a ${g[g.length - 1]}.º grado`
})
const siteUrl = useRuntimeConfig().public.siteUrl as string
const verifyUrl = computed(() => (cert.value ? `${siteUrl.replace(/\/$/, '')}/certificado/${cert.value.code}` : ''))

/** Datos automáticos para la plantilla personalizada. */
const certData = computed<CertData | null>(() =>
  cert.value
    ? {
        nombre: cert.value.alias,
        curso: cert.value.title,
        area: cert.value.area,
        grados: gradeText.value,
        horas: `${hours.value} ${hours.value === 1 ? 'hora' : 'horas'}`,
        fecha: fmt(cert.value.completedAt),
        codigo: cert.value.code,
        url: verifyUrl.value,
      }
    : null,
)

function printPdf() {
  window.print()
}
</script>

<template>
  <div class="mx-auto flex max-w-4xl flex-col gap-6">
    <UiAlert v-if="error" tone="error">No encontramos un certificado con ese código. Revisa que esté bien escrito.</UiAlert>

    <template v-else-if="cert">
      <div class="no-print flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-muted">✔ Certificado verificado. Código <strong class="text-text">{{ cert.code }}</strong></p>
        <div class="flex flex-wrap gap-3">
          <NuxtLink :to="`/cursos/${cert.slug}`" class="btn btn-secondary">Ver el curso</NuxtLink>
          <button type="button" class="btn btn-primary" @click="printPdf">Descargar PDF / Imprimir</button>
        </div>
      </div>
      <p class="no-print -mt-3 text-xs text-muted">Para guardarlo como PDF, en la ventana de impresión elige «Guardar como PDF».</p>

      <article v-if="cert.design && certData" class="certificate-custom" aria-label="Certificado">
        <CertificateCanvas :design="cert.design" :data="certData" />
      </article>
      <article v-else class="certificate" :style="{ '--area': cert.areaColor }" aria-label="Certificado">
        <div class="certificate-inner">
          <header class="flex items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <PixelPixiMascot :size="48" />
              <span class="cert-pixel text-sm">AprendePixel</span>
            </div>
            <span class="cert-chip">{{ cert.area }}</span>
          </header>

          <div class="flex flex-col items-center gap-3 text-center">
            <p class="cert-pixel text-xs tracking-widest">Certificado de logro</p>
            <p class="text-sm">Este certificado reconoce que</p>
            <p class="cert-pixel cert-name">{{ cert.alias }}</p>
            <p class="text-sm">completó el curso</p>
            <h1 class="cert-title">{{ cert.title }}</h1>
            <p class="text-sm">
              {{ gradeText }}<template v-if="gradeText"> · </template>{{ hours }} {{ hours === 1 ? 'hora' : 'horas' }} de estudio aproximadas
            </p>
            <p class="text-sm">Completado el <strong>{{ fmt(cert.completedAt) }}</strong></p>
          </div>

          <footer class="flex flex-wrap items-end justify-between gap-4 text-xs">
            <div>
              <p><strong>Código de verificación:</strong> {{ cert.code }}</p>
              <p class="break-all">Verifícalo en: {{ verifyUrl }}</p>
            </div>
            <p class="max-w-xs text-right">
              Reconocimiento interno de AprendePixel. No es un documento oficial ni está avalado por el MEN o el ICFES.
              <template v-if="cert.isDemo"> Curso de demostración.</template>
            </p>
          </footer>
        </div>
      </article>
    </template>
  </div>
</template>

<style scoped>
.certificate {
  --paper: #fbfdf9;
  --ink: #0b120e;
  background: var(--paper);
  color: var(--ink);
  padding: 12px;
  border: 6px solid #14532d;
  box-shadow: 0 0 0 4px var(--area, #4ade80) inset;
  aspect-ratio: 297 / 210;
  width: 100%;
}
.certificate-inner {
  height: 100%;
  border: 2px dashed #14532d;
  padding: clamp(16px, 4vw, 40px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}
.cert-pixel {
  font-family: var(--font-pixel);
  color: #14532d;
  text-transform: uppercase;
}
.cert-name {
  font-size: clamp(14px, 3vw, 26px);
  color: var(--ink);
  text-transform: none;
  border-bottom: 3px solid var(--area, #4ade80);
  padding-bottom: 6px;
}
.cert-title {
  font-size: clamp(18px, 3.4vw, 32px);
  font-weight: 700;
  line-height: 1.2;
}
.cert-chip {
  border: 2px solid #14532d;
  padding: 2px 10px;
  font-size: 12px;
  font-weight: 700;
}
@media (max-width: 640px) {
  .certificate {
    aspect-ratio: auto;
  }
}
</style>

<style>
@media print {
  @page {
    size: A4 landscape;
    margin: 0;
  }
  body {
    background: #fff !important;
  }
  /* Solo se imprime el certificado: el resto de la página queda oculto. */
  body * {
    visibility: hidden;
  }
  .certificate,
  .certificate *,
  .certificate-custom,
  .certificate-custom * {
    visibility: visible;
  }
  /* Plantilla personalizada: el lienzo mide exactamente una hoja A4 horizontal. */
  .certificate-custom {
    position: fixed;
    inset: 0;
  }
  .certificate-custom .cc-wrap {
    width: 1123px !important;
    height: 794px !important;
  }
  .certificate-custom .cc-page {
    transform: none !important;
  }
  .certificate {
    position: fixed;
    inset: 10mm;
    aspect-ratio: auto !important;
    height: 190mm;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
}
</style>
