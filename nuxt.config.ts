import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  runtimeConfig: {
    mongodbUri: process.env.MONGODB_URI,
  },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
   vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  ui: {
     devtools: {
      enabled: false
    }
  },
  //  app: {
  //   pageTransition: { name: 'page', mode: 'out-in' }
  // },
   $production: {
    routeRules: {
      '/': { isr: true },
    }
  },
  $development: {
    //
  },
  $env: {
    staging: {
      // 
    }
  },
})
