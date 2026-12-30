"use client";

import { useEffect, useRef, useState } from "react";
import { work } from "@/lib/content";

/** One player, with a thumbnail for every piece under it. Clips are silent and loop. */
export function Work() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const piece = work[index];

  // the clip runs only while the player is on screen and the visitor has not paused it
  useEffect(() => {
    const sync = () => {
      const el = video.current;
      if (!el) return;
      // React does not write `muted` into static HTML, and browsers only autoplay muted video
      el.muted = true;
      if (visible.current && !paused) el.play().catch(() => {}); // autoplay refused: the poster stays
      else el.pause();
    };
    sync();
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        sync();
      },
      { threshold: 0.3 },
    );
    if (player.current) observer.observe(player.current);
    return () => observer.disconnect();
  }, [index, paused]);

  const pick = (next: number) => {
    setIndex(next);
    setPaused(false);
    // on a phone the lower thumbnails are below the player, so bring it back into view
    const top = player.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) player.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (document.fullscreenEnabled) {
      player.current?.requestFullscreen().catch(() => {});
    } else {
      // iPhones only allow full screen on the video itself
      (video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null)?.webkitEnterFullscreen?.();
    }
  };

  return (
    <>
      <div className="player" ref={player} style={{ background: piece.backdrop }}>
        {piece.video ? (
          <video key={piece.video} ref={video} src={piece.video} poster={piece.image} muted loop playsInline preload="none" aria-label={piece.note} />
        ) : (
          <img key={piece.image} src={piece.image} alt={piece.note} data-whole={piece.backdrop ? "" : undefined} />
        )}
        <div className="controls">
          {piece.video && (
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play" : "Pause"}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {paused ? <path d="M8 5.2v13.6L19 12 8 5.2Z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
              </svg>
            </button>
          )}
          <button type="button" onClick={toggleFullscreen} aria-label="Full screen">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
            </svg>
          </button>
        </div>
      </div>

      <div className="now" aria-live="polite">
        <h2>{piece.title}</h2>
        <p>{piece.note}</p>
      </div>

      <ul className="thumbs">
        {work.map((item, i) => (
          <li key={item.title}>
            <button type="button" aria-pressed={i === index} onClick={() => pick(i)}>
              <img src={`/work/thumbs/${item.thumb}.webp`} width={400} height={225} alt="" loading="lazy" />
              {item.title}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
