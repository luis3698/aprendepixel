import 'dotenv/config'
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'mysql',
  schema: './server/database/schema/index.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.NUXT_DATABASE_URL ?? 'mysql://aprendepixel:aprendepixel_dev@localhost:3306/aprendepixel',
  },
  strict: true,
  verbose: true,
})
