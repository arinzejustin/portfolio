<script setup lang="ts">
import { Plus } from '@lucide/vue'
const skills = [
  { title: 'Frontend', tools: 'Vue, Nuxt, Svelte, TypeScript, JavaScript, HTML5, CSS, Sass, Tailwind CSS, GSAP' },
  { title: 'Backend & data', tools: 'Node.js, Bun, Go, PHP, MySQL, PostgreSQL, Supabase, Firebase' },
  { title: 'Mobile, desktop & tools', tools: 'Dart, Flutter, Electron, Git, Docker, Postman' }
]
</script>

<template>
  <div>
    <details v-for="skill in skills" :key="skill.title">
      <summary>{{ skill.title }}<Plus :size="19" /></summary>
      <p>{{ skill.tools }}</p>
    </details>
  </div>
</template>

<style scoped>
details { border-top: 1px solid var(--line); }
details:last-child { border-bottom: 1px solid var(--line); }
summary { list-style: none; display: flex; gap: 20px; align-items: center; justify-content: space-between; font-size: 17px; letter-spacing: -.025em; padding-block: 18px; }
summary::-webkit-details-marker { display: none; }
svg { transition: transform .3s; }
details[open] svg { transform: rotate(45deg); color: var(--accent); }
p { animation: enter .32s var(--ease); padding-bottom: 20px; color: var(--muted); }
</style>
