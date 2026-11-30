# Vercel Deployment Notes

1. Import the GitHub repository into Vercel.
2. Select the `portfolio-review` branch for preview review; do not promote it to production until the content is approved.
3. Keep the framework preset as Next.js.
4. Use the default build command: `next build`.
5. Set `NEXT_PUBLIC_SITE_URL` to the final public URL before production deployment.
6. Add `NEXT_PUBLIC_CONTACT_EMAIL` only if a public email address is confirmed.
7. Review the generated preview on mobile and desktop before merging to `main`.

No Vercel project or deployment is created by this repository commit.