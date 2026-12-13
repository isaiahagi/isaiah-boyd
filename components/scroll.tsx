"use client";

import { useEffect, useRef } from "react";

const DASHES = 22;
/** How quickly the page catches up with where it is heading. Lower is floatier. */
const EASE = 9;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const limit = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

/** True when something between the pointer and the page can scroll this way by itself. */
function scrollsInside(node: EventTarget | null, delta: number) {
  for (let el = node instanceof HTMLElement ? node : null; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1) continue;
    if (!/(auto|scroll)/.test(getComputedStyle(el).overflowY)) continue;
    if (delta < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
  }
  return false;
}

/**
 * Eased scrolling for the mouse wheel, keyboard and section links, plus the dashed indicator that replaces
 * the browser's scrollbar. Touch screens keep their own momentum scrolling. It stays on with the system's
 * reduced-motion setting, because Windows reports that whenever "animation effects" are off.
 */
export function SmoothScroll() {
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = rail.current;
    if (!bar) return;
    const dashes = Array.from(bar.children) as HTMLElement[];

    let target = window.scrollY;
    let current = target;
    let written = target;
    let frame = 0;
    let last = 0;
    let shown = -1; // where the indicator is drawn, 0 to 1
    let paintFrame = 0;
    let hideTimer = 0;
    let dragging = false;
    let hovering = false;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const step = (now: number) => {
      // something else moved the page (find, focus): let it win
      if (Math.abs(window.scrollY - written) > 3) {
        frame = 0;
        return;
      }
      const dt = clamp((now - last) / 1000, 0, 0.05);
      last = now;
      current += (target - current) * (1 - Math.exp(-EASE * dt));
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo(0, current);
      written = window.scrollY;
      frame = current === target ? 0 : requestAnimationFrame(step);
    };

    const glide = (to: number) => {
      if (!frame) current = written = window.scrollY;
      target = clamp(to, 0, limit());
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    };

    const from = () => (frame ? target : window.scrollY);

    const wheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.shiftKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || scrollsInside(event.target, event.deltaY)) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? window.innerHeight : 1;
      glide(from() + event.deltaY * unit);
    };

    const key = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      if ((event.target as HTMLElement).closest("input, textarea, select, button, [contenteditable]")) return;
      const page = window.innerHeight * 0.85;
      const move: Record<string, number> = {
        ArrowDown: from() + 90,
        ArrowUp: from() - 90,
        PageDown: from() + page,
        PageUp: from() - page,
        " ": from() + (event.shiftKey ? -page : page),
        Home: 0,
        End: limit(),
      };
      if (!(event.key in move)) return;
      event.preventDefault();
      glide(move[event.key]);
    };

    // links to a section of the page being viewed
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const link = (event.target as HTMLElement).closest("a");
      if (!link?.hash || link.pathname !== location.pathname || link.host !== location.host) return;
      const section = document.getElementById(link.hash.slice(1));
      if (!section) return;
      event.preventDefault();
      history.pushState(history.state, "", link.hash);
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
      const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      glide(section.getBoundingClientRect().top + window.scrollY - margin);
    };

    /* the dashes */

    const paint = () => {
      const max = limit();
      const goal = max ? clamp(window.scrollY / max, 0, 1) : 0;
      shown = shown < 0 ? goal : shown + (goal - shown) * 0.2;
      if (Math.abs(goal - shown) < 0.002) shown = goal;
      dashes.forEach((dash, i) => {
        const distance = i - shown * (DASHES - 1);
        const near = Math.exp(-(distance * distance) / 5);
        dash.style.transform = `scaleX(${0.4 + 0.6 * near})`;
        dash.style.opacity = String(0.3 + 0.7 * near);
      });
      paintFrame = shown === goal ? 0 : requestAnimationFrame(paint);
    };

    const show = () => {
      bar.toggleAttribute("data-empty", limit() < 8);
      bar.setAttribute("data-on", "");
      clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        if (!dragging && !hovering) bar.removeAttribute("data-on");
      }, 1200);
      if (!paintFrame) paintFrame = requestAnimationFrame(paint);
    };

    const drag = (event: PointerEvent) => {
      const box = bar.getBoundingClientRect();
      glide(clamp((event.clientY - box.top) / box.height, 0, 1) * limit());
    };
    const down = (event: PointerEvent) => {
      dragging = true;
      bar.setPointerCapture(event.pointerId);
      drag(event);
      event.preventDefault();
    };
    const moveBar = (event: PointerEvent) => {
      if (dragging) drag(event);
    };
    const up = () => {
      dragging = false;
      show();
    };
    const enter = () => {
      hovering = true;
      show();
    };
    const leave = () => {
      hovering = false;
      show();
    };

    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", key);
    document.addEventListener("click", click);
    window.addEventListener("scroll", show, { passive: true });
    window.addEventListener("resize", show);
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("popstate", stop);
    bar.addEventListener("pointerdown", down);
    bar.addEventListener("pointermove", moveBar);
    bar.addEventListener("pointerup", up);
    bar.addEventListener("pointercancel", up);
    bar.addEventListener("pointerenter", enter);
    bar.addEventListener("pointerleave", leave);
    const resize = new ResizeObserver(show);
    resize.observe(document.body);

    return () => {
      stop();
      cancelAnimationFrame(paintFrame);
      clearTimeout(hideTimer);
      resize.disconnect();
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
      document.removeEventListener("click", click);
      window.removeEventListener("scroll", show);
      window.removeEventListener("resize", show);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("popstate", stop);
      bar.removeEventListener("pointerdown", down);
      bar.removeEventListener("pointermove", moveBar);
      bar.removeEventListener("pointerup", up);
      bar.removeEventListener("pointercancel", up);
      bar.removeEventListener("pointerenter", enter);
      bar.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={rail} className="rail" aria-hidden="true">
      {Array.from({ length: DASHES }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}
