"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journeyTransition } from "./JourneyTransition";

function animateAvatar(origin: HTMLElement, motion: boolean, mobile: boolean) {
  const hero = origin.closest("section")!;
  const about = document.getElementById("about")!;
  const journey = document.getElementById("journey")!;
  const target = about.querySelector<HTMLElement>(".about-avatar-slot")!;
  const flight = origin.querySelector<HTMLElement>(".avatar-flight")!;
  const image = origin.querySelector("img")!;

  function reset() {
    image.style.removeProperty("transform");
  }

  function tilt(event: PointerEvent) {
    const progress = timeline.progress();
    const next = crossing.tween.progress();
    if ((progress > 0 && progress < 1) || (next > 0 && next < 1)) return;
    const section = progress === 0 ? hero : next === 1 ? journey : about;
    if (event.currentTarget !== section) return;
    const bounds = section.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    image.style.transform = `perspective(900px) rotateX(${-y * 12}deg) rotateY(${x * 16}deg) rotateZ(${x * 3}deg)`;
  }

  // Measure stationary boxes, never the moving or floating image.
  function distance(axis: "x" | "y") {
    const start = origin.getBoundingClientRect();
    const end = target.getBoundingClientRect();
    const size = axis === "x" ? "width" : "height";
    return end[axis] - start[axis] + (end[size] - start[size]) / 2;
  }

  const timeline = gsap.timeline({
    defaults: { duration: 1, ease: "none" },
    scrollTrigger: {
      trigger: about,
      start: 0,
      end: () => hero.offsetHeight,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: reset,
    },
  });

  // Reduced motion switches the same image between static layouts without travel.
  const swap = (progress: number) => (progress < 0.5 ? 0 : 1);
  timeline.fromTo(
    flight,
    { x: 0 },
    {
      x: () => distance("x"),
      ease: motion ? "sine.out" : swap,
    },
    0,
  );
  timeline.fromTo(
    flight,
    { y: 0, scale: 1 },
    {
      y: () => distance("y"),
      scale: () => target.getBoundingClientRect().width / origin.getBoundingClientRect().width,
      ease: motion ? "none" : swap,
    },
    0,
  );
  const crossing = journeyTransition(origin, about, journey, motion, mobile, reset);
  if (!motion) return crossing.clear;

  timeline
    .fromTo(flight, { rotation: 0 }, { rotation: 11, duration: 0.45, ease: "sine.inOut" }, 0)
    .to(flight, { rotation: -5, duration: 0.55, ease: "sine.inOut" }, 0.45)
    .fromTo(
      hero.querySelectorAll(".hero-role, .hero-name, .hero-greeting"),
      { autoAlpha: 1 },
      { autoAlpha: 0, duration: 0.12, ease: "power1.out" },
      0,
    )
    .fromTo(hero.querySelector(".hero-foot"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.15 }, 0.12);

  about.querySelectorAll("p").forEach((paragraph) => {
    gsap.from(paragraph, {
      opacity: 0,
      y: 20,
      ease: "power1.out",
      scrollTrigger: { trigger: paragraph, start: "top bottom", end: "top 85%", scrub: true },
    });
  });

  for (const section of [hero, about, journey]) {
    section.addEventListener("pointermove", tilt);
    section.addEventListener("pointerdown", tilt);
    section.addEventListener("pointerleave", reset);
    section.addEventListener("pointercancel", reset);
  }
  window.addEventListener("blur", reset);
  return () => {
    crossing.clear();
    reset();
    for (const section of [hero, about, journey]) {
      section.removeEventListener("pointermove", tilt);
      section.removeEventListener("pointerdown", tilt);
      section.removeEventListener("pointerleave", reset);
      section.removeEventListener("pointercancel", reset);
    }
    window.removeEventListener("blur", reset);
  };
}

export function HeroAvatar() {
  const avatar = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      {
        mobile: "(max-width: 720px)",
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => animateAvatar(avatar.current!, context.conditions!.motion, context.conditions!.mobile),
    );
    return () => media.revert();
  }, []);

  return (
    <span className="hero-avatar" ref={avatar}>
      <span className="avatar-crossing">
        <span className="avatar-flight">
          <span className="avatar-entrance">
            <svg aria-hidden viewBox="0 0 80 70" fill="currentColor">
              <path d="M10 13Q15 7 22 14L49 46Q51 53 45 50L12 24Q5 18 10 13ZM59 3Q67-1 68 8L69 35Q67 41 63 36L56 12Q54 6 59 3ZM1 54Q3 48 10 50L34 60Q39 64 33 66L5 62Q-1 60 1 54Z" />
            </svg>
            <picture>
              <source srcSet="/images/nikil-avatar.webp" type="image/webp" />
              <Image
                src="/images/nikil-avatar.png"
                width={1293}
                height={1216}
                alt="Cartoon portrait of Nikil S Suvarna"
                loading="eager"
                fetchPriority="high"
                draggable={false}
              />
            </picture>
          </span>
        </span>
      </span>
    </span>
  );
}
