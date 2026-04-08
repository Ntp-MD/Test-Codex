export default defineNuxtConfig({
  devtools: { enabled: true },

  css: ['@/assets/styles/main.css'],

  app: {
    head: {
      title: 'Brew & Craft — Specialty Coffee',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Handcrafted specialty coffee roasted with care. Single-origin beans, signature blends, and a cozy café experience.' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ]
    }
  },

  compatibilityDate: '2024-03-28'
})
