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

type TimelineItem = {
  period: string
  title: string
  details: string[]
  id: string
}

type LeadershipItem = {
  text: string
  id: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Ace Tags — Asset Label Platform',
    description:
      'High-volume system generating 1,000,000+ asset tags. Built with Next.js, Node, and Fabric.js.',
    link: '#',
    image: TagsImage,
    id: 'project-ace-tags',
  },
  {
    name: 'East Hope Motors — Inventory & Data System',
    description:
      'Data-driven inventory tracking processing transactional data; reduced losses by ~5M RWF. Django + React.',
    link: '#',
    image: EastHopeImage,
    id: 'project-east-hope-motors',
  },
  {
    name: 'Assetify Mobile Onboarding',
    description:
      'Field data capture workflows with synchronization and validation. Built with React Native and Supabase.',
    link: '#',
    image: AssetifyImage,
    id: 'project-assetify-mobile-onboarding',
  },
  {
    name: 'BNPL Platform (Olleh)',
    description:
      'Backend logic for payment flows and financial tracking systems. Django + React.',
    link: '#',
    image: OllehImage,
    id: 'project-olleh',
  },
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Assetify (Kigali, Rwanda)',
    title: 'Software Engineer (Backend & Data Systems)',
    link: '#',
    id: 'work-assetify',
  },
  {
    company: 'NoCodemy (Kigali & International)',
    title: 'Co-Founder & Engineer',
    link: '#',
    id: 'work-nocodemy',
  },
  {
    company: 'YouthImpact (Korea)',
    title: 'Software Engineer & Trainer',
    link: 'https://youthimpact.com/',
    id: 'work-youthimpact',
  },
  {
    company: 'WebX / Plantris (International)',
    title: 'Full-Stack Engineer (Contract)',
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
  'Software Engineer focused on backend systems and data-driven applications. Experienced in building production platforms that process, validate, and manage structured data — including asset management and financial systems. Strong in API design, system reliability, and translating real-world operational needs into scalable technical solutions.'

export const EDUCATION: EducationItem[] = [
  {
    title: 'University of Kigali — B.Sc. Information Technology',
    details: [
      'CGPA: 3.4/4.0',
      'Coursework: Data Structures, Databases, Operating Systems, Computer Networks',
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
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
    id: 'skills-languages',
  },
  {
    label: 'Backend & APIs',
    items: ['Django', 'Node.js', 'Express', 'REST APIs'],
    id: 'skills-backend-apis',
  },
  {
    label: 'Data & Systems',
    items: [
      'Data workflows',
      'Data validation',
      'Data processing',
      'System integrations',
    ],
    id: 'skills-data-systems',
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'MongoDB'],
    id: 'skills-databases',
  },
  {
    label: 'Infrastructure',
    items: ['Docker', 'AWS (S3)', 'Supabase', 'Linux'],
    id: 'skills-infrastructure',
  },
  {
    label: 'Tools',
    items: ['Git', 'Bash'],
    id: 'skills-tools',
  },
  {
    label: 'Core',
    items: ['System Design', 'Debugging', 'Performance Optimization'],
    id: 'skills-core',
  },
]

export const TIMELINE: TimelineItem[] = [
  {
    period: '2018 – 2021',
    title: 'Advanced Level Studies — Computer Science, Economics, Mathematics',
    details: [
      'Completed secondary education with a focus on analytical and technical subjects',
      'Built early foundations in problem-solving, logical thinking, and computational concepts',
    ],
    id: 'timeline-a-level',
  },
  {
    period: '2021 – 2022',
    title: 'Software Engineering Trainee — Microverse',
    details: [
      'Completed a remote, full-time software engineering program',
      'Built full-stack applications while collaborating in distributed teams',
      'Strengthened skills in JavaScript, version control, and remote teamwork',
    ],
    id: 'timeline-microverse',
  },
  {
    period: '2022 – Jan 2023',
    title: 'Trainee / Team Lead — Andela Technical Leadership Program (ATLP)',
    details: [
      'Selected for a competitive engineering program focused on real-world software development',
      'Led teams in building production-grade applications using agile methodologies',
      'Developed strong foundations in backend systems, APIs, and scalable architecture',
    ],
    id: 'timeline-andela',
  },
  {
    period: '2022 – Dec 2023',
    title: 'Software Engineer — Umurava (Fullstack Africa Job Board)',
    details: [
      'Contributed to a job platform across both frontend and backend',
      'Built and maintained features supporting job listings, applications, and user workflows',
      'Collaborated with cross-functional teams to deliver scalable, user-focused solutions',
    ],
    id: 'timeline-umurava',
  },
  {
    period: '2022 – 2025',
    title: 'B.Sc. Information Technology (Part-Time) — University of Kigali',
    details: [
      'Self-funded university education while working full-time',
      'Focused on databases, networks, and operating systems',
    ],
    id: 'timeline-uok',
  },
  {
    period: '2023 – Present',
    title: 'Independent Consultant — Software Engineering',
    details: [
      'Partnered with Ace Solutions Ltd. to provide technical consultation and system development',
      'Contributed to backend systems and data-driven applications, including asset management tools',
    ],
    id: 'timeline-consultant',
  },
  {
    period: 'Dec 2023 – Present',
    title: 'Software Engineer & Trainer — YouthImpact (International)',
    details: [
      'Delivered and contributed to 70+ projects for NGOs and organizations',
      'Built web and mobile applications focused on practical, real-world use cases',
      'Trained students across Korea, USA, and Canada in Java, Python, and Bubble',
      'Mentored students to build and deploy functional applications',
    ],
    id: 'timeline-youthimpact',
  },
]

export const LEADERSHIP: LeadershipItem[] = [
  {
    text: 'Team Lead — Andela Technical Leadership Program (ATLP)',
    id: 'leadership-andela',
  },
  {
    text: 'Mentor & Technical Trainer across international programs (Korea, USA, Canada)',
    id: 'leadership-mentor',
  },
  {
    text: 'Open-source contributor',
    id: 'leadership-oss',
  },
]
