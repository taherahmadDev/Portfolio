# Portfolio Content Review

Review this checklist before merging the portfolio into the public default branch or connecting it to a production deployment.

## Identity and links
- [ ] Confirm the display name and professional title.
- [ ] Confirm GitHub and LinkedIn profile links.
- [ ] Add a public contact email only after confirming the exact address.
- [ ] Set the production site URL in deployment environment variables.

## Case studies
- [ ] Confirm each project name and public-facing description.
- [ ] Confirm role attribution and contribution bullets.
- [ ] Confirm technology lists reflect actual project usage.
- [ ] Remove any details that are confidential or covered by client restrictions.
- [ ] Confirm no private repository URLs, credentials, customer data, or internal operational details appear.

## Accuracy guardrails
- [ ] SentinelForge and Advance TPA are described as full-development work without claiming unverified production outcomes.
- [ ] Safrni is clearly identified as a team contribution.
- [ ] Rawashin, Bab Rizq, HMS, and HIC are limited to frontend contributions.
- [ ] HIC Academic is described as documented; HR and other modules are not represented as complete.
- [ ] No unverified performance, business-impact, or delivery metrics are published.

## Technical review
- [ ] Run `npm install`.
- [ ] Run `npm run typecheck`.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Check mobile, tablet, and desktop layouts.
- [ ] Verify all project links and metadata.

This file is a review checklist, not a public portfolio page.