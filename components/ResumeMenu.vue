<script setup lang="ts">
import { ArrowUpRight, ChevronDown, Download } from '@lucide/vue'
const open = ref(false)
const root = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
function outside(event: Event) {
  if (event.target instanceof Node && !root.value?.contains(event.target)) open.value = false
}
function dismiss() {
  open.value = false
  trigger.value?.focus()
}
onMounted(() => {
  document.addEventListener('pointerdown', outside)
  document.addEventListener('focusin', outside)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', outside)
  document.removeEventListener('focusin', outside)
})
</script>

<template>
  <div ref="root" class="resume" @keydown.esc="dismiss">
    <button ref="trigger" class="outline-pill pill" :aria-expanded="open" aria-controls="resume-options" @click="open = !open">
      Résumé <ChevronDown :size="17" :class="{ flipped: open }"/>
    </button>
    <div v-show="open" id="resume-options" class="options">
      <a href="/pdf/resume.pdf" target="_blank" rel="noopener" @click="dismiss">View PDF <ArrowUpRight :size="17"/></a>
      <a href="/pdf/resume.pdf" download="Justin-Arinze-Resume.pdf" @click="dismiss">Download <Download :size="17"/></a>
    </div>
  </div>
</template>
<style scoped>
.resume { position: relative; }
.flipped { transform: rotate(-180deg); }
.options { position: absolute; top: calc(100% + 9px); right: 0; padding: 7px; width: 188px; border: 1px solid var(--line); background: var(--panel); border-radius: 15px; box-shadow: 0 12px 34px #0002; animation: enter .25s var(--ease); }
a { padding: 12px; display: flex; justify-content: space-between; align-items: center; border-radius: 9px; font-size: 14px; }
a:hover { background: var(--bg); }
</style>
