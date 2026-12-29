<script setup lang="ts">
import { Globe2 } from '@lucide/vue'
const time = ref('')
let timer: ReturnType<typeof setInterval>
onMounted(() => {
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit' })
  const update = () => { time.value = clock.format(Date.now()) }
  update()
  timer = setInterval(update, 10000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <span class="location">
    <Globe2 :size="16" /> Enugu, Nigeria <span aria-hidden="true">/</span> <time>{{ time }} WAT</time>
  </span>
</template>

<style scoped>
.location { display: inline-flex; align-items: center; gap: 10px; font: 12px var(--mono); color: var(--muted); }
.location span { color: var(--accent); }
</style>
