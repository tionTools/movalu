import type { StorybookConfig } from '@storybook/vue3-vite'

import { mergeConfig } from 'vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  framework: {
    name: '@storybook/vue3-vite',
    options: {},
  },
  // Crawl every component up front: a story added while the server runs would otherwise pull in a new
  // dependency, and Vite's re-optimization answers 504 "Outdated Optimize Dep" and reloads the preview.
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      optimizeDeps: { entries: ['src/**/*.vue'] },
      server: { watch: { ignored: ['**/storybook-static/**'] } },
    }),
}

export default config
