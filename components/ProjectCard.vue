<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import type { Craft } from '~/types/crafts'
defineProps<{ project: Craft, priority?: boolean, compact?: boolean }>()
</script>

<template>
  <NuxtLink :to="project.link" class="project-card" :class="{ compact }">
    <ProjectVisual v-if="!compact" :project="project" :priority="priority" />
    <div class="details">
      <div>
        <h3>{{ project.title }}</h3>
        <p>{{ project.techstack.slice(0,3).join('  /  ') }}</p>
      </div>
      <span class="year">{{ project.date }}</span>
      <span class="open"><ArrowUpRight :size="21"/></span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.project-card { display: block; min-width: 0; }
.details { display: flex; align-items: center; gap: clamp(12px,1.65vw,26px); padding-top: clamp(16px,2vw,26px); }
h3 { font-size: clamp(22px,2.1vw,34px); line-height: 1.22; font-weight: 570; letter-spacing: -.037em; }
p, .year { color: var(--muted); font-size: 14px; }
p { margin-top: 7px; white-space: pre-wrap; }
.year { margin-left: auto; font: 13px var(--mono); }
.open { border-radius: 50%; border: 1px solid var(--line); width: 46px; aspect-ratio: 1; flex-shrink: 0; display: grid; place-items: center; transition: background .25s, color .25s, transform .35s; }
.project-card:hover .open, .project-card:focus-visible .open { background: var(--ink); color: var(--bg); transform: rotate(10deg); }
.compact { padding-block: clamp(20px,2.4vw,38px); border-bottom: 1px solid var(--line); }
.compact .details { padding: 0; }
.compact h3 { transition: transform .35s var(--ease); }
.compact:hover h3 { transform: translateX(7px); }
@media (max-width:960px) {
  .open { width: 38px; }
  p { font-size: 13px; }
  .year { font-size: 12px; }
}
</style>
