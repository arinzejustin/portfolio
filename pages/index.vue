<script setup lang="ts">
import { ArrowDown, ArrowUpRight, ArrowRight } from '@lucide/vue'
import { experience, profiles, projects } from '~/utils/portfolio'

// Nuxt's cross-page scroll reset otherwise wins over the requested section.
definePageMeta({ scrollToTop: to => !to.hash })
const route = useRoute()
const root = ref<HTMLElement>()
useReveal(root)
onMounted(() => {
  const target = route.hash.slice(1)
  if (target) document.getElementById(target)?.scrollIntoView({ behavior: 'instant' })
})
</script>

<template>
  <div ref="root" class="home">
    <section class="hero wrap" aria-labelledby="intro">
      <div class="hero-body">
        <div class="hero-copy">
          <div class="availability intro">
            <span class="avatar"><img src="/image/profile.jpg" width="40" height="40" alt=""></span>
            Available for work
          </div>
          <h1 id="intro" aria-label="Justin Arinze">
            <span>Justin</span>
            <span>Arinze<span class="period">.</span></span>
          </h1>
          <p class="role intro">Software Engineer <span>&amp;</span> Founder</p>
          <div class="actions intro">
            <a href="#work" class="pill">View work <ArrowDown :size="18"/></a>
            <ResumeMenu />
          </div>
        </div>
        <HeroArt />
      </div>
      <div class="hero-base intro">
        <LocalTime />
        <a href="#work" class="scroll-link" aria-label="Scroll to projects"><ArrowDown :size="17"/></a>
        <div class="socials">
          <a v-for="social in profiles.slice(0,3)" :key="social.href" :href="social.href"
            class="arrow-link" target="_blank" rel="noopener noreferrer">
            {{ social.title }} <ArrowUpRight :size="14"/>
          </a>
        </div>
      </div>
    </section>
    <div class="wrap">
      <section id="work" class="section">
        <div class="section-head" data-reveal>
          <h2 class="heading">Selected work<span class="period">.</span></h2>
          <NuxtLink to="/crafts" class="arrow-link">All projects ({{ projects.length }}) <ArrowUpRight :size="18" /></NuxtLink>
        </div>
        <div class="work-grid">
          <ProjectCard v-for="project in projects.slice(0,4)" :key="project.link" :project="project" data-reveal />
        </div>
        <div class="all-work">
          <NuxtLink class="pill outline-pill" to="/crafts">View all projects <ArrowRight :size="19" /></NuxtLink>
        </div>
      </section>
      <section id="about" class="about section">
        <div data-reveal class="portrait">
          <img src="/image/profile.jpg" alt="Justin Arinze" width="1329" height="1861" loading="lazy">
        </div>
        <div class="about-body" data-reveal>
          <h2 class="kicker">About me</h2>
          <p class="bio">I’m Justin, a software engineer and founder of <a href="https://axiolot.com.ng" target="_blank" rel="noopener">Axiolot Hub</a> in Enugu, Nigeria.</p>
          <p class="about-text">I build tools for people who run schools and businesses. My work spans public websites, student portals, desktop apps and the APIs behind them. I also make tools for other developers, including CodeAura and Uptime Monitor.</p>
          <Skills />
        </div>
      </section>
      <section id="experience" class="section">
        <div class="section-head" data-reveal>
          <h2 class="heading">Experience<span class="period">.</span></h2>
          <a class="arrow-link" href="/pdf/resume.pdf" target="_blank" rel="noopener">View résumé <ArrowUpRight :size="18"/></a>
        </div>
        <ol>
          <li v-for="job in experience" :key="job.company" class="job" data-reveal>
            <span class="years">{{ job.year }}</span>
            <h3>{{ job.role }}</h3>
            <span class="company">{{ job.company }}</span>
          </li>
        </ol>
      </section>
    </div>
  </div>
</template>

<style scoped>
.home { overflow: clip; }
.hero { display: flex; flex-direction: column; min-height: min(1020px, 100svh - var(--header)); }
.hero-body { flex: 1; display: grid; grid-template-columns: 48% 52%; align-items: center; padding-block: clamp(15px,2.5svh,48px); }
.hero-copy { position: relative; z-index: 2; padding-left: 1%; }
.availability { font: 12px var(--mono); color: var(--muted); display: inline-flex; gap: 15px; align-items: center; }
.avatar { position: relative; }
.avatar img { height: 40px; border-radius: 50%; object-fit: cover; filter: grayscale(1) contrast(1.15); }
.avatar::after { content: ''; position: absolute; right: -1px; bottom: 1px; width: 12px; height: 12px; background: #66d99c; border-radius: 50%; border: 2px solid var(--bg); }
h1 { font-size: clamp(100px, min(11.8vw, 18.8svh),186px); font-weight: 590; letter-spacing: -.059em; line-height: .91; margin: clamp(24px,3.4svh,46px) 0 0 -.047em; }
h1 > span { display: block; animation: name-in 1s var(--ease) backwards; }
h1 > span:nth-child(2) { animation-delay: 90ms; }
@keyframes name-in { from { transform: translateY(.42em); clip-path: inset(0 -10% 66% 0); opacity: 0; } to { clip-path: inset(-10% -10% -20% 0); } }
.role { margin-block: clamp(25px,4svh,44px) clamp(34px,5svh,56px); font-size: clamp(21px, 2vw, 32px); letter-spacing: -.032em; color: var(--muted); --delay: 170ms; }
.role span { font-weight: 400; }
.actions, .socials, .hero-base { display: flex; align-items: center; }
.actions { gap: 14px; --delay: 230ms; }
.artwork { width: min(105%, 72svh); justify-self: center; }
.hero-base { position: relative; justify-content: space-between; padding-block: 16px 30px; --delay: 320ms; }
.socials { gap: 30px; font-size: 14px; }
.socials .arrow-link { gap: 6px; }
.socials svg { color: var(--muted); }
.scroll-link { position: absolute; left: 50%; transform: translateX(-50%); color: var(--muted); padding: 12px; }
.scroll-link svg { animation: drift 2.2s ease-in-out infinite; }
@keyframes drift { 50% { transform: translateY(5px); } }
.all-work { margin-top: clamp(44px,5vw,76px); text-align: center; }
.about { display: grid; grid-template-columns: 38% 1fr; gap: 10%; align-items: center; }
.portrait { overflow: hidden; border-radius: 18px; background: var(--panel); }
.portrait img { width: 100%; height: auto; filter: grayscale(1) contrast(1.1); transition: transform 1s var(--ease),filter .8s; }
.portrait:hover img { transform: scale(1.04); filter: grayscale(0); }
.bio { margin-top: 27px; font-size: clamp(27px, 2.9vw, 46px); line-height: 1.24; letter-spacing: -.05em; }
.bio a { border-bottom: 2px solid var(--accent); }
.about-text { color: var(--muted); margin: 24px 0 36px; font-size: clamp(16px,1.3vw,20px); line-height: 1.7; }
.job { padding-block: 32px; border-top: 1px solid var(--line); display: grid; grid-template-columns: 24% 45% 1fr; align-items: center; }
.job h3 { font-size: clamp(20px, 2.25vw, 33px); letter-spacing: -.045em; font-weight: 550; }
.years { color: var(--muted); font: 13px var(--mono); }
.company { color: var(--muted); text-align: right; }
@media(max-width: 960px) {
  .about { gap: 6%; }
  .socials { gap: 16px; }
  .hero-body { padding-block: 35px; }
}
@media(max-width: 760px) {
  .hero { min-height: auto; }
  .hero-body { grid-template-columns: 1fr; padding: 34px 0 0; }
  .hero-copy { padding: 0; }
  h1 { font-size: clamp(80px, 24vw, 126px); margin-top: 22px; }
  .role { margin: 22px 0 26px; font-size: clamp(19px,5.3vw,27px); }
  .actions { gap: 10px; }
  .artwork { width: min(100%,430px); margin: 20px 0 4px; }
  .hero-base { flex-wrap: wrap; gap: 15px; padding-block: 14px 26px; }
  .scroll-link { display: none; }
  .socials { font-size: 13px; }
  .about { display: flex; flex-direction: column; gap: 34px; }
  .portrait { width: 100%; aspect-ratio: 1.1; }
  .portrait img { height: 100%; object-fit: cover; object-position: 50% 34%; }
  .job { display: flex; flex-direction: column; align-items: flex-start; gap: 3px; padding-block: 25px; }
  .years { margin-bottom: 6px; font-size: 12px; }
  .company { text-align:left; font-size: 15px; }
}
@media(max-width:540px) {
  .socials { display: none; }
  .hero-base { justify-content: center; }
  .section-head .arrow-link { font-size: 14px; margin-bottom: 0; }
}
@media(max-width:360px) {
  .actions :deep(.pill) { padding-inline: 14px; }
}
</style>
