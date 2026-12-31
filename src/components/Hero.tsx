import Image from "next/image";
import branding from "@/images/reception-branding.jpg";
import reception from "@/images/reception.jpg";
import { site } from "@/lib/site";
import { Icon } from "./Icon";
import { WatchVideo } from "./WatchVideo";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy text-white lg:bg-transparent">
      {/* Desktop curve. Drawn over the photo so the separator stays crisp at any size. */}
      <svg
        viewBox="0 0 1440 640"
        preserveAspectRatio="none"
        className="absolute inset-0 z-10 hidden size-full lg:block"
        aria-hidden="true"
      >
        <path className="fill-orange" d="M0 0H768C668 120 630 200 630 292C630 432 706 520 800 640H0Z" />
        <path className="fill-navy" d="M0 0H738C638 120 598 200 598 292C598 432 660 520 746 640H0Z" />
        <path className="fill-navy-light" opacity="0.55" d="M660 0H738C638 120 598 200 598 292C598 432 660 520 746 640H700C590 520 548 420 548 292C548 180 590 90 660 0Z" />
        <path className="fill-navy-light" opacity="0.45" d="M0 400C40 520 120 590 210 640H0Z" />
      </svg>

      <div className="shell relative z-20 flex flex-col justify-center py-12 lg:h-[clamp(35rem,calc(100svh-9rem),44rem)] lg:py-8">
        <div className="hero-in lg:w-[39%]">
          <p className="flex items-center gap-4 text-lg tracking-[0.14em]">
            ARISE – KADAPA
            <span className="h-[3px] w-20 rounded-full bg-orange" aria-hidden="true" />
          </p>
          <h1 className="display mt-4 text-[clamp(2.9rem,13.2vw,5.5rem)] whitespace-nowrap lg:text-[clamp(3.6rem,5.9vw,6.2rem)]">
            Move Better.
            <span className="block text-orange">Live Better.</span>
          </h1>
          <p className="mt-6 max-w-[27rem] text-lg leading-relaxed text-white/90 xl:text-xl xl:leading-relaxed">
            {site.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 lg:max-w-[35rem]">
            <a href="#book" className="btn bg-orange text-white hover:bg-white hover:text-navy">
              <Icon name="calendar" />
              Book an Appointment
            </a>
            <WatchVideo />
          </div>
        </div>
      </div>

      <div className="relative h-[88vw] max-h-[40rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:max-h-none lg:w-[60%]">
        <Image
          src={branding}
          alt="ARISE reception with the illuminated logo above a curved wooden desk, and the therapy area behind glass"
          fill
          preload
          quality={85}
          sizes="(min-width: 64rem) 60vw, 100vw"
          className="object-cover object-[20%_0%] lg:object-[20%_25%]"
        />
        <svg
          viewBox="0 0 400 60"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -top-px h-[10vw] w-full lg:hidden"
          aria-hidden="true"
        >
          <path className="fill-orange" d="M0 0H400V12C300 66 150 66 0 24Z" />
          <path className="fill-navy" d="M0 0H400V0C300 52 150 54 0 14Z" />
        </svg>
      </div>

      <svg
        viewBox="0 0 200 180"
        preserveAspectRatio="none"
        className="absolute right-0 -bottom-px z-10 h-24 w-32 lg:h-44 lg:w-56"
        aria-hidden="true"
      >
        <path className="fill-orange" d="M200 0C190 90 120 150 0 180H200Z" />
        <path fill="#fff" d="M200 74C170 130 110 168 0 180H200Z" />
      </svg>

      <Image
        src={reception}
        alt="ARISE entrance with a wooden reception desk, glass door and green wall panels"
        loading="eager"
        quality={85}
        sizes="(min-width: 64rem) 208px, 27vw"
        className="hero-in absolute right-4 bottom-4 z-20 h-auto w-[27vw] max-w-52 rounded-2xl rounded-tl-[2.5rem] border-4 border-white shadow-2xl lg:right-8 lg:bottom-8 lg:w-[12vw]"
      />
    </section>
  );
}
