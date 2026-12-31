import Image from "next/image";
import { team } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export function Team() {
  return (
    <section id="team" className="bg-mist py-16 lg:py-24">
      <div className="shell">
        <SectionHeading title="Meet Our Team" intro="The physiotherapists you will meet at ARISE" />
        <ul className="mx-auto mt-12 grid max-w-5xl justify-items-center gap-12 min-[30rem]:grid-cols-2 min-[30rem]:gap-6 lg:mt-16 lg:gap-16">
          {team.map(({ name, role, photo }) => (
            <li key={name} className="reveal group w-full max-w-72 text-center lg:max-w-96">
              <div className="relative aspect-square overflow-hidden rounded-[50%] border-[6px] border-white shadow-[0_18px_44px_rgb(16_40_74/0.18)] ring-2 ring-orange transition duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_26px_54px_rgb(16_40_74/0.26)]">
                {/* The photo files have an orange wave along the top edge. Sizing up from the bottom leaves it outside the frame. */}
                <div className="absolute bottom-0 left-1/2 size-[113%] -translate-x-1/2">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={85}
                    sizes="(min-width: 64rem) 650px, 490px"
                    style={{ objectPosition: photo.position }}
                    className="origin-bottom object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                  />
                </div>
              </div>
              <h3 className="display mt-7 text-3xl lg:text-5xl">{name}</h3>
              <p className="mt-2 text-lg font-semibold text-navy/80 lg:text-xl">{role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
