<script setup lang="ts">
const route = useRoute()
const site = 'https://arinzejustin.netlify.app'
const canonical = computed(() => site + route.path)
useHead({
  htmlAttrs: { lang: 'en' },
  title: '',
  titleTemplate: title => title ? title + ' — Justin Arinze' : 'Justin Arinze — Software Engineer & Founder',
  link: [
    { rel: 'icon', href: '/favicon.png', type: 'image/png' },
    { rel: 'canonical', href: canonical }
  ]
})
useSeoMeta({
  author: 'Justin Arinze',
  description: 'Software engineer, tech lead and founder of Axiolot Hub in Enugu, Nigeria. Explore my web, mobile and desktop projects.',
  ogTitle: 'Justin Arinze — Software Engineer & Founder',
  ogType: 'website',
  ogUrl: canonical,
  ogImage: site + '/image/profile.jpg',
  twitterCard: 'summary_large_image',
  twitterCreator: '@justin_axo'
})
</script>

<template>
  <NuxtLoadingIndicator color="#ff652f" :height="2" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
