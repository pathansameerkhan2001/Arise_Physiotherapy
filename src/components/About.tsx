import Image from "next/image";
import entrance from "@/images/entrance.jpg";
import branding from "@/images/reception-branding.jpg";
import signboard from "@/images/signboard.jpg";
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
    <section id="about" className="overflow-hidden py-16 lg:py-28">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="reveal relative py-8">
          <div className="absolute inset-y-0 -left-[50vw] w-[calc(50vw+58%)] rounded-r-[8rem] bg-orange" aria-hidden="true" />
          <Image
            src={branding}
            alt="ARISE-branded reception with a curved marble and wood desk and the illuminated ARISE logo"
            placeholder="blur"
            quality={85}
            sizes="(min-width: 64rem) 48vw, 100vw"
            className="relative h-auto w-full rounded-[2rem] rounded-tl-[6rem] shadow-xl"
          />
          <div className="relative mt-4 grid grid-cols-[1.7fr_1fr] gap-4">
            <div className="flex flex-col gap-4">
              <Image
                src={signboard}
                alt="Illuminated signboard reading ARISE Physiotherapy & Child Development Center"
                placeholder="blur"
                sizes="(min-width: 64rem) 30vw, 62vw"
                className="h-auto w-full rounded-2xl"
              />
              <figure className="flex flex-1 flex-col justify-center rounded-2xl rounded-bl-[4rem] bg-navy p-5 pl-8 text-white sm:p-8 sm:pl-12">
                <blockquote className="display text-xl leading-tight sm:text-3xl">
                  “We move the bone, you heal the body.”
                </blockquote>
                <figcaption className="mt-3 text-white/85">Framed on the wall of our clinic</figcaption>
              </figure>
            </div>
            <div className="relative min-h-56 overflow-hidden rounded-2xl rounded-br-[4rem] sm:min-h-72">
              <Image
                src={entrance}
                alt="The entrance to ARISE, with plants on both sides of the door"
                fill
                placeholder="blur"
                sizes="(min-width: 64rem) 18vw, 36vw"
                className="object-cover object-[50%_40%]"
              />
            </div>
          </div>
        </div>

        <div className="reveal">
          <h2 className="display text-[clamp(2.6rem,5vw,4.75rem)]">
            More Than Treatment. <span className="block text-orange">A Better Tomorrow.</span>
          </h2>
          <p className="mt-7 max-w-[36rem] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            {site.name} provides physiotherapy, rehabilitation and child development services in Kadapa. Adults
            working on their movement and children building new skills are welcome under the same roof.
          </p>
          <ul className="mt-9 grid gap-7 sm:grid-cols-2">
            {focus.map(({ title, text, icon }) => (
              <li key={title} className="border-t-[3px] border-orange pt-5">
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
