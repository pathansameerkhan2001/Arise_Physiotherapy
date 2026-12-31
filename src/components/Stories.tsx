import Image from "next/image";
import treadmill from "@/images/treadmill.jpg";
import { stories, whatsapp } from "@/lib/site";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

export function Stories() {
  return (
    <section id="stories" className="relative bg-mist pt-24 pb-16 lg:pt-36 lg:pb-24">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -top-px h-12 w-full lg:h-24"
        aria-hidden="true"
      >
        <path className="fill-orange" d="M0 0H1440V30C1000 -20 560 150 0 74Z" />
        <path className="fill-navy" d="M0 0H1440V14C1000 -36 560 132 0 56Z" />
      </svg>
      <div className="shell">
        <SectionHeading title="Patient Stories" intro="Shared only with the permission of our patients and their families" />

        {stories.length > 0 && (
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stories.map(({ quote, name }) => (
              <li key={quote} className="reveal">
                <figure className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-[0_4px_18px_rgb(16_40_74/0.13)]">
                  <blockquote className="flex-1 text-lg leading-relaxed">“{quote}”</blockquote>
                  <figcaption className="mt-6 border-t-[3px] border-orange pt-4 font-bold">{name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}

        <div className="reveal relative mt-10 grid overflow-hidden rounded-[2rem] bg-orange lg:mt-14 lg:grid-cols-[1.15fr_1fr]">
          <div className="relative z-10 px-6 py-12 sm:px-10 lg:py-20 lg:pl-16">
            <h3 className="display text-[clamp(2.6rem,5.4vw,5rem)] text-white">We help you move forward.</h3>
            <p className="mt-8 max-w-md text-lg leading-relaxed font-medium">
              Have you or your child had therapy at ARISE? We would love to hear about it. Nothing you send is
              published without your written permission.
            </p>
            <a
              href={whatsapp("Hello ARISE, I would like to share my experience.")}
              target="_blank"
              rel="noopener"
              className="btn mt-7 bg-navy text-white hover:bg-white hover:text-navy"
            >
              <Icon name="chat" />
              Share your story
            </a>
          </div>
          <div className="relative min-h-80 lg:min-h-0">
            <Image
              src={treadmill}
              alt="Treadmill and climbing ladder beside the colorful children's mat at ARISE"
              fill
              placeholder="blur"
              sizes="(min-width: 64rem) 46vw, 100vw"
              className="object-cover object-[50%_35%]"
            />
            <svg
              viewBox="0 0 100 400"
              preserveAspectRatio="none"
              className="absolute inset-y-0 -left-px hidden h-full w-32 lg:block"
              aria-hidden="true"
            >
              <path fill="#fff" d="M0 0H100C40 90 16 150 22 220C28 300 60 350 84 400H0Z" />
              <path className="fill-orange" d="M0 0H90C30 90 6 150 12 220C18 300 50 350 74 400H0Z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
