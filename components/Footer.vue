<script setup lang="ts">
import { ArrowUpRight, ArrowUp, Check, Copy } from '@lucide/vue'
import { profiles } from '~/utils/portfolio'

const address = 'codewitharinzejustin@gmail.com'
const message = ref('sms:07073184665')
const status = ref('')
let timer: ReturnType<typeof setTimeout>
async function copy() {
  try {
    await navigator.clipboard.writeText(address)
    status.value = 'Copied'
  } catch {
    status.value = 'Select the address to copy it'
  }
  clearTimeout(timer)
  timer = setTimeout(() => { status.value = '' }, 2800)
}
onMounted(() => {
  if (/iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))
    message.value = 'imessage:arinzejustinng@gmail.com'
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <footer id="hireme" class="wrap">
    <div class="contact">
      <div>
        <h2><a :href="'mailto:' + address" class="display">Let’s talk<span class="period">.</span><ArrowUpRight aria-hidden="true"/></a></h2>
        <div class="email">
          <a :href="'mailto:' + address">{{ address }}</a>
          <button class="icon-button" aria-label="Copy email address" @click="copy"><Check v-if="status === 'Copied'" :size="17"/><Copy v-else :size="17"/></button>
          <span role="status">{{ status }}</span>
        </div>
        <div class="networks">
          <a v-for="social in profiles" :key="social.title" :href="social.href" target="_blank" rel="noopener noreferrer">{{ social.title }}</a>
          <a :href="message">Message</a>
          <a href="https://wa.me/2347073184665" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>
      <NewsLetter />
    </div>
    <div class="base">
      <span>© {{ new Date().getFullYear() }} Justin Arinze</span>
      <a href="#top">Back to top <ArrowUp :size="16" /></a>
    </div>
  </footer>
</template>

<style scoped>
footer, .base { border-top: 1px solid var(--line); }
.contact { display: grid; grid-template-columns: minmax(0,1fr) minmax(285px,30%); gap: 7%; padding-block: clamp(60px,7.8vw,114px); align-items: center; }
.display { display: inline-flex; align-items: center; font-size: clamp(62px,8vw,130px); }
.display svg { margin-left: .25em; width: .86em; height: .86em; transition: transform .4s var(--ease); stroke-width: 1.4; }
.display:hover svg { transform: translate(7%,-7%); color: var(--accent); }
.email { display: flex; align-items: center; gap: 7px; width: fit-content; position: relative; margin: 22px 0 32px; font-size: clamp(15px,1.5vw,25px); letter-spacing: -.024em; }
.email span { position: absolute; top: 100%; right: 0; font-size: 13px; letter-spacing: 0; }
.networks, .base { display: flex; align-items: center; color: var(--muted); }
.networks { flex-wrap: wrap; gap: 14px 24px; font-size: 14px; }
.base { justify-content: space-between; padding: 24px 0 32px; font: 12px var(--mono); }
.base a { display: inline-flex; align-items: center; gap: 8px; padding-block: 8px; }
.networks a:hover, .base a:hover { color: var(--ink); }
@media(max-width: 800px) {
  .contact { grid-template-columns: 1fr; gap: 48px; }
  .base { font-size: 11px; }
  .email { margin-top: 14px; }
  .display { font-size: clamp(50px, 15vw, 90px); }
}
</style>
