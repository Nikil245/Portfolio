# Nikil S Suvarna

A Next.js App Router portfolio with three statically generated case studies and an optional server-side contact route. The site uses React, TypeScript and Tailwind CSS. The interactive sculpture loads separately from the page.

## Local setup

Use Node.js 20.9 or newer and npm. The implementation was tested with Node 20.20.2. Use a supported Node LTS for deployment.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The default settings support local development without API keys.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check ESLint rules |
| `npm run typecheck` | Generate route types and check TypeScript |
| `npm run build` | Compile, type-check and prerender the production pages |
| `npm start` | Run the production build |

## Editing the portfolio

[The portfolio configuration](src/data/portfolio.ts) is the public content source. Rebuild after changing the data, environment or public files.

- Update `profile` for identity, biography, location, portrait, email, availability and social accounts. Enter full profile URLs. Empty strings hide optional links. Leave the phone empty unless it should be public.
- Edit `skills` for the skill rows. The optional technology icon map is in `src/components/sections/Skills.tsx`. A new skill with no matching icon renders as text.
- Update `education`, `journey`, `experience`, `coding`, `certifications` and `interests` as needed. Each experience accepts a date label, title and description. Certificates can link to a file, a verification URL or both. An empty credentials or interests array hides that section.
- Append a typed `Project` to `projects` with a unique lowercase slug. Its position determines the project order, next-project links and featured placement. The route, metadata and sitemap follow automatically. Leave unverified contributions, results and unavailable URLs unset.
- Each screenshot takes a public `src` and descriptive `alt`. The first item becomes the cover. The gallery opens at the next screen and supports 3D dragging, swiping, wheel navigation, arrow keys, fullscreen zoom and Escape. An empty array hides the gallery. Set `video` to a local MP4 path for the demo dialog. See [ASSETS.md](ASSETS.md) for paths and privacy checks.
- Replace the reviewed PDF at `public/resume/nikil-s-suvarna-resume.pdf` to change the résumé. Its existence is checked during rendering. The browser opens the actual PDF for preview, and About includes a separate download link.

## Contact

By default the form validates the fields and prepares a `mailto:` draft with the subject, message and sender. Visitors finish sending it in their own email app. If they have no mail handler or a draft is too long for their client, the address and copy control remain available.

For direct delivery, create a Resend API key and verify the sender domain in your Resend account. Copy `.env.example` to `.env.local`. Set `RESEND_API_KEY` and `CONTACT_FROM` to a key and verified sender address. Keep both server-only. Restart development or rebuild production.

The POST handler at `/api/contact` validates the input again and sends plain text to `profile.email` with the visitor as reply-to. Only a provider response with a message ID triggers confirmation. Failures keep the draft. Without configuration the endpoint returns 503. Apply request limits at the deployment edge before enabling public delivery.

## Vercel

1. Import the repository in Vercel. Select this portfolio directory as the project root if the repository contains other folders. Use the Next.js preset and the included lockfile.
2. Set `SITE_URL` to the final HTTPS origin for canonical, Open Graph, robots and sitemap URLs. Without an override, the site uses `VERCEL_PROJECT_PRODUCTION_URL` when available and localhost otherwise. Set the two mail variables only if enabling delivery.
3. Deploy with the default Next.js build. Keep server functions enabled for the contact endpoint. Check the production résumé, gallery, video, social preview, sitemap and form.
4. Rebuild when the public domain or contact settings change. The year in the footer is evaluated during prerendering.

The raw `Portfolio asset/` directory and local environment files are excluded from Git and Vercel uploads. Keep private material outside `public/`. Read [DESIGN.md](DESIGN.md) for motion, references and third-party licensing.

## Asset regeneration

The optimized type and icon files are checked in. No asset generation step is needed for installation. To add another technology icon, add its Simple Icons export to `scripts/skill-icons.mjs`, run `node scripts/skill-icons.mjs` and reference the same ID in the Skills map. To change font coverage, adjust `scripts/fonts.sh` and run `bash scripts/fonts.sh` with Python FontTools and Brotli installed. The current subsets cover the Latin text, punctuation and technical labels used here.
