/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify } from 'vuetify'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: '#D4AF37', // Metallic Gold
          secondary: '#000000', // Black
          accent: '#B8860B', // Dark Goldenrod
          error: '#E53E3E',
          info: '#4299E1',
          success: '#2E7D32',
          warning: '#ED8936',
          background: '#F9F9F9', // Off-White
          surface: '#FFFFFF',
          'surface-variant': '#EEEEEE',
        },
      },
      dark: {
        dark: true,
        colors: {
          primary: '#FFD700', // Bright Gold
          secondary: '#B8860B', // Dark Goldenrod
          accent: '#DAA520', // GoldenRod
          error: '#CF6679',
          info: '#64B5F6',
          success: '#4CAF50',
          warning: '#FB8C00',
          background: '#121212', // Very Dark Grey/Black
          surface: '#1E1E1E', // Dark Grey
          'surface-variant': '#2C2C2C',
        },
      },
    },
  },
  defaults: {
    VCard: {
      elevation: 0,
      border: true,
      rounded: 'lg',
    },
    VBtn: {
      variant: 'flat',
      height: 44,
      rounded: 'md',
    },
    VTextField: {
      variant: 'outlined',
      density: 'comfortable',
      color: 'primary',
    },
  },
})
