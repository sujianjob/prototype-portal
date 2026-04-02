import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'
import PrototypeCanvas from './components/PrototypeCanvas.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('PrototypeCanvas', PrototypeCanvas)
  }
} satisfies Theme
