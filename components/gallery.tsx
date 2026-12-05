"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
import { showcase } from "@/lib/content";

/** The work grid. Clicking a piece opens it full size; arrow keys move between pieces. */
export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const work = showcase[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (by: number) => setIndex((i) => (i + by + showcase.length) % showcase.length);

  return (
    <>
      <ul className="gallery">
        {showcase.map((item, i) => (
          <li key={item.src} className={`work ${item.layout}`} style={{ "--i": i } as React.CSSProperties}>
            <button type="button" onClick={() => open(i)} aria-label={`View ${item.title} full size`}>
              <span className="frame">
                <img
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  alt={item.description}
                  loading={i < 2 ? "eager" : "lazy"}
                />
                <span className="zoom" aria-hidden="true">
                  <Maximize2 />
                </span>
              </span>
              <span className="caption">
                <span>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </span>
                <em>{item.tag}</em>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label={work.title}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        // a click on the dimmed area around the picture closes it
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <figure>
          <img src={work.src} width={work.width} height={work.height} alt={work.description} />
          <figcaption>
            <span>
              <strong>{work.title}</strong>
              <span>{work.description}</span>
            </span>
            <span className="controls">
              <button type="button" onClick={() => step(-1)} aria-label="Previous piece">
                <ChevronLeft />
              </button>
              <span className="count">
                {index + 1} / {showcase.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Next piece">
                <ChevronRight />
              </button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close">
                <X />
              </button>
            </span>
          </figcaption>
        </figure>
      </dialog>
    </>
  );
}
