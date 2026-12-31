"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { services, whatsapp, type Service } from "@/lib/site";
import { SELECT_SERVICE } from "./BookingForm";
import { Icon } from "./Icon";
import { Modal } from "./Modal";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  const track = useRef<HTMLUListElement>(null);
  const [detail, setDetail] = useState<Service | null>(null);

  const slide = (direction: 1 | -1) => {
    const list = track.current;
    const card = list?.firstElementChild;
    if (list && card) list.scrollBy({ left: direction * (card.clientWidth + 16) * 2, behavior: "smooth" });
  };

  const book = (service: Service) => {
    window.dispatchEvent(new CustomEvent(SELECT_SERVICE, { detail: service.title }));
    setDetail(null);
  };

  return (
    <section id="services" className="overflow-hidden py-16 lg:pt-16 lg:pb-20">
      <div className="shell">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading title="Our Services" intro="A complete range of rehabilitation & child development services" />
          <div className="hidden gap-2 md:flex nav:hidden">
            {([-1, 1] as const).map((direction) => (
              <button
                key={direction}
                type="button"
                aria-label={direction < 0 ? "Previous services" : "More services"}
                onClick={() => slide(direction)}
                className="grid size-12 place-items-center rounded-full border-2 border-navy transition-colors hover:bg-navy hover:text-white"
              >
                <Icon name={direction < 0 ? "left" : "right"} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul
        ref={track}
        className="shell mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto pt-2 pb-6 [scrollbar-width:none] md:scroll-px-8 nav:grid nav:grid-cols-7 nav:gap-3.5 nav:overflow-visible"
      >
        {services.map((service) => (
          <li key={service.title} className="w-[74vw] max-w-72 shrink-0 snap-start nav:w-auto nav:max-w-none">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_18px_rgb(16_40_74/0.13)] transition duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_18px_36px_rgb(16_40_74/0.2)]">
              <div className="relative aspect-[4/3] overflow-hidden nav:aspect-[8/7]">
                <Image
                  src={service.photo.src}
                  alt={service.photo.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 86rem) 14vw, 288px"
                  style={{ objectPosition: service.photo.position }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-107"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 nav:p-3.5 2xl:p-4">
                <h3 className="flex min-h-13 items-center nav:min-h-16 gap-2.5 text-lg leading-tight font-bold nav:gap-2 nav:text-[0.95rem] 2xl:text-[1.05rem]">
                  <Icon name={service.icon} className="size-9 text-orange nav:size-7 2xl:size-8" />
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 leading-snug text-navy/85 nav:text-[0.95rem]">{service.description}</p>
                <button
                  type="button"
                  onClick={() => setDetail(service)}
                  aria-label={`Learn more about ${service.title}`}
                  className="mt-5 inline-flex items-center gap-2 self-start border-b-[3px] border-orange pb-1 font-bold after:absolute after:inset-0"
                >
                  Learn More
                  <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {detail && (
        <Modal label={detail.title} onClose={() => setDetail(null)} className="w-full overflow-y-auto bg-white text-navy sm:w-[52rem]">
          <div className="grid sm:grid-cols-2">
            <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-112">
              <Image
                src={detail.photo.src}
                alt={detail.photo.alt}
                fill
                sizes="(min-width: 40rem) 416px, 100vw"
                style={{ objectPosition: detail.photo.position }}
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-9 sm:pt-16">
              <Icon name={detail.icon} className="size-12 text-orange" />
              <h3 className="display mt-4 text-3xl">{detail.title}</h3>
              <p className="mt-4 text-lg leading-relaxed">{detail.description}</p>
              <div className="mt-7 flex flex-col gap-3">
                <a href="#book" onClick={() => book(detail)} className="btn bg-orange text-white hover:bg-navy">
                  <Icon name="calendar" />
                  Book this service
                </a>
                <a
                  href={whatsapp(`Hello ARISE, I would like to know more about ${detail.title}.`)}
                  target="_blank"
                  rel="noopener"
                  className="btn border-2 border-navy hover:bg-navy hover:text-white"
                >
                  <Icon name="chat" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
