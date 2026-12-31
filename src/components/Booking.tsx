import Image from "next/image";
import playArea from "@/images/play-area.jpg";
import { site } from "@/lib/site";
import { BookingForm } from "./BookingForm";
import { Icon } from "./Icon";

export function Booking() {
  return (
    <section className="relative overflow-hidden bg-navy text-white" aria-labelledby="booking-title">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -top-px h-12 w-full lg:h-24"
        aria-hidden="true"
      >
        <path className="fill-orange" d="M0 0H1440V80C1040 10 420 10 0 104Z" />
        <path className="fill-mist" d="M0 0H1440V62C1040 -8 420 -8 0 84Z" />
      </svg>
      <div className="shell grid grid-cols-1 items-center gap-12 pt-24 pb-16 lg:grid-cols-2 lg:gap-20 lg:pt-40 lg:pb-24">
        <div>
          <h2 id="booking-title" className="display text-[clamp(2.6rem,5.4vw,5rem)]">
            Take the first step <span className="block text-orange">with ARISE.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90">
            Tell us who the appointment is for and when suits you. If you are not sure which service you need, leave
            it open and we will talk it through.
          </p>
          <p className="mt-6 flex items-center gap-3 text-lg font-semibold">
            <Icon name="clock" className="size-7 text-orange" />
            {site.days}, {site.hours}
          </p>
          <div className="relative mt-10 hidden aspect-[16/9] overflow-hidden rounded-[2rem] rounded-br-[8rem] lg:block">
            <Image
              src={playArea}
              alt="Children's therapy and play area at ARISE"
              fill
              placeholder="blur"
              sizes="46vw"
              className="object-cover object-[50%_60%]"
            />
          </div>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
