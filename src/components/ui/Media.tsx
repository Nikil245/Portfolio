"use client";
import { useRef } from "react";
import { Play, X } from "lucide-react";

export function VideoButton({ src, title, poster }: { poster: string; src: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  return (
    <>
      <button
        className="arrow-link"
        onClick={() => {
          if (video.current) video.current.poster = poster;
          dialog.current?.showModal();
          video.current?.play().catch(() => {
            /* Native controls remain available. */
          });
        }}
      >
        <Play size={17} /> Watch demo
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
        <video
          ref={video}
          controls
          playsInline
          preload="none"
          src={src}
          aria-label={title + " demonstration"}
        />
      </dialog>
    </>
  );
}
