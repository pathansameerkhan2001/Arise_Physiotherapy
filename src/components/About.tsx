import Image from "next/image";
import entrance from "@/images/entrance.jpg";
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
        <div className="reveal relative pb-14 lg:pb-20">
          <div className="absolute top-8 bottom-0 -left-[50vw] w-[calc(50vw+62%)] rounded-r-[8rem] bg-orange" aria-hidden="true" />
          <div className="relative ml-auto aspect-[5/6] w-[88%] overflow-hidden rounded-[2rem] rounded-tl-[8rem]">
            <Image
              src={entrance}
              alt="The entrance to ARISE, with plants on both sides of the door"
              fill
              placeholder="blur"
              sizes="(min-width: 64rem) 44vw, 88vw"
              className="object-cover object-[50%_25%]"
            />
          </div>
          <Image
            src={signboard}
            alt="Illuminated signboard reading ARISE Physiotherapy & Child Development Center"
            placeholder="blur"
            sizes="(min-width: 64rem) 36vw, 76vw"
            className="absolute bottom-0 left-0 h-auto w-[76%] rounded-2xl border-[6px] border-white shadow-xl"
          />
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
          <figure className="mt-10 rounded-3xl rounded-bl-none bg-navy p-7 text-white">
            <blockquote className="display text-2xl leading-tight sm:text-3xl">
              “We move the bone, you heal the body.”
            </blockquote>
            <figcaption className="mt-3 text-white/85">Framed on the wall of our clinic</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
