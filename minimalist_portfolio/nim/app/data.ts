import type { StaticImageData } from 'next/image'

import AssetifyImage from '@/app/assets/Assetify.png'
import EastHopeImage from '@/app/assets/Easthope.png'
import OllehImage from '@/app/assets/Olleh.png'
import TagsImage from '@/app/assets/Tags.png'

type Project = {
  name: string
  description: string
  link: string
  image: string | StaticImageData
  id: string
}

type WorkExperience = {
  company: string
  title: string
  link: string
  id: string
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

type EducationItem = {
  title: string
  details: string[]
  id: string
}

type SkillGroup = {
  label: string
  items: string[]
  id: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Assetify Mobile Onboarding',
    description:
      'Streamlined in-field asset data capture; improved accuracy and throughput.',
    link: '#',
    image: AssetifyImage,
    id: 'project-assetify-mobile-onboarding',
  },
  {
    name: 'East Hope Motors — Garage System',
    description:
      'Tracked 20M+ RWF revenue; reduced losses by ~5M RWF via inventory controls.',
    link: '#',
    image: EastHopeImage,
    id: 'project-east-hope-motors',
  },
  {
    name: 'Ace Tags — Asset Label Platform',
    description:
      'Designed a system used to generate 1,000,000+ asset tags for real-world deployments.',
    link: '#',
    image: TagsImage,
    id: 'project-ace-tags',
  },
  {
    name: 'Olleh — BNPL for Gen Z',
    description: 'Built core flows for flexible purchasing and payments.',
    link: '#',
    image: OllehImage,
    id: 'project-olleh',
  },
  {
    name: 'BSC Data Center Management System',
    description:
      'Implemented secure cable/device tagging to protect infrastructure and access.',
    link: '#',
    image: '/projects/project-placeholder.svg',
    id: 'project-bsc-data-center',
  },
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'YouthImpact (Korea)',
    title: 'Engineer & Trainer',
    link: 'https://youthimpact.com/',
    id: 'work-youthimpact',
  },
  {
    company: 'Assetify (Kigali)',
    title: 'Full-Stack Engineer',
    link: '#',
    id: 'work-assetify',
  },
  {
    company: 'NoCodemy (Kigali & Korea)',
    title: 'Co-Founder, Engineer & Trainer',
    link: '#',
    id: 'work-nocodemy',
  },
  {
    company: 'WebX / Plantris (International)',
    title: 'Full-Stack Engineer',
    link: '#',
    id: 'work-webx-plantris',
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Exploring the Intersection of Design, AI, and Design Engineering',
    description: 'How AI is changing the way we design',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    uid: 'blog-1',
  },
  {
    title: 'Why I left my job to start my own company',
    description:
      'A deep dive into my decision to leave my job and start my own company',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    uid: 'blog-2',
  },
  {
    title: 'What I learned from my first year of freelancing',
    description:
      'A look back at my first year of freelancing and what I learned',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    uid: 'blog-3',
  },
  {
    title: 'How to Export Metadata from MDX for Next.js SEO',
    description: 'A guide on exporting metadata from MDX files to leverage Next.js SEO features.',
    link: '/blog/example-mdx-metadata',
    uid: 'blog-4',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/Rukundojoseph',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/rukundo-joseph-67b2b4238/',
  },
]

export const EMAIL = 'josephrukundo2002@gmail.com'

export const ABOUT =
  'Software Engineer building production systems with measurable impact across fintech, asset management, and developer platforms. Strong in full‑stack engineering, system design, and data-driven applications. Passionate about improving people’s digital lives by creating systems that empower and support others.'

export const EDUCATION: EducationItem[] = [
  {
    title: 'University of Kigali — B.Sc. Information Technology',
    details: [
      'CGPA: 3.4/4.0',
      'Coursework: Data Structures & Algorithms, Databases, Operating Systems, Computer Networks, Software Engineering',
    ],
    id: 'edu-university-of-kigali',
  },
  {
    title: 'Andela Technical Leadership Program (ATLP) — Software Engineering',
    details: [
      'Selected participant; served as Team Lead, delivering production-grade projects in agile teams',
    ],
    id: 'edu-andela-atlp',
  },
]

export const SKILLS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python'],
    id: 'skills-languages',
  },
  {
    label: 'Frameworks',
    items: ['React', 'Next.js', 'Node.js', 'Express', 'Django', 'React Native'],
    id: 'skills-frameworks',
  },
  {
    label: 'Data',
    items: ['PostgreSQL', 'MongoDB'],
    id: 'skills-data',
  },
  {
    label: 'Tools',
    items: ['Git', 'Docker', 'AWS', 'Supabase'],
    id: 'skills-tools',
  },
  {
    label: 'Core',
    items: [
      'System Design',
      'REST APIs',
      'Scalability',
      'Performance Optimization',
    ],
    id: 'skills-core',
  },
]
