# Design notes

## Direction

The opening spread pairs Nikil’s name with The Intelligence Engine. A warm paper background, tightly set Geist headlines, small Geist Mono captions and a single orange signal colour carry through the work. The NS mark and the closing dot of the name share the same accent. The theme control retains the dark option.

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | #F8F7F2 | #1B1B19 |
| Primary type | #1B1B19 | #F8F7F2 |
| Secondary type | #5B5B55 | #BDBCB6 |
| Divider | #D3D1CE | #323232 |
| Accent | #F85117 | #F85117 |

Projects follow the introduction. VidyaERP uses a selectable diagram of three example routes, GDArena uses a wide capture that opens its demo, and Colour Your Drape uses a switchable dashboard preview. The Skills section pairs a platinum Geist heading on #09090B with 18 interactive spheres and six charcoal cards. The same local logos and labels appear in a still layout when WebGL is unavailable or reduced motion is enabled. Education, credentials and contact remain accessible below.

## References used

- [React Bits](https://reactbits.dev/) and the [TypeScript component sources](https://github.com/DavidHDev/react-bits/tree/main/src/ts-default) provided BlurText, Magnet, AnimatedContent, TiltedCard and StaggeredMenu for review. The adaptations in `animations/Intro.tsx` keep the accessible word split, blur entrance and pointer displacement. CSS handles the short word reveal. Motion springs move only the primary action. `animations/Scroll.tsx` reduces AnimatedContent to one-time GSAP entrances without masks. The navigation uses a single sliding dialog. Flat screenshots preserve text legibility.
- The [Three.js material guide](https://threejs.org/docs/pages/MeshStandardMaterial.html) and [environment lighting example](https://threejs.org/examples/webgl_materials_envmaps_hdr.html) informed the metallic roughness and reflected light. `three/geometry.ts` sweeps bevel profiles around three closed curves. Samples along the centreline approximate how much neighbouring folds block ambient light. A local Drei environment with six rectangular light sources gives the metal depth without downloading an HDR file.
- [Mobbin’s public site](https://mobbin.com/) pairs a short navigation bar and primary action with a changing sequence of product screens. Its [public glossary](https://mobbin.com/glossary) helped compare carousels, navigation and disclosure patterns. This site uses one primary first-screen action, one full-width flagship, an explicitly controlled gallery and direct contact links. Research was limited to public pages. No signed-in Linear, Apple or Vercel screen collections were used.
- [Watermelon UI](https://ui.watermelon.sh/home) was explored through its [catalog](https://ui.watermelon.sh/llms.txt), public block pages and [registry source](https://github.com/WatermelonCorp/watermellon-registry/tree/main/src/components/watermelon-ui). Hero 1 informed the centred navigation and separated social row. Navigation 1, Revealing Cards and Morphing Button were reviewed for responsive disclosure and interaction states. Footer 1 was condensed to the personal brand, links and copyright groups. Copy Confirm became the email control in `ui/ContactForm.tsx` with a checked clipboard promise, visible error, live announcement and timer cleanup.

## Interaction and rendering

The hero starts with a transparent WebP captured from the actual scene. `three/Engine.tsx` revolves a stepped profile around the core, shades the inner walls of its fins, and places agents on inclined orbits. Signals travel along the changing connections. The original three sculptures are available with previous and next.

React Three Fiber loads dynamically on capable devices. Narrow screens and touch devices use the still until Play. A demand-rendered canvas updates at up to 30 fps with capped pixel density and a lower resolution after sustained frame drops. The camera responds to pointer and page position. The scene stops when hidden, paused or offscreen. Context loss and reduced motion return to the still.

Lenis smooths wheel scrolling and same-page links. Native scrolling works independently of the animation bundle. ScrollTrigger handles section entrances, and Motion handles the magnetic action and gallery. Vertical scrolling remains available over the gallery. Native dialogs provide Escape and focus containment. Reduced motion disables WebGL, wheel smoothing, entrances and transitions.

## Credits and licenses

- Adapted React Bits interactions are used within this website under [MIT with Commons Clause](public/licenses/react-bits.txt), copyright David Haz. Do not redistribute the components separately.
- Watermelon UI adaptations use the [MIT license](public/licenses/watermelon.txt), copyright Watermelon Contributors.
- Geist and Geist Mono ship through the Geist npm package under [SIL OFL 1.1](public/licenses/geist.txt).
- Three.js, React Three Fiber, Drei, React, Next.js, Lenis, Motion and Tailwind CSS are MIT-licensed. GSAP and ScrollTrigger use the [GSAP standard license](https://gsap.com/standard-license/).
- [Lucide](https://lucide.dev/license) uses ISC with MIT terms for derived Feather icons. React Icons supplies [Feather](https://github.com/feathericons/feather/blob/main/LICENSE) under MIT and [Simple Icons](https://simpleicons.org/) under CC0. The Java mark comes from [Font Awesome 5](https://fontawesome.com/) via React Icons under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recoloured for the spheres. Brand marks belong to their owners.
- The portrait, project captures, demo, résumé and credentials came from the supplied files. Third-party code licenses do not grant rights to these assets.
