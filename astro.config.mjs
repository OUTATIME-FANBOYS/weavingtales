import react from '@astrojs/react'
import vercel from '@astrojs/vercel'
import keystatic from '@keystatic/astro'
import { defineConfig } from 'astro/config'
import { loadEnv } from 'vite'

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), 'PUBLIC_')

// The editor at /keystatic runs locally in `npm run dev`. On a deployed site it is
// left out unless GitHub sign-in has been set up (see README).
const editor = process.argv.includes('dev') || env.PUBLIC_KEYSTATIC_STORAGE === 'github'

export default defineConfig({
  site: 'https://weavingtales.space',
  integrations: editor ? [react(), keystatic()] : [],
  adapter: editor ? vercel() : undefined,
  vite: { envPrefix: ['PUBLIC_', 'VITE_'] },
})
