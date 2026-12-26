"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const timeline = ref.current!;
    const markers = timeline.querySelectorAll<HTMLElement>(".milestone");
    const last = markers[markers.length - 1];
    const track = timeline.querySelector<HTMLElement>(".timeline-track")!;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // The track and the milestones cross the same viewport line, even when the text wraps.
      const threshold = "90%";
      function measureTrack() {
        const { top, height } = last.getBoundingClientRect();
        track.style.height = top + height / 2 - timeline.getBoundingClientRect().top + "px";
      }
      measureTrack();
      gsap
        .timeline({
          scrollTrigger: {
            trigger: timeline,
            start: "top " + threshold,
            endTrigger: last,
            end: "center " + threshold,
            scrub: true,
            invalidateOnRefresh: true,
            onRefreshInit: measureTrack,
          },
          defaults: { ease: "none" },
        })
        .fromTo(track.querySelector(".timeline-light"), { opacity: 0 }, { opacity: 1, duration: 0.01 }, 0)
        .fromTo(track.querySelector(".timeline-fill"), { scaleY: 0 }, { scaleY: 1 }, 0)
        .fromTo(
          track.querySelector(".timeline-light"),
          { y: 0 },
          { y: () => parseFloat(track.style.height) },
          0,
        );

      markers.forEach((marker) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: marker,
              start: "center " + threshold,
              end: "+=64",
              scrub: true,
            },
          })
          .from(marker.firstElementChild, { opacity: 0, duration: 0.08 })
          .from(
            marker.parentElement!.querySelectorAll("p, h3"),
            {
              opacity: 0,
              y: 12,
              duration: 0.5,
              stagger: 0.15,
              ease: "power2.out",
            },
            0,
          );
      });
      return () => track.style.removeProperty("height");
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={ref} className="timeline">
      <div className="timeline-track" aria-hidden>
        <span className="timeline-fill" />
        <span className="timeline-light" />
      </div>
      <ol>{children}</ol>
    </div>
  );
}
