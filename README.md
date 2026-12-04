# Taher Ahmad — Portfolio

A responsive personal portfolio built with Next.js, TypeScript, and the App Router. The site presents nine selected case studies across full-stack development, frontend engineering, website design & programming, and team-based product work (including Misbar ERP).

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

Copy `.env.example` to `.env.local` if you want to customize public site URL, contact email, analytics, or search verification.

| Variable | Required | Purpose | Example |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended for production | Canonical URL used for metadata, Open Graph, sitemap, robots, and JSON-LD. Falls back to Vercel's production URL, then `https://taherahmad.vercel.app`. | `https://taherahmad.vercel.app` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Overrides the default public contact email (`taherahmad20@gmail.com`). | `name@example.com` |
| `NEXT_PUBLIC_GA_ID` | Optional | Google Analytics 4 Measurement ID loaded via `@next/third-parties/google`. | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_GTM_ID` | Optional | Google Tag Manager Container ID loaded via `@next/third-parties/google`. | `GTM-XXXXXXX` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | Google Search Console verification meta tag token. | `your-verification-token` |
| `RESEND_API_KEY` | Optional (recommended for direct form email) | Server-only secret for sending `/api/contact` messages directly to `taherahmad20@gmail.com` via Resend. | `re_xxxxxxxxx` |
| `CONTACT_FROM_EMAIL` | Optional | Server-only verified custom-domain sender identity used with Resend (defaults to `Portfolio Contact <onboarding@resend.dev>`). | `Taher Portfolio <contact@yourdomain.com>` |
| `CONTACT_TO_EMAIL` | Optional | Server-only override for the recipient inbox used by `/api/contact` (defaults to `taherahmad20@gmail.com`). | `name@example.com` |
| `RESEND_TEMPLATE_ID` | Optional | Server-only published Resend template ID or alias (uses [portfolio-contact-template.html](emails/portfolio-contact-template.html) variables). | `portfolio-contact` |

Vercel Web Analytics and Speed Insights are built in via `@vercel/analytics` and `@vercel/speed-insights`. Enable both in your Vercel project dashboard after deploying.

## Assets

- Portrait: `public/images/taher-ahmad.png` (hero image and social preview).
- CV: `public/Taher-Ahmad-CV.pdf` (linked from the header, hero, and contact section). Replace the file with the same name to update it.

## Deployment

This project is configured for a standard Next.js deployment on Vercel. Connect the repository, select the Next.js framework preset, and deploy only after reviewing the content and completing local checks.

## Content accuracy

Project roles and descriptions are deliberately scoped. Team contribution is identified for Safrni; frontend-only roles are identified for Rawashin, Bab Rizq, HMS, and HIC Education Platform. No customer data, private repository URLs, or unverified impact metrics are included.