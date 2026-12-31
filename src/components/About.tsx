import Image from "next/image";
import branding from "@/images/reception-branding.jpg";
import { site } from "@/lib/site";
import { Icon } from "./Icon";

const focus = [
  {
    title: "Movement and recovery",
    text: "Physiotherapy, women's health physiotherapy, and AI & VR-based rehabilitation.",
    icon: "run",
  },
  {
    title: "Child development",
    text: "Pediatric physiotherapy, with speech, occupational and behavioral therapy.",
    icon: "children",
  },
] as const;

export function About() {
  return (
    <section id="about" className="overflow-hidden py-20 lg:py-32">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <figure className="reveal">
          <Image
            src={branding}
            alt="ARISE-branded reception with a curved marble and wood desk and the illuminated ARISE logo"
            placeholder="blur"
            quality={85}
            sizes="(min-width: 64rem) 50vw, 100vw"
            className="h-auto w-full rounded-3xl shadow-[0_18px_44px_rgb(16_40_74/0.14)]"
          />
          <figcaption className="mt-6 border-l-[3px] border-orange pl-5 text-lg font-semibold italic">
            “We move the bone, you heal the body.”
          </figcaption>
        </figure>

        <div className="reveal">
          <h2 className="display text-[clamp(2.4rem,4.2vw,4rem)]">
            More Than Treatment. <span className="block text-orange">A Better Tomorrow.</span>
          </h2>
          <p className="mt-7 max-w-[36rem] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            {site.name} provides physiotherapy, rehabilitation and child development services in Kadapa. Adults
            working on their movement and children building new skills are welcome under the same roof.
          </p>
          <ul className="mt-9 grid gap-7 sm:grid-cols-2">
            {focus.map(({ title, text, icon }) => (
              <li key={title} className="border-t border-navy/20 pt-6">
                <Icon name={icon} className="size-10 text-orange" />
                <h3 className="mt-3 text-xl font-bold">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-navy/85">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
