import config from '@antfu/eslint-config'

export default config({
  react: true,
  // Design spec files are reference documents, not project sources.
  ignores: ['DESIGN-*.md'],
})
