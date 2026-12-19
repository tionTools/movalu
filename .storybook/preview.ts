import { type Preview, setup } from '@storybook/vue3-vite'
import { createPinia } from 'pinia'

import { i18n } from '../src/i18n'
import '../src/i18n/zod'

import '../src/global.css'

setup((app) => {
  app.use(createPinia())
  app.use(i18n)
})

const preview: Preview = {
  globalTypes: {
    colorScheme: {
      description: 'Colour scheme',
      toolbar: {
        title: 'Scheme',
        icon: 'mirror',
        items: [
          { value: 'light dark', title: 'System' },
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    colorScheme: 'light dark',
  },
  decorators: [
    (story, context) => {
      // Same switch the app uses: the color-scheme meta drives `light-dark()` tokens and `dark:`.
      document
        .querySelector('meta[name="color-scheme"]')
        ?.setAttribute('content', String(context.globals.colorScheme ?? 'light dark'))
      return { components: { story }, template: '<story />' }
    },
  ],
  parameters: {
    layout: 'centered',
  },
}

export default preview
