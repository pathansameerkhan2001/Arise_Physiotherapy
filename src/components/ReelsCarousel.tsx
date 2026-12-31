"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent } from "react";
import type { Reel } from "@/lib/reels";
import { Icon } from "./Icon";

const SPEED = 36; // px per second

type Mode = "fit" | "slide" | "loop";

/**
 * Endless carousel without cloned cards: a card that leaves on the left is moved
 * to the end of the row. With too few reels to fill the screen that way, the row
 * slides between its ends instead, or stays centered if everything fits.
 */
export function ReelsCarousel({ reels }: { reels: Reel[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [mode, setMode] = useState<Mode>("slide");
  const [paused, setPaused] = useState(false);
  /** Input state shared with the animation loop. `glide` is distance still to travel. */
  const motion = useRef({
    offset: 0, glide: 0, step: 0, hover: false, focus: false, paused: false,
    pointer: null as number | null, x: 0, time: 0, velocity: 0, dragged: false,
  });

  useEffect(() => {
    const view = viewport.current;
    const list = track.current;
    if (!view || !list) return;
    const m = motion.current;
    const cards = [...list.children] as HTMLElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let total = 0;
    let end = 0;
    let loop = false;
    let frame = 0;
    let last = 0;

    const measure = () => {
      const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
      m.step = cards[0].offsetWidth + gap;
      width = view.clientWidth;
      total = m.step * cards.length;
      end = Math.max(0, total + gap - width);
      loop = total >= width + m.step;
      setMode(loop ? "loop" : end > 0 ? "slide" : "fit");
    };

    const paint = () => {
      m.offset = loop ? ((m.offset % total) + total) % total : Math.min(end, Math.max(0, m.offset));
      list.style.transform = `translate3d(${-m.offset}px,0,0)`;
      cards.forEach((card, i) => {
        const wrapped = loop && (i + 1) * m.step <= m.offset;
        const shift = wrapped ? `translateX(${total}px)` : "";
        if (card.style.transform !== shift) card.style.transform = shift;
        // Fetch covers shortly before they slide in.
        const left = i * m.step + (wrapped ? total : 0) - m.offset;
        const image = card.querySelector("img");
        if (image?.loading === "lazy" && left < width + m.step * 2) image.loading = "eager";
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const move = reduced.matches ? m.glide : m.glide * (1 - Math.exp(-7 * dt));
      m.glide = Math.abs(m.glide) < 0.5 ? 0 : m.glide - move;
      m.offset += move;
      const auto = loop && !reduced.matches && !m.hover && !m.focus && !m.paused && m.pointer === null && !m.glide;
      if (auto) m.offset += SPEED * dt;
      paint();
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      measure();
      paint();
    });
    resize.observe(view);

    // Only animate while the carousel is near the screen.
    const seen = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) return;
        last = performance.now();
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "300px 0px" },
    );
    seen.observe(view);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
    };
  }, [reels]);

  const nudge = (direction: 1 | -1) => {
    motion.current.glide += direction * motion.current.step;
  };

  const togglePaused = () => {
    motion.current.paused = !paused;
    setPaused(!paused);
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    Object.assign(motion.current, {
      pointer: event.pointerId, x: event.clientX, time: event.timeStamp, velocity: 0, dragged: false, glide: 0,
    });
  };

  const onPointerMove = (event: PointerEvent) => {
    const m = motion.current;
    if (m.pointer !== event.pointerId) return;
    const dx = event.clientX - m.x;
    if (!m.dragged) {
      if (Math.abs(dx) < 6) return;
      m.dragged = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    m.offset -= dx;
    m.velocity = -dx / Math.max(1, event.timeStamp - m.time);
    m.x = event.clientX;
    m.time = event.timeStamp;
  };

  const onPointerEnd = (event: PointerEvent) => {
    const m = motion.current;
    if (m.pointer !== event.pointerId) return;
    m.pointer = null;
    // Carry a flick on a little, unless the finger had stopped before lifting.
    if (m.dragged && event.timeStamp - m.time < 80) m.glide = m.velocity * 220;
  };

  const onClickCapture = (event: MouseEvent) => {
    if (motion.current.dragged && event.detail > 0) event.preventDefault();
  };

  const onFocus = (event: FocusEvent, index: number) => {
    if (!event.target.matches(":focus-visible")) return;
    const m = motion.current;
    const view = viewport.current;
    m.focus = true;
    if (!view) return;
    // Bring a card reached by keyboard fully into view.
    const box = event.currentTarget.getBoundingClientRect();
    if (box.left < 0 || box.right > view.clientWidth) m.glide = index * m.step - m.offset;
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label="ARISE Instagram reels" className="mt-8 lg:mt-12">
      <div
        ref={viewport}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") motion.current.hover = true;
        }}
        onPointerLeave={(event) => {
          motion.current.hover = false;
          if (!motion.current.dragged) onPointerEnd(event);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className="touch-pan-y overflow-clip pt-6 pb-12 select-none"
      >
        <ul
          ref={track}
          className={`flex gap-4 will-change-transform lg:gap-6 ${mode === "fit" ? "justify-center" : ""}`}
        >
          {reels.map(({ id, url, thumbnail, title }, index) => (
            <li
              key={id}
              onFocus={(event) => onFocus(event, index)}
              onBlur={() => {
                motion.current.focus = false;
              }}
              className="w-[60vw] max-w-60 shrink-0 lg:max-w-72"
            >
              <a
                href={url}
                target="_blank"
                rel="noopener"
                aria-label={`Watch on Instagram: ${title ?? `ARISE reel ${index + 1}`}`}
                className="group relative block aspect-[9/16] overflow-hidden rounded-3xl bg-navy text-white shadow-[0_6px_20px_rgb(16_40_74/0.18)] transition duration-500 ease-out hover:scale-104 hover:shadow-[0_18px_36px_rgb(16_40_74/0.28)] focus-visible:scale-104"
              >
                {thumbnail && (
                  <Image src={thumbnail} alt="" fill sizes="(min-width: 64rem) 288px, 240px" className="object-cover" />
                )}
                <span className="absolute inset-0 bg-navy/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-navy/80 transition-colors duration-300 group-hover:bg-orange">
                  <Icon name="reel" className="size-6" />
                </span>
                {title && (
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy via-navy/75 to-transparent p-5 pt-16 leading-snug font-bold">
                    <span className="line-clamp-2">{title}</span>
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {mode !== "fit" && (
        <div className="shell flex justify-end gap-2">
          {mode === "loop" && (
            <button type="button" onClick={togglePaused} aria-label={paused ? "Play carousel" : "Pause carousel"} className={`${control} motion-reduce:hidden`}>
              <Icon name={paused ? "right" : "pause"} />
            </button>
          )}
          <button type="button" onClick={() => nudge(-1)} aria-label="Previous reel" className={control}>
            <Icon name="back" />
          </button>
          <button type="button" onClick={() => nudge(1)} aria-label="Next reel" className={control}>
            <Icon name="arrow" />
          </button>
        </div>
      )}
    </div>
  );
}

const control =
  "grid size-12 place-items-center rounded-full border-2 border-navy transition-colors hover:border-orange hover:bg-orange hover:text-white";
