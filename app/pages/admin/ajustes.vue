<script setup lang="ts">
/** Ajustes del sitio: modo mantenimiento (bloquea temporalmente el sitio de estudiantes). */
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Ajustes del sitio · Administración', robots: 'noindex' })

type Maintenance = { enabled: boolean; message: string; until: string }
const { data, refresh } = await useFetch<Maintenance>('/api/admin/settings/maintenance')
const form = reactive<Maintenance>({ enabled: false, message: '', until: '', ...data.value })
const busy = ref(false)
const msg = ref<{ tone: 'ok' | 'error'; text: string } | null>(null)

async function save(enabled = form.enabled) {
  if (enabled && !data.value?.enabled && !confirm('Los estudiantes, docentes y acudientes no podrán usar el sitio mientras esté en mantenimiento. ¿Activarlo?')) return
  msg.value = null
  busy.value = true
  try {
    await $fetch('/api/admin/settings/maintenance', { method: 'PUT', body: { ...form, enabled } })
    form.enabled = enabled
    await refresh()
    msg.value = { tone: 'ok', text: enabled ? 'Modo mantenimiento ACTIVADO.' : 'Modo mantenimiento desactivado: el sitio está abierto.' }
  } catch (e) {
    msg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div>
      <h1>Ajustes del sitio</h1>
      <p class="adm-muted">Opciones que afectan a todo AprendePixel.</p>
    </div>

    <section class="adm-card adm-field" style="gap: 12px" aria-labelledby="mt-title">
      <div class="adm-row" style="justify-content: space-between">
        <h2 id="mt-title">Modo mantenimiento</h2>
        <span class="adm-badge" :class="data?.enabled ? 'warn' : 'ok'">{{ data?.enabled ? '🛠️ Activo: sitio cerrado' : '✓ Sitio abierto' }}</span>
      </div>
      <p class="adm-muted">
        Úsalo durante actualizaciones o cambios grandes. Mientras esté activo, quienes visiten el sitio ven un aviso de mantenimiento y no pueden estudiar.
        La administración sigue funcionando, y las cuentas de administración y de editores pueden usar el sitio normalmente para revisarlo.
      </p>
      <div class="adm-field">
        <label for="mt-msg">Mensaje para los estudiantes ({{ form.message.length }}/300)</label>
        <textarea id="mt-msg" v-model="form.message" rows="3" maxlength="300" placeholder="Estamos agregando cursos nuevos. Tu progreso está guardado." />
      </div>
      <div class="adm-field">
        <label for="mt-until">Regreso estimado (opcional)</label>
        <input id="mt-until" v-model="form.until" maxlength="60" placeholder="Hoy a las 3:00 p. m.">
      </div>
      <p v-if="msg" class="adm-alert" :class="msg.tone === 'error' ? 'error' : 'ok'">{{ msg.text }}</p>
      <div class="adm-row">
        <button v-if="!data?.enabled" type="button" class="adm-btn adm-btn-danger" :disabled="busy" @click="save(true)">Activar mantenimiento</button>
        <template v-else>
          <button type="button" class="adm-btn" :disabled="busy" @click="save(false)">Desactivar y abrir el sitio</button>
          <button type="button" class="adm-btn adm-btn-ghost" :disabled="busy" @click="save(true)">Guardar mensaje</button>
        </template>
      </div>
    </section>

    <section class="adm-card adm-field" style="gap: 8px">
      <h2>Otras herramientas</h2>
      <p><NuxtLink to="/admin/anuncios">Anuncios en el sitio</NuxtLink> · <NuxtLink to="/admin/auditoria">Registro de auditoría</NuxtLink> · <NuxtLink to="/admin/notificaciones">Notificaciones push</NuxtLink></p>
    </section>
  </div>
</template>
