# Nikil S Suvarna

A Next.js App Router portfolio with three statically generated case studies and an optional server-side contact route. The site uses React, TypeScript and Tailwind CSS. The Intelligence Engine loads as an optional WebGL enhancement. The default production build exports a static site for Render.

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
| `npm start` | Run the Node production build with `PORTFOLIO_SERVER=true` |

## Editing the portfolio

[The portfolio configuration](src/data/portfolio.ts) is the public content source. Rebuild after changing the data, environment or public files.

- Update `profile` for identity, biography, location, portrait, email, availability and social accounts. Enter full profile URLs. Empty strings hide optional links. Leave the phone empty unless it should be public.
- Edit `skills` for the six skill cards. The 18 sphere labels, SVG symbols, colours and desktop and phone layouts are in `src/components/three/stack.ts`. Each layout uses the same order as `technologies`.
- Update `education`, `journey`, `experience`, `coding`, `certifications` and `interests` as needed. Each experience accepts a date label, title and description. Certificates can link to a file, a verification URL or both. An empty credentials or interests array hides that section.
- Append a typed `Project` to `projects` with a unique lowercase slug. Its position determines the project order and next-project links. Set `focus`, `showcase` and `challengeTitle` for the homepage. The preview switch in `Projects.tsx` selects a workflow, demo or dashboard by slug and falls back to the first screenshot. The route, metadata and sitemap follow automatically. Leave unverified contributions, results and unavailable URLs unset.
- Each screenshot takes a public `src` and descriptive `alt`. The first item becomes the cover. The gallery opens at the next screen and supports 3D dragging, swiping, horizontal trackpad gestures, thumbnails, arrow keys, fullscreen zoom and Escape. Vertical wheel input scrolls the page. An empty array hides the gallery. Set `video` to a local MP4 path for the demo dialog. See [ASSETS.md](ASSETS.md) for paths and privacy checks.
- Replace the reviewed PDF at `public/resume/nikil-s-suvarna-resume.pdf` to change the résumé. Its existence is checked during rendering. The browser opens the actual PDF for preview, and About includes a separate download link.

## Contact

Create a form in the [Formspree dashboard](https://formspree.io/forms) and verify the notification address `nikilsuvarna23@gmail.com`. Copy its public URL into `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in `.env` and in the hosting provider’s build environment. Restart development or rebuild after changes. Never put a password or private API key in this variable.

Next.js reads the endpoint in the Contact server component at build time. The browser posts directly to Formspree on both hosting modes. Without a valid endpoint the form is disabled and visitors can copy the email address. The optional standalone Node route at `/api/contact` is independent of the homepage form.

## Render

The [Render Next.js guide](https://render.com/docs/deploy-nextjs-app) covers both hosting modes.

- **Static Site** — Use `npm ci && npm run build` and publish `out`. Keep `PORTFOLIO_SERVER` unset or false. Serve the exported HTML at its extensionless routes, including `/projects/vidyaerp`. Avoid a catch-all rewrite to the homepage.
- **Web Service** — Use the same build command, set `PORTFOLIO_SERVER=true` and run `npm start`.
- Set `SITE_URL` for a custom domain. The site otherwise uses [Render’s external URL](https://render.com/docs/environment-variables), Vercel’s production domain, or the existing public portfolio origin for production. Development falls back to localhost.

## Vercel

1. Import the repository in Vercel. Select this portfolio directory as the project root if the repository contains other folders. Use the Next.js preset and the included lockfile.
2. Set `SITE_URL` to the final HTTPS origin for canonical, Open Graph, robots and sitemap URLs. For email delivery, set `NEXT_PUBLIC_FORMSPREE_ENDPOINT`.
3. Deploy with the default Next.js build. Check the production résumé, gallery, video, social preview, sitemap and form.
4. Rebuild when the public domain or contact settings change. The year in the footer is evaluated during prerendering.

The raw `Portfolio asset/` directory and local environment files are excluded from Git and Vercel uploads. Keep private material outside `public/`. Read [DESIGN.md](DESIGN.md) for motion, references and third-party licensing.

## Asset regeneration

The optimized type and icon files are checked in. No asset generation step is needed for installation. To add another technology icon, add its Simple Icons export to `scripts/skill-icons.mjs`, run `node scripts/skill-icons.mjs` and reference the same ID in `technologies`. To change font coverage, adjust `scripts/fonts.sh` and run `bash scripts/fonts.sh` with Python FontTools and Brotli installed. The current subsets cover the Latin text, punctuation and technical labels used here.
