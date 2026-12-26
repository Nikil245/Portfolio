import { gsap } from "gsap";

export function journeyTransition(
  origin: HTMLElement,
  about: HTMLElement,
  journey: HTMLElement,
  motion: boolean,
  mobile: boolean,
  reset: () => void,
) {
  const hero = origin.closest("section")!;
  const from = about.querySelector<HTMLElement>(".about-avatar-slot")!;
  const to = journey.querySelector<HTMLElement>(".journey-avatar-slot")!;
  const crossing = origin.querySelector<HTMLElement>(".avatar-crossing")!;
  const title = about.querySelector("#about-title span")!;
  const progress = { value: 0 };
  const hold = { value: 0 };
  const arrival = () => Math.round(journey.getBoundingClientRect().top - hero.getBoundingClientRect().top);
  const { interpolate, clamp } = gsap.utils;
  const ease = gsap.parseEase("sine.inOut");
  const cross = gsap.parseEase("power2.inOut");

  function measure() {
    const base = origin.getBoundingClientRect();
    const start = from.getBoundingClientRect();
    const end = to.getBoundingClientRect();
    const x = start.left + start.width / 2;
    const y = start.top + start.height / 2;
    const gapTop = about.querySelector(".about-copy")!.getBoundingClientRect().bottom;
    const gapBottom = journey.querySelector("h2")!.getBoundingClientRect().top;
    const header = hero.getBoundingClientRect().top + window.scrollY;
    const section = journey.getBoundingClientRect();
    const center = end.top + end.height / 2 - section.top;
    const travel = end.top + end.height / 2 - y;
    const midY = (gapTop + gapBottom) / 2 - y;
    return {
      origin: `${x - base.left}px ${y - base.top}px`,
      x: end.left + end.width / 2 - x,
      travel,
      // Release before the following section can pass underneath the image.
      holdDistance: Math.max(
        0,
        section.height - (mobile ? (innerHeight - header) * 0.7 : center + end.width * 0.55),
      ),
      dockX: Math.min(innerWidth / 3, 145) - (end.left + end.width / 2),
      dockY: -center - header / 2,
      dockScale: Math.min(1, (header * 0.68) / end.width),
      scale: end.width / start.width,
      midY,
      midScale: Math.min(0.8, ((gapBottom - gapTop) * 0.74) / start.width),
      length: Math.min(0.9 * innerHeight, 2 * midY, 2 * (travel - midY)),
    };
  }
  let path = measure();

  // Pivot around the settled About image, leaving the hero's transforms intact.
  function render() {
    const p = motion ? progress.value : Number(progress.value >= 0.5);
    // Track the viewport while the About copy scrolls, then pass through the gap.
    let y = p * path.travel;
    let turn: number;
    let scale: number;
    if (mobile) {
      turn = ease(clamp(0, 1, 1 - (path.travel - y) / (innerHeight * 0.42)));
      scale = interpolate(1, path.scale, turn);
    } else {
      const t = clamp(0, 1, 0.5 + (y - path.midY) / path.length);
      turn = cross(t);
      y += Math.sin(t * 2 * Math.PI) * path.length * 0.09;
      scale =
        t < 0.5
          ? interpolate(1, path.midScale, ease(t * 2))
          : interpolate(path.midScale, path.scale, ease(t * 2 - 1));
    }
    let x = path.x * turn;
    const offset = hold.value * path.holdDistance;
    y += offset;
    // On narrow screens the timeline takes the full width. Tuck the head into
    // the open space beside the logo before the first marker scrolls under it.
    if (mobile && offset > 0) {
      const dock = ease(Math.min(1, offset / Math.min(120, -path.dockY)));
      x += dock * path.dockX;
      y += dock * path.dockY;
      scale *= interpolate(1, path.dockScale, dock);
      origin.style.zIndex = "11";
    } else {
      origin.style.removeProperty("z-index");
    }
    const rotation = motion ? turn * 10 - Math.sin(turn * Math.PI) * 11 : 0;
    crossing.style.transformOrigin = path.origin;
    crossing.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg) scale(${scale})`;
  }

  const tween = gsap.to(progress, {
    value: 1,
    ease: "none",
    onUpdate: render,
    scrollTrigger: {
      trigger: journey,
      start: () => hero.offsetHeight,
      end: arrival,
      scrub: true,
      onUpdate: reset,
      onRefresh() {
        path = measure();
        render();
      },
    },
  });
  // Keep the arrival tween complete so pointer tilt remains enabled while held.
  if (motion) {
    gsap.to(hold, {
      value: 1,
      ease: "none",
      onUpdate: render,
      scrollTrigger: {
        start: arrival,
        end: () => arrival() + Math.max(1, measure().holdDistance),
        scrub: true,
      },
    });
  }
  if (motion && mobile) {
    gsap.fromTo(
      title,
      { opacity: 1 },
      {
        opacity: 0,
        scrollTrigger: { trigger: journey, start: "top 68%", end: "top 52%", scrub: true },
      },
    );
  }
  return {
    tween,
    clear() {
      origin.style.removeProperty("z-index");
      crossing.style.removeProperty("transform");
      crossing.style.removeProperty("transform-origin");
    },
  };
}
