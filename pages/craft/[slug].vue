<script setup lang="ts">
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@lucide/vue'
import { projects, hasScreenshot } from '~/utils/portfolio'

definePageMeta({ key: route => route.path })
const route = useRoute()
const index = projects.findIndex(p => p.link === '/craft/' + route.params.slug)
if (index === -1) throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
const project = projects[index]
const previous = projects[(index + projects.length - 1) % projects.length]
const next = projects[(index + 1) % projects.length]
const root = ref<HTMLElement>()
useReveal(root)
const image = hasScreenshot(project) ? project.image : '/image/profile.jpg'
useSeoMeta({
  title: project.title,
  description: project.description,
  ogTitle: project.title + ' — Justin Arinze',
  ogDescription: project.description,
  ogImage: 'https://arinzejustin.netlify.app' + image,
  ogImageAlt: hasScreenshot(project) ? project.title : 'Justin Arinze'
})
</script>

<template>
  <article ref="root" class="project wrap">
    <NuxtLink to="/crafts" class="arrow-link back"><ArrowLeft :size="18"/> All projects</NuxtLink>
    <div class="title-block intro">
      <div>
        <h1 class="display">{{ project.title }}<span class="period">.</span></h1>
        <p v-if="project.subtitle">{{ project.subtitle }}</p>
      </div>
      <a v-if="project.liveUrl && project.liveUrl !== 'https://'" :href="project.liveUrl"
        class="pill" target="_blank" rel="noopener noreferrer">
        {{ project.liveUrl.startsWith('https://github.com/') ? 'View source' : 'Visit live project' }}
        <ArrowUpRight :size="18" />
      </a>
    </div>
    <ProjectVisual :project="project" priority class="intro visual"/>
    <div class="story">
      <aside data-reveal>
        <div>
          <h2 class="kicker">Year</h2>
          <p>{{ project.date }}</p>
        </div>
        <div v-if="project.client">
          <h2 class="kicker">Client</h2>
          <p>{{ project.client }}</p>
        </div>
        <div class="stack">
          <h2 class="kicker">Technology</h2>
          <ul>
            <li v-for="tool in project.techstack" :key="tool">{{ tool }}</li>
          </ul>
        </div>
      </aside>
      <div>
        <section data-reveal>
          <h2 class="kicker">Overview</h2>
          <p class="summary">{{ project.description }}</p>
        </section>
        <section class="features" data-reveal>
          <h2 class="kicker">Key features</h2>
          <ol>
            <li v-for="(feature, i) in project.features" :key="feature"><span>{{ String(i+1).padStart(2,'0') }}</span>{{ feature }}</li>
          </ol>
        </section>
      </div>
    </div>
    <nav aria-label="Project navigation" data-reveal>
      <NuxtLink :to="previous.link"><span><ArrowLeft :size="16"/>Previous project</span>{{ previous.title }}</NuxtLink>
      <NuxtLink :to="next.link"><span>Next project<ArrowRight :size="16"/></span>{{ next.title }}</NuxtLink>
    </nav>
  </article>
</template>

<style scoped>
.project { padding-top: clamp(20px,3.8vw,60px); }
.back { color: var(--muted); font-size: 14px; }
.title-block { margin-block: clamp(32px,4.5vw,70px); display: flex; gap: 30px; align-items: end; justify-content: space-between; }
.title-block p { color: var(--muted); margin-top: 20px; font-size: clamp(17px,1.6vw,24px); letter-spacing: -.025em; max-width: 42em; }
.display { font-size: clamp(54px,7.1vw,110px); }
.visual { --delay: 120ms; aspect-ratio: 1.73; }
.story { display: grid; grid-template-columns: 30% 1fr; gap: 10%; padding-block: var(--space); }
aside { display: flex; flex-direction: column; gap: 36px; }
aside p { margin-top: 12px; font-size: 18px; letter-spacing: -.025em; }
.stack ul { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
.stack li { border: 1px solid var(--line); border-radius: 99px; padding: 7px 14px; font-size: 14px; }
.summary { margin-top: 20px; font-size: clamp(22px,2.2vw,34px); line-height: 1.4; letter-spacing: -.024em; }
.features { margin-top: clamp(44px,6vw,90px); }
ol { margin-top: 20px; }
ol li { padding-block: 17px; border-top: 1px solid var(--line); display: flex; gap: 24px; align-items: baseline; font-size: clamp(16px,1.3vw,20px); letter-spacing: -.015em; }
ol span, nav span { font: 12px var(--mono); color: var(--muted); letter-spacing: 0; }
nav { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; border-top: 1px solid var(--line); padding-block: clamp(44px,6vw,88px); }
nav a { font-size: clamp(19px, 3vw, 42px); letter-spacing: -.035em; line-height: 1.2; transition: color .3s; }
nav a:hover { color: var(--accent); }
nav span { display: flex; gap: 9px; align-items: center; margin-bottom: 17px; }
nav a:last-child { text-align: right; }
nav a:last-child span { justify-content: end; }
@media(max-width: 760px) {
  .title-block { flex-direction: column; align-items: flex-start; gap: 25px; }
  .display { font-size: clamp(40px,11vw,68px); }
  .story { display: flex; flex-direction: column-reverse; gap: 52px; }
  aside { display: grid; grid-template-columns: auto 1fr; gap: 25px; }
  aside p { font-size: 16px; }
  .stack { grid-column: 1 / -1; }
  nav span { font-size: 11px; }
}
</style>
