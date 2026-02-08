/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

// Composables
import { createApp } from 'vue'

// Styles
import 'unfonts.css'

const app = createApp(App)

app.config.errorHandler = (err, instance, info) => {
    console.error('Vue Error:', err)
    alert(`Vue Error: ${err}`)
}

window.addEventListener('error', (event) => {
    alert(`Global Error: ${event.message}`)
})

window.addEventListener('unhandledrejection', (event) => {
    alert(`Unhandled Rejection: ${event.reason}`)
})

registerPlugins(app)

app.mount('#app')
