import { defineConfig } from 'astro/config'
import expressiveCode from 'astro-expressive-code'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import cloudflare from '@astrojs/cloudflare'
import { codeTheme } from './src/lib/code-theme'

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
      themes: [codeTheme],
      defaultProps: {
        wrap: false,
      },
      styleOverrides: {
        borderRadius: '0.35rem',
        borderWidth: '0px',
        codeFontFamily: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace",
        codeFontSize: 'clamp(0.84rem, 0.8rem + 0.18vw, 0.98rem)',
        codeLineHeight: '1.62',
        codePaddingBlock: '1.5rem',
        codePaddingInline: 'clamp(1rem, 3vw, 1.7rem)',
        focusBorder: '#efd6ac',
        frames: { frameBoxShadowCssValue: 'none' },
      },
    }),
    mdx(),
    react(),
  ],
  markdown: {
    syntaxHighlight: false,
  },
})
