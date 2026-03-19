// Configuration Nuxt — point d'entrée de la configuration du framework
// L'application est principalement côté client (SPA) avec le rendu Nuxt
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-03-01',
  devtools: { enabled: true },

  // Chargement des polices Google Fonts via le head HTML
  // JetBrains Mono : police monospace principale (affichage, touches, labels)
  // DM Sans : police sans-serif pour les textes descriptifs (à propos, etc.)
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
