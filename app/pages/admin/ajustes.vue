<script setup lang="ts">
/** Ajustes del sitio: chat educativo (encender / apagar) y modo mantenimiento. */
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

// ── Chat educativo ──
type ChatSettings = { enabled: boolean; message: string }
const { data: chat, refresh: refreshChat } = await useFetch<ChatSettings>('/api/admin/settings/chat')
const chatForm = reactive<ChatSettings>({ enabled: true, message: '', ...chat.value })
const chatBusy = ref(false)
const chatMsg = ref<{ tone: 'ok' | 'error'; text: string } | null>(null)
async function saveChat(enabled: boolean) {
  if (!enabled && chat.value?.enabled && !confirm('El botón «¿Dudas?» del chat educativo desaparecerá para todos los estudiantes. ¿Desactivarlo?')) return
  chatMsg.value = null
  chatBusy.value = true
  try {
    await $fetch('/api/admin/settings/chat', { method: 'PUT', body: { ...chatForm, enabled } })
    chatForm.enabled = enabled
    await refreshChat()
    chatMsg.value = { tone: 'ok', text: enabled ? 'Chat educativo activado.' : 'Chat educativo desactivado: ya no aparece en el sitio.' }
  } catch (e) {
    chatMsg.value = { tone: 'error', text: apiError(e).message }
  } finally {
    chatBusy.value = false
  }
}
</script>

<template>
  <div class="adm-field" style="gap: 20px">
    <div>
      <h1>Ajustes del sitio</h1>
      <p class="adm-muted">Opciones que afectan a todo AprendePixel.</p>
    </div>

    <section class="adm-card adm-field" style="gap: 12px" aria-labelledby="chat-title">
      <div class="adm-row" style="justify-content: space-between">
        <h2 id="chat-title">Chat educativo «Tutor Pixel»</h2>
        <span class="adm-badge" :class="chat?.enabled ? 'ok' : 'warn'">{{ chat?.enabled ? '✓ Activo' : '⏸ Desactivado' }}</span>
      </div>
      <p class="adm-muted">
        El botón «¿Dudas?» que aparece en todas las páginas y responde con Gemini (Firebase AI Logic).
        Al desactivarlo, el botón desaparece para todas las personas en unos segundos, sin reiniciar el sitio. Puedes volver a activarlo cuando quieras.
      </p>
      <p v-if="chatMsg" class="adm-alert" :class="chatMsg.tone === 'error' ? 'error' : 'ok'">{{ chatMsg.text }}</p>
      <div class="adm-row">
        <button v-if="chat?.enabled" type="button" class="adm-btn adm-btn-danger" :disabled="chatBusy" @click="saveChat(false)">Desactivar el chat</button>
        <button v-else type="button" class="adm-btn" :disabled="chatBusy" @click="saveChat(true)">Activar el chat</button>
      </div>
      <p class="adm-muted" style="font-size: 0.85rem">
        Para cortar por completo el uso de Gemini (por ejemplo, por costos), también puedes desactivar Firebase AI Logic en la consola de Firebase.
      </p>
    </section>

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
