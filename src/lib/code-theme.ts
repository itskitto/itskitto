// The colors inside code blocks: the same lamplight as the room around them.
// astro.config.ts hands this to Expressive Code.

const sand = '#efd6ac'
const quiet = '#b3a27e'
const lamp = '#f0a063'
const leaf = '#a9bd8c'

export const codeTheme = {
  name: 'lamplight',
  type: 'dark' as const,
  colors: { 'editor.background': '#04151f', 'editor.foreground': sand },
  settings: [
    { settings: { foreground: sand } },
    { scope: ['keyword', 'storage', 'keyword.operator.new'], settings: { foreground: lamp } },
    { scope: ['entity.name.function', 'support.function', 'entity.name.tag'], settings: { foreground: leaf } },
    { scope: ['string', 'constant'], settings: { foreground: '#e3b778' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: quiet, fontStyle: 'italic' } },
    { scope: ['keyword.operator', 'punctuation'], settings: { foreground: sand } },
  ],
}
