"use client";
import { useRef, type ReactNode } from "react";
import { Play, X } from "lucide-react";

export function VideoButton({
  src,
  title,
  poster,
  children,
}: {
  poster: string;
  src: string;
  title: string;
  children?: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  return (
    <>
      <button
        className={children ? "demo-cover" : "arrow-link"}
        aria-label={"Watch demo for " + title}
        onClick={() => {
          if (video.current && !video.current.src) {
            video.current.poster = poster;
            video.current.src = src;
          }
          dialog.current?.showModal();
          video.current?.play().catch(() => {
            /* Native controls remain available. */
          });
        }}
      >
        {children}
        <span className="demo-label">
          <Play size={17} /> Watch demo
        </span>
      </button>
      <dialog
        className="viewer"
        ref={dialog}
        data-lenis-prevent
        aria-label={title + " demonstration"}
        onClose={() => video.current?.pause()}
      >
        <div className="viewer-bar">
          <span className="mono">{title} / Demo</span>
          <button aria-label="Close video" className="round" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <video ref={video} controls playsInline preload="none" aria-label={title + " demonstration"} />
      </dialog>
    </>
  );
}
