"use client";

import { useEffect, useRef, type ReactNode } from "react";

const SPEED = 26; // px per second
const REST = 1600; // ms at each end, and after touching

/**
 * A scroll area that drifts down through its content, rests, and drifts back, so
 * the loop never jumps and nothing is duplicated. It is a normal scroll container:
 * wheel, trackpad, touch, keyboard and scrollbar all work.
 */
export function AutoScroll({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const on = (type: string, run: (event: PointerEvent & FocusEvent) => void) =>
      box.addEventListener(type, run as EventListener, { signal: events.signal, passive: true });
    let hover = false;
    let focus = false;
    let touching = false;
    let direction = 1;
    let position = 0;
    let velocity = 0;
    let restUntil = 0;
    let last = 0;
    let frame = 0;

    on("pointerenter", (event) => { if (event.pointerType === "mouse") hover = true; });
    on("pointerleave", () => { hover = false; });
    on("focusin", (event) => { focus = (event.target as Element).matches(":focus-visible"); });
    on("focusout", () => { focus = false; });
    on("touchstart", () => { touching = true; });
    for (const type of ["touchend", "touchcancel"])
      on(type, () => {
        touching = false;
        restUntil = performance.now() + REST;
      });

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // Continue from wherever the visitor scrolled to.
      if (Math.abs(box.scrollTop - position) > 2) {
        position = box.scrollTop;
        if (!hover) restUntil = now + REST;
      }
      const end = box.scrollHeight - box.clientHeight;
      if (reduced.matches || hover || focus || touching || now < restUntil || end < 2) {
        velocity = 0;
        return;
      }
      // Ease in after a pause and ease out near either end.
      const left = direction > 0 ? end - position : position;
      velocity = Math.min(velocity + SPEED * 1.5 * dt, SPEED, 4 + left);
      position = Math.min(end, Math.max(0, position + direction * velocity * dt));
      box.scrollTop = position;
      if (left < 0.5) {
        direction = -direction;
        restUntil = now + REST;
      }
    };

    // Runs only while the feed is on screen.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    seen.observe(box);

    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      events.abort();
    };
  }, []);

  return (
    <div ref={ref} role="region" aria-label={label} tabIndex={0} className={`feed-scroll overflow-x-hidden overflow-y-auto ${className}`}>
      {children}
    </div>
  );
}
