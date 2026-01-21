// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },

  app: {
    head: {
      title: 'We Eclipse',
      htmlAttrs: {
        lang: 'en',
      },
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/moon.ico' }],
    },
  },

  css: ['assets/main.css'],

  scripts: {
    registry: {
      googleAnalytics: {
        id: 'G-XFV5XSEMF0',
      },
    },
  },

  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/ui',
    '@nuxt/test-utils',
    'vuetify-nuxt-module',
    '@nuxt/scripts',
  ],
})
