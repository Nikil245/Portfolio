# Design notes

## Direction

The opening screen pairs a two-line name with a small rotating exhibition of machined forms. Geist sets the large, closely spaced headlines. Geist Mono is reserved for section numbers, figure names and dates. The NS mark uses two slanted paths, repeated in the favicon. A thin rule and a short underline give the sticky navigation a clear active state.

| Role | Dark | Light |
| --- | --- | --- |
| Canvas | #101010 | #F5F3EF |
| Raised surface | #1C1C1C | #E9E7E2 |
| Primary type | #F5F3EF | #101010 |
| Secondary type | #AAA9A6 | #606060 |
| Divider | #323232 | #D3D1CE |

The long page alternates ink and paper sections. About and Journey use paper to separate their longer reading passages from the work. The skills index keeps names in rows, with familiar technology marks where available. The homepage covers start in monochrome and reveal the product colours on hover or keyboard focus. Screenshots, video and credentials retain their source colours when opened. Interface backgrounds are solid. The metal reflections come from geometry, lighting and material response.

## References used

- [React Bits](https://reactbits.dev/) and the [TypeScript component sources](https://github.com/DavidHDev/react-bits/tree/main/src/ts-default) provided BlurText, Magnet, AnimatedContent, TiltedCard and StaggeredMenu for review. The adaptations in `animations/Intro.tsx` keep the accessible word split, blur entrance and pointer displacement. CSS handles the short word reveal. Motion springs move only the primary action. `animations/Scroll.tsx` reduces AnimatedContent to one-time GSAP entrances without masks. The navigation uses a single sliding dialog. Flat screenshots preserve text legibility.
- The [Three.js material guide](https://threejs.org/docs/pages/MeshStandardMaterial.html) and [environment lighting example](https://threejs.org/examples/webgl_materials_envmaps_hdr.html) informed the metallic roughness and reflected light. `three/geometry.ts` sweeps bevel profiles around three closed curves. Samples along the centreline approximate how much neighbouring folds block ambient light. A local Drei environment with five rectangular light sources gives the metal depth without downloading an HDR file.
- [Mobbin’s public site](https://mobbin.com/) pairs a short navigation bar and primary action with a changing sequence of product screens. Its [public glossary](https://mobbin.com/glossary) helped compare carousels, navigation and disclosure patterns. This site uses one primary first-screen action, one full-width flagship, an explicitly controlled gallery and direct contact links. Research was limited to public pages. No signed-in Linear, Apple or Vercel screen collections were used.
- [Watermelon UI](https://ui.watermelon.sh/home) was explored through its [catalog](https://ui.watermelon.sh/llms.txt), public block pages and [registry source](https://github.com/WatermelonCorp/watermellon-registry/tree/main/src/components/watermelon-ui). Hero 1 informed the centred navigation and separated social row. Navigation 1, Revealing Cards and Morphing Button were reviewed for responsive disclosure and interaction states. Footer 1 was condensed to the personal brand, links and copyright groups. Copy Confirm became the email control in `ui/ContactForm.tsx` with a checked clipboard promise, visible error, live announcement and timer cleanup.

## Interaction and rendering

The hero is server-rendered with a WebP of the exact model. A dynamic React Three Fiber canvas replaces it on capable clients. The scene uses demand rendering, a 30 fps update limit, capped pixel density, a lower resolution after sustained frame drops, explicit pause and visibility checks. Narrow phones put the sculpture between the name and the supporting copy. Touch devices and narrow screens load the live renderer on Play. Previous and next work with static renders too.

Lenis smooths wheel scrolling and same-page links. ScrollTrigger owns section entrances. Motion controls the small button and clipboard transitions. Native dialogs support Escape, focus containment and return focus. Reduced motion disables the animated scene, wheel smoothing, entrances and transitions. The name, work and contact address are readable before enhancement.

## Credits and licenses

- Adapted React Bits interactions are used within this website under [MIT with Commons Clause](public/licenses/react-bits.txt), copyright David Haz. Do not redistribute the components separately.
- Watermelon UI adaptations use the [MIT license](public/licenses/watermelon.txt), copyright Watermelon Contributors.
- Geist and Geist Mono ship through the Geist npm package under [SIL OFL 1.1](public/licenses/geist.txt).
- Three.js, React Three Fiber, Drei, React, Next.js, Lenis, Motion and Tailwind CSS are MIT-licensed. GSAP and ScrollTrigger use the [GSAP standard license](https://gsap.com/standard-license/).
- [Lucide](https://lucide.dev/license) uses ISC with MIT terms for derived Feather icons. React Icons supplies [Feather](https://github.com/feathericons/feather/blob/main/LICENSE) under MIT and [Simple Icons](https://simpleicons.org/) under CC0. Brand marks belong to their owners.
- The portrait, project captures, demo, résumé and credentials came from the supplied files. Third-party code licenses do not grant rights to these assets.
