# Vercel Deployment Notes

1. Import the GitHub repository into Vercel.
2. Keep the framework preset as Next.js and use the default build command (`next build`).
3. Set `NEXT_PUBLIC_SITE_URL` to `https://taherahmad.vercel.app` (also configured as the default fallback for canonical URLs, Open Graph cards, sitemap, and JSON-LD).
4. Optionally set `NEXT_PUBLIC_GA_ID` (GA4 Measurement ID), `NEXT_PUBLIC_GTM_ID` (Google Tag Manager Container ID), and `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (Google Search Console token).
5. To deliver messages submitted from the website contact box directly to `taherahmad20@gmail.com` via `/api/contact`, add `RESEND_API_KEY` (and optionally `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` once a custom domain is verified in Resend, and `RESEND_TEMPLATE_ID` if using a published Resend template) as server-side environment variables in Vercel.
6. Enable **Web Analytics** and **Speed Insights** in the Vercel project dashboard so visitor insights and Core Web Vitals start recording immediately.
7. Review the generated preview on mobile and desktop before promoting to production.
