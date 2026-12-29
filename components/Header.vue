<script setup lang="ts">
import { ArrowUpRight, Menu, Moon, Sun, X } from '@lucide/vue'

const { dark, toggleTheme } = useTheme()
const route = useRoute()
const menu = ref(false)
const nav = ref<HTMLElement>()
async function toggleMenu() {
  menu.value = !menu.value
  if (menu.value) {
    await nextTick()
    nav.value?.querySelector('a')?.focus({ preventScroll: true })
  }
}
function handleBlur(event: FocusEvent) {
  if (event.relatedTarget instanceof Node && !(event.currentTarget as HTMLElement).contains(event.relatedTarget))
    menu.value = false
}
const toggle = ref<HTMLButtonElement>()
const active = ref('Home')
const links = [
  { title: 'Home', href: '/' },
  { title: 'Work', href: '/crafts' },
  { title: 'About', href: '/#about' },
  { title: 'Experience', href: '/#experience' }
]
function trackSection() {
  if (route.path !== '/') {
    active.value = 'Work'
    return
  }
  const current = ['experience', 'about', 'work'].find((id) => {
    const el = document.getElementById(id)
    return el && el.getBoundingClientRect().top <= window.innerHeight * .4
  })
  active.value = current ? current[0].toUpperCase() + current.slice(1) : 'Home'
}
function closeMenu() {
  if (menu.value) {
    menu.value = false
    toggle.value?.focus()
  }
}
watch(() => route.fullPath, () => {
  menu.value = false
  trackSection()
})
onMounted(() => {
  trackSection()
  window.addEventListener('scroll', trackSection, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', trackSection))
</script>

<template>
  <header class="mast" @keydown.esc="closeMenu" @focusout="handleBlur">
    <div class="wrap mast-inner">
      <NuxtLink class="brand" to="/" aria-label="Justin Arinze home" @click="menu = false">
        <svg width="60" height="38" viewBox="0 0 66 38" aria-hidden="true" fill="currentColor">
          <path d="M20 3h9l-8 21q-4 11-14 11H0l3-8h4q4 0 6-5Z"/>
          <path fill-rule="evenodd" d="M17 35 38 3h10l4 32h-9l-.5-6.1H31L27 35Zm18.3-13H42l-.8-9.3Z"/>
          <circle cx="60.5" cy="31" r="4.5" fill="var(--accent)"/>
        </svg>
      </NuxtLink>
      <nav ref="nav" aria-label="Main" id="primary-links" :class="{ expanded: menu }">
        <NuxtLink v-for="link in links" :key="link.href" :to="link.href"
          :class="{ current: active === link.title }" @click="menu = false">
          {{ link.title }}
        </NuxtLink>
      </nav>
      <div class="mast-actions">
        <button type="button" class="icon-button" :aria-label="dark ? 'Switch to light theme' : 'Switch to dark theme'" @click="toggleTheme">
          <Sun v-if="dark" :size="20" /><Moon v-else :size="20" />
        </button>
        <a class="pill outline-pill" href="#hireme" @click="menu = false">Let’s talk <ArrowUpRight :size="17" /></a>
        <button ref="toggle" class="menu-button icon-button" aria-controls="primary-links" :aria-expanded="menu"
          :aria-label="menu ? 'Close navigation' : 'Open navigation'" @click="toggleMenu">
          <X v-if="menu" /><Menu v-else />
        </button>
      </div>
    </div>
    <button v-if="menu" class="menu-shade" aria-label="Dismiss navigation" tabindex="-1" @click="closeMenu" />
  </header>
</template>

<style scoped>
.mast { position: sticky; top: 0; z-index: 20; background: color-mix(in srgb, var(--bg) 90%, transparent); backdrop-filter: blur(18px); }
.mast-inner, nav, .mast-actions { display: flex; align-items: center; }
.mast-inner { justify-content: space-between; height: var(--header); }
.brand { display: grid; place-items: center; height: 46px; }
.brand svg { width: 54px; }
nav { position: absolute; left: 50%; transform: translateX(-50%); gap: clamp(28px, 3.1vw, 52px); }
nav a { position: relative; color: var(--muted); font-weight: 550; font-size: 14px; padding-block: 12px; transition: color .2s; }
nav a:hover, nav .current { color: var(--ink); }
.current::before { content: ''; position: absolute; top: calc(50% - 2px); left: -12px; width: 5px; height: 5px; background: var(--accent); border-radius: 50%; }
.mast-actions { gap: 18px; }
.mast-actions .pill { min-height: 43px; padding: 0 19px; font-size: 14px; gap: 12px; }
.menu-button, .menu-shade { display: none; }
@media(max-width: 820px) {
  .brand svg { width: 46px; }
  .mast-actions { gap: 7px; }
  .mast-actions .pill { padding-inline: 15px; min-height: 39px; font-size: 13px; gap: 8px; }
  .menu-button { display: grid; margin-right: -9px; }
  nav { display: none; }
  nav.expanded { display: flex; flex-direction: column; align-items: stretch; gap: 0; position: absolute; top: 100%; width: 100%; padding: 10px var(--gutter) 24px; background: var(--bg); animation: enter .28s var(--ease); }
  nav a { border-top: 1px solid var(--line); font-size: 23px; padding-block: 16px; }
  .menu-shade { display: block; position: absolute; top: 100%; width: 100%; height: 100dvh; background: rgb(0 0 0 / .52); z-index: -1; }
}
</style>
