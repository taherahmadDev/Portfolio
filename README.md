# Taher Ahmad — Portfolio

A responsive personal portfolio built with Next.js, TypeScript, and the App Router. The site presents seven selected case studies across full-stack development, frontend engineering, and team-based product work.

## Stack

- Next.js App Router
- React and TypeScript
- CSS custom properties and responsive layouts
- Lucide icons

## Local development

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Configuration

Copy `.env.example` to `.env.local` if you want to configure the public site URL or add a confirmed contact email.

| Variable | Required | Purpose | Example |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended for production | Canonical URL used for metadata, sitemap, and robots. Falls back to Vercel's production URL, then `http://localhost:3000`. | `https://your-domain.com` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | When set, a `mailto:` link is shown in the contact section. | `name@example.com` |

## Assets

- Portrait: `public/images/taher-ahmad.png` (hero image and social preview).
- CV: `public/Taher-Ahmad-CV.pdf` (linked from the header, hero, and contact section). Replace the file with the same name to update it.

## Deployment

This project is configured for a standard Next.js deployment on Vercel. Connect the repository, select the Next.js framework preset, and deploy only after reviewing the content and completing local checks.

## Content accuracy

Project roles and descriptions are deliberately scoped. Team contribution is identified for Safrni; frontend-only roles are identified for Rawashin, Bab Rizq, HMS, and HIC Education Platform. No customer data, private repository URLs, or unverified impact metrics are included.