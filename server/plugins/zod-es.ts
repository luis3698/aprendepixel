import { z } from 'zod'

/** Mensajes de validación de Zod en español (los que no tienen un mensaje propio). */
export default defineNitroPlugin(() => {
  z.config(z.locales.es())
})
