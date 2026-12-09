
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/my-pwa/',
  plugins: [
    vue(),

VitePWA({
  registerType: 'autoUpdate',
  scope: '/my-pwa/',
  includeAssets: [
    'icon.svg',
    'icon-192.png',
    'icon-512.png'
  ],

  manifest: {
    id: '/my-pwa/',
    name: 'My Personal App',
    short_name: 'MyApp',

    description: 'ระบบบริหารจัดการข้อมูลบุคลากร',

    lang: 'th',

    theme_color: '#166534',
    background_color: '#ffffff',

    display: 'standalone',
    orientation: 'any',

    start_url: '/my-pwa/',
    scope: '/my-pwa/',

   icons: [
  {
    src: '/my-pwa/icon-192.png',
    sizes: '192x192',
    type: 'image/png',
    purpose: 'any',
  },
  {
    src: '/my-pwa/icon-512.png',
    sizes: '512x512',
    type: 'image/png',
    purpose: 'any',
  },
],
  },
workbox: {
  navigateFallback: 'index.html',
},
  devOptions: {
    enabled: true
  }
})

  ]
})
