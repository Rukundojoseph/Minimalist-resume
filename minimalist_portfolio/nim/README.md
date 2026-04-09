# Rukundo Joseph — Portfolio

Personal portfolio website for **Rukundo Joseph**, a Software Engineer based in Kigali, Rwanda.

- **Email**: `josephrukundo2002@gmail.com`
- **GitHub**: `https://github.com/Rukundojoseph`
- **LinkedIn**: `https://www.linkedin.com/in/rukundo-joseph-67b2b4238/`
- **Website**: `https://josephrukundo.me`

## What’s inside

- **One-page portfolio**: About, Selected Projects, Work Experience, Education, Skills, and Contact.
- **Project previews**: Image-based cards (screenshots live in `public/projects/`).
- **Blog (optional)**: MDX-powered blog routes under `app/blog/`.

## Tech stack

- Next.js (App Router)
- React
- Tailwind CSS
- Motion (animations)

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Update content

- **Main site content**: `app/data.ts`
  - `ABOUT`, `PROJECTS`, `WORK_EXPERIENCE`, `EDUCATION`, `SKILLS`, `SOCIAL_LINKS`, `EMAIL`
- **Header**: `app/header.tsx`
- **SEO / metadata**: `app/layout.tsx` and `lib/constants.ts`
- **Project screenshots**: `public/projects/`
  - Update the `image` field in `PROJECTS` to point at your screenshot path (e.g. `/projects/ace-tags.png`)

## Deployment

Deploy anywhere that supports Next.js (Vercel is the simplest). Build command is `npm run build`, start is `npm run start`.
