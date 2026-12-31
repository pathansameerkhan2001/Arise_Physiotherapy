import Image from "next/image";
import { team } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export function Team() {
  return (
    <section id="team" className="bg-mist py-16 lg:py-24">
      <div className="shell">
        <SectionHeading title="Meet Our Team" intro="The physiotherapists you will meet at ARISE" />
        <ul className="mt-10 grid gap-7 md:grid-cols-2 lg:mt-14 lg:gap-10">
          {team.map(({ name, role, photo }, index) => (
            <li key={name} className={`reveal ${index % 2 ? "lg:mt-20" : "lg:mb-20"}`}>
              <article className="group overflow-hidden rounded-[2rem] bg-orange text-white shadow-[0_12px_34px_rgb(16_40_74/0.16)]">
                <div className="px-7 pt-8 pb-5 lg:px-10 lg:pt-10">
                  <h3 className="display text-5xl transition-transform duration-500 ease-out group-hover:translate-x-2 lg:text-6xl xl:text-7xl">
                    {name}
                  </h3>
                  <p className="mt-2 text-2xl font-bold">{role}</p>
                </div>
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    quality={85}
                    sizes="(min-width: 48rem) 48vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                  />
                  <svg
                    viewBox="0 0 600 80"
                    preserveAspectRatio="none"
                    className="absolute inset-x-0 -top-px h-[17%] w-full"
                    aria-hidden="true"
                  >
                    <path fill="#fff" d="M0 0H600V46C480 16 300 74 160 76C90 78 40 66 0 50Z" />
                    <path className="fill-orange" d="M0 0H600V38C480 8 300 66 160 68C90 70 40 58 0 42Z" />
                  </svg>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
