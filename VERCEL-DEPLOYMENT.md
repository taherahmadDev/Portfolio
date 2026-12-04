# Vercel Deployment Notes

1. Import the GitHub repository into Vercel.
2. Keep the framework preset as Next.js and use the default build command (`next build`).
3. Set `NEXT_PUBLIC_SITE_URL` to `https://taherahmad.vercel.app` (also configured as the default fallback for canonical URLs, Open Graph cards, sitemap, and JSON-LD).
4. Optionally set `NEXT_PUBLIC_GA_ID` (GA4 Measurement ID) and `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (Google Search Console token).
5. Enable **Web Analytics** and **Speed Insights** in the Vercel project dashboard so visitor insights and Core Web Vitals start recording immediately.
6. Review the generated preview on mobile and desktop before promoting to production.
