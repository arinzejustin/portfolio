<script setup lang="ts">
import { LayoutGrid, List, Search, X } from '@lucide/vue'
import { projects } from '~/utils/portfolio'

useSeoMeta({
  title: 'All projects',
  ogTitle: 'All projects — Justin Arinze',
  description: 'Browse my work in education, commerce and developer tools. Explore project screenshots, features and technologies.'
})
const compact = ref(false)
const search = ref('')
const input = ref<HTMLInputElement>()
const filtered = computed(() => {
  const words = search.value.trim().toLowerCase().split(/\s+/)
  return projects.filter(project => {
    const text = [project.title, project.client, project.date, project.description, project.subtitle,
      ...project.techstack, ...project.features].join(' ').toLowerCase()
    return words.every(word => text.includes(word))
  })
})
function reset() {
  search.value = ''
  input.value?.focus()
}
</script>

<template>
  <div class="wrap archive">
    <h1 class="display intro">All projects<span class="period">.</span></h1>
    <div class="controls intro">
      <div class="search">
        <Search :size="19" aria-hidden="true" />
        <input v-model="search" type="search" aria-label="Search projects or technologies" placeholder="Search projects or technologies" ref="input">
        <button v-if="search" class="icon-button" aria-label="Clear search" @click="reset"><X :size="18" /></button>
      </div>
      <div class="views">
        <span aria-live="polite">{{ filtered.length }} {{ filtered.length === 1 ? 'project' : 'projects' }}</span>
        <button type="button" aria-label="Grid view" :aria-pressed="!compact" class="icon-button" @click="compact = false"><LayoutGrid :size="19"/></button>
        <button type="button" aria-label="List view" :aria-pressed="compact" class="icon-button" @click="compact = true"><List :size="21"/></button>
      </div>
    </div>
    <div v-if="filtered.length" :key="String(compact)" class="results" :class="{ 'work-grid': !compact }">
      <ProjectCard v-for="(project, i) in filtered" :key="project.link" class="intro"
        :style="{ '--delay': Math.min(i,5)*55 + 'ms' }" :project="project" :priority="i < 2" :compact="compact" />
    </div>
    <div v-else class="empty">
      <p>No projects match your search.</p>
      <button class="pill outline-pill" @click="reset">Clear search</button>
    </div>
  </div>
</template>

<style scoped>
.archive { padding-block: clamp(52px,7vw,110px) var(--space); }
.controls, .views, .search { display: flex; align-items: center; }
.controls { gap: 16px; justify-content: space-between; padding-bottom: 15px; margin-top: clamp(38px,5vw,74px); border-bottom: 1px solid var(--line); }
.search { gap: 13px; color: var(--muted); width: min(460px, 100%); min-width: 0; }
input { min-width: 0; height: 44px; width: 100%; padding-left: 2px; color: var(--ink); background: transparent; font-size: 16px; }
input::-webkit-search-cancel-button { appearance: none; }
.views { gap: 4px; color: var(--muted); }
.views span { white-space: nowrap; margin-right: 18px; font: 13px var(--mono); }
.views button[aria-pressed=true] { background: var(--ink); color: var(--bg); }
.results.work-grid { margin-top: clamp(26px,3vw,48px); }
.empty { text-align: center; display: grid; justify-items: center; gap: 24px; padding-block: 76px; }
@media(max-width:680px) {
  .controls { flex-wrap: wrap; gap: 22px; padding-bottom: 0; border: none; }
  .views, .search { width: 100%; }
  .views span { margin-right: auto; }
  .search { border-bottom: 1px solid var(--line); padding-bottom: 8px; }
}
</style>
