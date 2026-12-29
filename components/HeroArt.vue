<script setup lang="ts">
import { Pause, Play } from '@lucide/vue'
import { knotRenderer } from '~/utils/knot'

const canvas = ref<HTMLCanvasElement>()
const ready = ref(false)
const paused = ref(false)
let stop: (() => void) | undefined

onMounted(() => {
  const el = canvas.value!
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let renderer: ReturnType<typeof knotRenderer>
  let active = false
  let failed = false
  let frame = 0
  let time = 0
  let last = 0
  let x = 0, y = 0, targetX = 0, targetY = 0

  function measure() {
    if (!renderer || !active || failed || motion.matches) return
    const size = Math.min(1160, Math.round(el.clientWidth * Math.max(1.5, window.devicePixelRatio)))
    if (el.width !== size) {
      el.width = el.height = size
      render()
    }
  }
  function render() {
    renderer?.draw(
      .08 + .19 * Math.sin(.44 * time) + y,
      .12 + .24 * Math.sin(.31 * time) + x,
      .72 + .082 * time
    )
  }
  function animate(now: number) {
    frame = requestAnimationFrame(animate)
    const delta = now - last
    if (delta < 32) return
    time += Math.min(delta, 65) / 1000
    last = now
    x += (targetX - x) * .085
    y += (targetY - y) * .085
    render()
  }
  function sync() {
    cancelAnimationFrame(frame)
    if (motion.matches) { ready.value = false; return }
    if (!active || failed || document.hidden) return
    renderer ??= knotRenderer(el)
    if (!renderer) { failed = true; return }
    measure()
    render()
    ready.value = true
    if (!paused.value) frame = requestAnimationFrame(animate)
  }
  function move(event: PointerEvent) {
    if (!active || paused.value || event.pointerType === 'touch') return
    targetX = (event.clientX / innerWidth - .5) * .6
    targetY = (event.clientY / innerHeight - .5) * .45
  }
  function lost() {
    failed = true
    cancelAnimationFrame(frame)
    ready.value = false
  }
  if (!window.IntersectionObserver) return
  const observer = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting
    sync()
  })
  observer.observe(el)
  watch(paused, sync)
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('resize', measure)
  document.addEventListener('visibilitychange', sync)
  el.addEventListener('webglcontextlost', lost)
  motion.addEventListener('change', sync)
  stop = () => {
    lost()
    observer.disconnect()
    renderer?.destroy()
    window.removeEventListener('pointermove', move)
    window.removeEventListener('resize', measure)
    document.removeEventListener('visibilitychange', sync)
    el.removeEventListener('webglcontextlost', lost)
    motion.removeEventListener('change', sync)
  }
})
onBeforeUnmount(() => stop?.())
</script>

<template>
  <div class="artwork">
    <img v-show="!ready" alt="" width="1060" height="1060" src="/image/knot.webp" fetchpriority="high">
    <canvas ref="canvas" aria-hidden="true" :style="{ opacity: ready ? 1 : 0 }" />
    <button v-if="ready" type="button" class="icon-button pause"
      :aria-label="paused ? 'Play sculpture animation' : 'Pause sculpture animation'" @click="paused = !paused">
      <Play v-if="paused" :size="15" /><Pause v-else :size="15" />
    </button>
  </div>
</template>

<style scoped>
.artwork { position: relative; width: 100%; aspect-ratio: 1; isolation: isolate; animation: unfold 1.15s var(--ease) both; }
.artwork::before { content: ''; position: absolute; inset: -8%; background: radial-gradient(ellipse at 52% 50%, #fa47161a, transparent 67%); z-index: -1; }
.artwork canvas, .artwork img { position: absolute; width: 100%; height: 100%; inset: 0; }
.pause { position: absolute; right: 3%; bottom: 4%; color: var(--muted); border: 1px solid var(--line); width: 38px; height: 38px; }
@keyframes unfold { from { opacity: 0; transform: rotate(-16deg) scale(.88); } }
</style>
