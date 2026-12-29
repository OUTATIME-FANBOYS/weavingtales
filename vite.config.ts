import { defineConfig } from 'vite'
import { StoryPage } from './src/components/templates/StoryPage'

export default defineConfig({
  plugins: [
    {
      // Renders the components into index.html, so the site ships as static HTML.
      name: 'render-page',
      transformIndexHtml: { order: 'pre', handler: (html) => html.replace('<!--page-->', () => StoryPage()) },
    },
  ],
})
