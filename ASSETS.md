# Asset inventory

The original files remain under `Portfolio asset/`. Serve only the reviewed derivatives under `public/`. Paths in the configuration omit the initial `public`.

| Published path | Source and handling |
| --- | --- |
| `public/images/profile/nikil.webp` | Supplied portrait, converted to WebP with metadata removed. The About layout applies monochrome styling. |
| `public/resume/nikil-s-suvarna-resume.pdf` | Public copy of the supplied résumé. The phone number, grades and original contact line were removed. The replacement line contains the public location and professional email. Text and project links remain selectable. |
| `public/images/projects/gdarena/*.webp` | All ten real screenshots. The numbered files cover the table, setup, microphone check, lobby, 2D view, transcript, leaderboard, moderator, report and recording. |
| `public/videos/gdarena.mp4` | One-minute 1920 × 1080 H.264/AAC widescreen demo with embedded subtitles, remuxed for fast start. Playback is user initiated. The two alternate social edits remain in the original folder. |
| `public/certificates/java.pdf`, `full-stack.pdf`, `python.pdf`, `generative-ai.pdf` | PrepInsta, Udemy and IBM/Coursera documents with cleaned metadata and neutral filenames. |
| `public/certificates/soft-computing.pdf` | Flattened, labelled NPTEL preview. Score, roll number, QR strip and additional portrait are omitted. |
| `public/certificates/adobe.webp` | Adobe University Hackathon participation certificate from the supplied PNG. |
| `public/images/engine.webp`, `engine-small.webp` | Transparent desktop and mobile WebP renders from the portfolio’s own Three.js canvas. Refresh the stills and social preview after changes to the scene. |
| `public/images/form-0.webp` through `form-2.webp` | A smaller first frame is also stored as `form-0-small.webp`. Transparent static captures of the three custom sculptures. Re-render after changing geometry, pose or lighting. |
| `public/social.webp` | 1200 × 630 Open Graph composition using the actual hero. Update it when rebranding. |
| `src/app/icon.svg` | Original NS favicon matching the inline monogram. |
| `public/images/projects/vidyaerp/*.webp` | Six MAWOS demo screens, starting with the institutional overview. The résumé and recording give different agent counts, so the site describes the workflows without a count. |
| `public/videos/vidyaerp.mp4` | Full 1080p MAWOS demonstration, H.264 CRF 21 with AAC and fast start. |
| `public/images/projects/colour-your-drape/*.webp` | Six screens, starting with the sales dashboard. Identifying customer fields are permanently masked on the directory image. |

For projects with video, the first screenshot also serves as its poster. Check every replacement for identifiers, contact details and metadata before publishing. Files in `public/` can be accessed directly.

## Optional additions

No VidyaERP repository, Colour Your Drape video, HackerRank account, internship record or personal hobbies were supplied. Their controls or sections stay hidden. Add future interest photos under `public/images/interests/`. Docker and Kubernetes coursework, the Node.js bootcamp and the AI workshop are résumé entries without attached certificates. Add verified files under `public/certificates/` and set the corresponding `file` value.

The Instagram file supplied a handle, which is used in the standard Instagram profile URL. The GitHub, LinkedIn and LeetCode links use the supplied URLs. Project links come from the résumé and brief.

## Interface assets

The locally hosted Geist subsets are `src/app/fonts/sans.woff2` and `src/app/fonts/mono.woff2`. The interactive skills scene and its static fallback share the symbols in `public/icons/skills.svg`. Optional regeneration scripts are documented in the README.
