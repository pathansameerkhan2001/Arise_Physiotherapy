import { reels } from "@/lib/reels";
import { site } from "@/lib/site";
import { Icon } from "./Icon";
import { ReelsCarousel } from "./ReelsCarousel";

export function Reels() {
  return (
    <section id="reels" className="relative overflow-hidden bg-white pt-24 pb-16 lg:pt-40 lg:pb-24">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -top-px h-12 w-full lg:h-24"
        aria-hidden="true"
      >
        <path className="fill-orange" d="M0 0H1440V30C1000 -20 560 150 0 74Z" />
        <path className="fill-navy" d="M0 0H1440V14C1000 -36 560 132 0 56Z" />
      </svg>

      <div className="shell reveal grid items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <h2 className="display text-[clamp(2.6rem,6vw,5.5rem)]">
          Life at ARISE – <span className="block text-orange">Beyond the Treatment Room</span>
        </h2>
        <div className="lg:pb-3">
          <p className="max-w-md text-lg leading-relaxed text-navy/85 lg:text-xl lg:leading-relaxed">
            Real moments, rehabilitation journeys and everyday experiences at ARISE.
          </p>
          <a
            href={`${site.instagram}reels/`}
            target="_blank"
            rel="noopener"
            className="btn mt-6 bg-navy text-white hover:bg-orange"
          >
            <Icon name="reel" className="size-6" />
            View All Reels on Instagram
          </a>
        </div>
      </div>

      {reels.length > 0 ? (
        <ReelsCarousel reels={reels} />
      ) : (
        /* Instagram's own profile embed, shown until reels.json has entries. */
        <div className="shell mt-10 lg:mt-14">
          <iframe
            src={`${site.instagram}embed/`}
            title="Recent posts from ARISE on Instagram"
            loading="lazy"
            className="mx-auto block h-[34rem] w-full max-w-3xl rounded-3xl border border-navy/15 bg-mist"
          />
        </div>
      )}
    </section>
  );
}
