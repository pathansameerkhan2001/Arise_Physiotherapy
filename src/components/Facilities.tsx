"use client";

import Image from "next/image";
import { useState } from "react";
import { gallery } from "@/lib/site";
import { Icon } from "./Icon";
import { Modal } from "./Modal";
import { SectionHeading } from "./SectionHeading";

const shapes = {
  large: { span: "col-span-2 row-span-2", sizes: "(min-width: 64rem) 50vw, 100vw" },
  tall: { span: "row-span-2", sizes: "(min-width: 64rem) 25vw, 50vw" },
  small: { span: "", sizes: "(min-width: 64rem) 25vw, 50vw" },
};

export function Facilities() {
  const [index, setIndex] = useState<number | null>(null);
  const item = index === null ? null : gallery[index];
  const step = (by: number) =>
    setIndex((current) => (current === null ? null : (current + by + gallery.length) % gallery.length));

  return (
    <section id="facilities" className="relative bg-navy pt-28 pb-24 text-white lg:pt-44 lg:pb-36">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -top-px h-14 w-full lg:h-28"
        aria-hidden="true"
      >
        <path className="fill-orange" d="M0 0H1440V20C1100 130 520 140 0 34Z" />
        <path className="fill-mist" d="M0 0H1440V0C1100 108 520 116 0 14Z" />
      </svg>
      <div className="shell">
        <SectionHeading light title="Our Facilities" intro="The rooms and equipment at our Kadapa center. Select a photo to enlarge it." />
        <ul className="mt-10 grid auto-rows-[31vw] grid-flow-dense grid-cols-2 gap-2.5 sm:gap-4 lg:mt-14 lg:auto-rows-[clamp(11rem,15vw,15.5rem)] lg:grid-cols-4">
          {gallery.map(({ title, src, alt, position, shape }, i) => (
            <li key={title} className={shapes[shape].span}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Enlarge photo: ${title}`}
                className="group relative block size-full overflow-hidden rounded-2xl text-left lg:rounded-3xl"
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  placeholder="blur"
                  sizes={shapes[shape].sizes}
                  style={{ objectPosition: position }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-navy via-navy/75 to-transparent p-3 pt-10 text-sm leading-tight font-bold sm:text-base lg:p-5 lg:pt-14 lg:text-lg">
                  {title}
                  <Icon name="expand" className="hidden size-5 text-white transition-transform duration-300 group-hover:scale-125 sm:block" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {item && (
        <Modal
          label={item.title}
          onClose={() => setIndex(null)}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
          }}
          className="bg-navy text-white"
        >
          <Image
            key={item.title}
            src={item.src}
            alt={item.alt}
            placeholder="blur"
            quality={85}
            sizes="(min-width: 64rem) 1100px, 100vw"
            className="block h-auto max-h-[calc(100dvh-7.5rem)] w-auto max-w-full"
          />
          <div className="flex items-center justify-between gap-3 p-3 pl-5">
            <p aria-live="polite" className="font-bold sm:text-lg">
              {item.title}
            </p>
            <div className="flex shrink-0 gap-2">
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full bg-white/15 hover:bg-orange">
                <Icon name="left" />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} className="grid size-12 place-items-center rounded-full bg-white/15 hover:bg-orange">
                <Icon name="right" />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
