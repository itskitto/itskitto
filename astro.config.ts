import { defineConfig } from 'astro/config'
import expressiveCode from 'astro-expressive-code'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import cloudflare from '@astrojs/cloudflare'

// Shared links need the site's full address. Cloudflare names the branch while it builds,
// so a link to a branch's own address shows its picture too.
const branch = process.env.WORKERS_CI_BRANCH
const site =
  branch && branch !== 'main'
    ? `https://${branch}-itskitto.itskitto.workers.dev`
    : 'https://itskitto.dev'

export default defineConfig({
  site,
  output: 'static',
  adapter: cloudflare(),
  integrations: [
    expressiveCode({
      themes: ['one-dark-pro'],
      defaultProps: {
        wrap: false,
      },
    }),
    mdx(),
    react(),
  ],
  markdown: {
    syntaxHighlight: false,
  },
})
