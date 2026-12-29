import data from '~/assets/json/crafts.json'
import type { Craft } from '~/types/crafts'

export const projects: Craft[] = data
const images = new Set(Object.keys(import.meta.glob('/public/image/*.{jpg,webp,png}')))
export const hasScreenshot = (project: Craft) => images.has('/public' + project.image)

export const profiles = [
  { title: 'GitHub', href: 'https://github.com/arinzejustin' },
  { title: 'LinkedIn', href: 'https://www.linkedin.com/in/justin-arinze-627137382' },
  { title: 'X', href: 'https://x.com/justin_axo' },
  { title: 'Instagram', href: 'https://www.instagram.com/justin_axo' }
]

export const experience = [
  { year: '2025 — Present', role: 'Assistant Tech Supervisor', company: 'PPSMB (School Board) Enugu' },
  { year: '2022 — Present', role: 'Tech Lead & Founder', company: 'Axiolot Hub' },
  { year: '2023 — 2024', role: 'Frontend Developer', company: 'Kada Sales' },
  { year: '2022 — 2024', role: 'Frontend Developer', company: 'Freelance @ Upwork' },
  { year: '2021 — 2023', role: 'Software Developer', company: 'CIC Enugu' }
]
