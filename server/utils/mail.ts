import nodemailer from 'nodemailer'
import type { Transporter } from 'nodemailer'

/**
 * MailService: interfaz única para enviar correos.
 * - Con NUXT_SMTP_USER/PASS configurados → envía por SMTP (Gmail en desarrollo).
 * - Sin configurar → modo DEMO: imprime el correo en la consola del servidor (nunca en producción).
 * Para cambiar a Resend/Brevo basta con reemplazar el transporte aquí.
 */
type Mail = { to: string; subject: string; text: string; html: string }

let transporter: Transporter | null | undefined

function getTransporter() {
  if (transporter !== undefined) return transporter
  const cfg = useRuntimeConfig()
  transporter = cfg.smtpUser && cfg.smtpPass
    ? nodemailer.createTransport({
        host: cfg.smtpHost,
        port: Number(cfg.smtpPort),
        secure: Number(cfg.smtpPort) === 465,
        auth: { user: cfg.smtpUser, pass: cfg.smtpPass },
      })
    : null
  return transporter
}

export async function sendMail(mail: Mail) {
  const t = getTransporter()
  if (!t) {
    if (!import.meta.dev) throw new Error('SMTP no configurado en producción')
    console.info(`\n[DEMO MAIL] Para: ${mail.to}\nAsunto: ${mail.subject}\n${mail.text}\n`)
    return
  }
  const { smtpUser, public: pub } = useRuntimeConfig()
  await t.sendMail({ from: `"${pub.appName}" <${smtpUser}>`, ...mail })
}

/** Plantilla sencilla y accesible (texto + HTML) para correos transaccionales. */
export function mailTemplate(opts: { title: string; intro: string; cta: string; url: string; outro: string }) {
  const text = `${opts.title}\n\n${opts.intro}\n\n${opts.cta}: ${opts.url}\n\n${opts.outro}\n\n— AprendePixel`
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#0b120e;font-family:Arial,sans-serif;color:#e8f3ec">
  <div style="max-width:520px;margin:0 auto;padding:32px 24px">
    <p style="font-weight:bold;color:#4ade80;font-size:18px;margin:0 0 24px">AprendePixel</p>
    <h1 style="font-size:22px;margin:0 0 16px">${opts.title}</h1>
    <p style="line-height:1.6;color:#a3b8aa">${opts.intro}</p>
    <p style="margin:28px 0"><a href="${opts.url}" style="background:#4ade80;color:#052e16;padding:12px 20px;font-weight:bold;text-decoration:none;border-radius:4px;display:inline-block">${opts.cta}</a></p>
    <p style="line-height:1.6;color:#a3b8aa;font-size:14px">${opts.outro}</p>
    <p style="color:#a3b8aa;font-size:12px;word-break:break-all">Si el botón no funciona, copia este enlace: ${opts.url}</p>
  </div></body></html>`
  return { text, html }
}

export const siteUrl = (path: string) => `${useRuntimeConfig().public.siteUrl.replace(/\/$/, '')}${path}`
