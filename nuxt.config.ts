// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from 'nuxt/config';
import dotenv from 'dotenv';

dotenv.config();

export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: {
    enabled: true,
    timeline: {
      enabled: true
    }
  },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/image'],
  css: [
    '@fontsource-variable/manrope',
    '@fontsource/ibm-plex-mono/latin-400.css',
    '~/assets/css/global.css',
  ],
  ssr: true,
  app: {
    head: {
      script: [
        {
          innerHTML: `
            try {
              document.documentElement.classList.toggle('dark', localStorage.getItem('theme') !== 'light')
            } catch { document.documentElement.classList.add('dark') }
          `,
          type: "text/javascript"
        }
      ],
    },
    pageTransition: {
      name: 'page',
      mode: 'out-in'
    },
  },
  image: {
    inject: true, // lets you use <NuxtImg> globally
    quality: 100, // max quality
    densities: [1, 2, 3], // retina/HDPI scaling
    format: ["webp", "jpeg", "png"], // generate multiple formats
    screens: {
      sm: 320,
      md: 640,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
  },
  tailwindcss: {
    cssPath: [
      '~/assets/css/tailwind.css',
      {
        injectPosition: 1
      },
    ],
  },
  runtimeConfig: {
    googlePassKey: '',
    googlePassUser: '',
    myEmail: '',
    supabaseUrl: '',
    supabaseAnonKey: '',
  }
})
