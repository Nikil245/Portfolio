"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// React Bits AnimatedContent adapted to enhance server-rendered sections.
// Register triggers only after the animation chunks arrive.
export function Scroll() {
  const path = usePathname();
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]).then(
      ([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
          const lenis = new Lenis({
            autoRaf: true,
            lerp: 0.145,
            smoothWheel: true,
            anchors: false,
            stopInertiaOnNavigate: true,
          });
          lenis.on("scroll", ScrollTrigger.update);
          // Use the actual document position even when a previous scroll is settling.
          function navigate(e: MouseEvent) {
            if (
              e.defaultPrevented ||
              e.metaKey ||
              e.ctrlKey ||
              e.shiftKey ||
              e.altKey ||
              e.button !== 0 ||
              !(e.target instanceof Element)
            )
              return;
            const link = e.target.closest<HTMLAnchorElement>('a[href^="#"],a[href^="/#"]');
            if (!link || link.target || link.pathname !== location.pathname || !link.hash) return;
            const target = document.getElementById(link.hash.slice(1));
            if (!target) return;
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.scrollY;
            const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
            if (location.hash !== link.hash) history.pushState(null, "", link.hash);
            lenis.scrollTo(Math.max(0, top - padding), {
              onComplete: () => {
                target.setAttribute("tabindex", "-1");
                target.focus({ preventScroll: true });
              },
            });
          }
          document.addEventListener("click", navigate);
          const credentials = document.querySelector(".credentials");
          if (credentials) {
            gsap.from(credentials.children, {
              opacity: 0,
              y: 14,
              duration: 0.5,
              stagger: 0.075,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: credentials, start: "top 95%", once: true },
            });
          }
          document.querySelectorAll<HTMLElement>("[data-enter]").forEach((el) => {
            if (el.getBoundingClientRect().top < innerHeight) return;
            gsap.from(el, {
              y: el.matches(".preview") ? 42 : 24,
              opacity: el.matches(".preview") ? 0.5 : 0.85,
              duration: 0.68,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: el, start: "top 96%", once: true },
            });
          });
          return () => {
            document.removeEventListener("click", navigate);
            lenis.destroy();
          };
        });
        cleanup = () => media.revert();
      },
    );
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [path]);
  return null;
}
