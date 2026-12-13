"use client";

import { useEffect, useRef } from "react";

/** The full-screen rain video behind every page. */
export function Background() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    // React does not write `muted` into static HTML, and browsers only autoplay muted video
    el.muted = true;
    // with data saver on, the still frame stays
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    // plays even with the system's reduced-motion setting on: it is the point of the design
    el.src = window.innerWidth <= 900 ? "/video/rain-720.mp4" : "/video/rain-1080.mp4";
    el.play().catch(() => {
      // autoplay refused: the poster stays
    });
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <video ref={video} loop muted playsInline disablePictureInPicture tabIndex={-1} />
    </div>
  );
}
