// Configuration principale de Nuxt
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-03-01',
  devtools: { enabled: true },

  // Polices Google Fonts
  app: {
    head: {
      title: 'CalcCI — Calculatrice',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@200;300;400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },
})
