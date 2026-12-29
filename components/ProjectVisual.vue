<script setup lang="ts">
import { PanelsTopLeft, GraduationCap, AppWindow } from '@lucide/vue'
import { hasScreenshot } from '~/utils/portfolio'
import type { Craft } from '~/types/crafts'

const props = defineProps<{ project: Craft, priority?: boolean }>()
// The original catalog includes two paths with no corresponding screenshot.
// Use a graphic cover when a file is absent, without changing the source data.
const missing = ref(false)
const hasImage = computed(() => !missing.value && hasScreenshot(props.project))
const finishes: Record<string,string> = {
  '/craft/ppsmbenugu-website': '#426245',
  '/craft/flyowl': '#af5a41',
  '/craft/codeaura': '#554984',
  '/craft/ppsmb-file-manager': '#356272',
  '/craft/axiolot-hub': '#7f739d',
  '/craft/kadasales': '#876aa7',
  '/craft/uptime-monitor': '#484957',
  '/craft/portal': '#494B91',
  '/craft/highlightly': '#32746c',
  '/craft/site-management': '#165765'
}
</script>

<template>
  <div class="stage" :style="{ '--tint': finishes[project.link] || '#545450' }">
    <img v-if="hasImage" :key="project.image" :src="project.image" :alt="project.title + ' screenshot'"
      :loading="priority ? 'eager' : 'lazy'" decoding="async" @error="missing = true">
    <div v-else class="cover" aria-hidden="true">
      <component :is="project.link === '/craft/portal' ? GraduationCap : project.link === '/craft/site-management' ? PanelsTopLeft : AppWindow" />
      <span>{{ project.title }}</span>
    </div>
  </div>
</template>

<style scoped>
.stage {
  display: grid; place-items: center; aspect-ratio: 1.56; width: 100%;
  position: relative; overflow: hidden; isolation: isolate; border-radius: clamp(12px,1.4vw,22px);
  background: linear-gradient(145deg, #ffffff26, transparent 45%, #0004), var(--tint);
  container-type: inline-size;
}
.stage::before, .stage::after { content: ''; position: absolute; inset: 0; z-index: -1; }
.stage::before {
  background: radial-gradient(ellipse at 76% 110%, #ffffff3b, transparent 53%), linear-gradient(127deg, transparent 15%, #fff1 15.15%, transparent 40%);
}
.stage::after {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.86' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23fff' filter='url(%23n)' opacity='.16' d='M0 0h160v160H0z'/%3E%3C/svg%3E");
}
img { width: 84%; height: auto; border-radius: 1.25cqw; box-shadow: 0 4cqw 7cqw -2.2cqw #10091b7d, 0 0 0 .18cqw #ffffff40; transition: transform .8s var(--ease); }
.cover { color: white; display: grid; justify-items: center; gap: 4cqw; font-size: 5cqw; letter-spacing: -.045em; font-weight: 550; transition: transform .8s var(--ease); }
.cover svg { width: 17cqw; height: 17cqw; stroke-width: 1.1; }
@media (hover: hover) {
  :global(.project-card:hover .stage img), :global(.project-card:hover .cover) { transform: translateY(-1.2%) scale(1.045); }
}
</style>
