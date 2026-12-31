import Image from "next/image";
import logo from "@/app/icon.png";
import { instagram } from "@/lib/instagram";
import { site } from "@/lib/site";
import { AutoScroll } from "./AutoScroll";
import { Icon } from "./Icon";
import { InstagramEmbed } from "./InstagramEmbed";

const highlights = [
  { label: "Therapy Sessions", icon: "play" },
  { label: "Patient Journeys", icon: "group" },
  { label: "Our Facilities", icon: "building" },
  { label: "Daily Activities", icon: "children" },
] as const;

export function LifeAtArise() {
  return (
    <section id="life-at-arise" className="relative overflow-hidden bg-white py-16 lg:py-20">
      <Curves />
      <div className="shell relative grid items-center gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,6fr)] md:gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)]">
        <div className="reveal">
          <p className="flex items-center gap-4 text-lg font-semibold tracking-[0.14em] md:text-sm lg:text-base xl:text-lg">
            <span className="whitespace-nowrap">ARISE – KADAPA</span>
            <span className="h-[3px] w-20 rounded-full bg-orange" aria-hidden="true" />
          </p>
          <h2 className="display mt-6 text-[clamp(2.9rem,13vw,5rem)] whitespace-nowrap md:text-[clamp(2.1rem,4.7vw,4.75rem)]">
            Life at <span className="text-orange">ARISE</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed xl:text-xl xl:leading-relaxed">
            Explore our therapies, rehabilitation activities, patient experiences and everyday moments at ARISE.
          </p>
          <ul className="mt-8 grid gap-4 min-[26rem]:grid-cols-2 md:mt-10 md:grid-cols-1">
            {highlights.map(({ label, icon }) => (
              <li key={label} className="flex items-center gap-4 text-lg font-bold xl:gap-6 xl:text-xl">
                <span className="grid size-13 shrink-0 place-items-center rounded-full bg-orange/12 text-orange xl:size-14">
                  <Icon name={icon} className="size-7 xl:size-8" />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener"
            className="btn mt-9 rounded-full! bg-linear-to-r from-orange to-[#fb7a1c] px-6! text-white shadow-[0_10px_24px_rgb(243_107_11/0.3)] hover:from-navy hover:to-navy md:whitespace-normal!"
          >
            <Icon name="instagram" className="size-7" />
            Follow ARISE on Instagram
            <Icon name="arrow" />
          </a>
        </div>

        <div className="reveal rounded-[2rem] bg-white p-1.5 shadow-[0_10px_44px_rgb(16_40_74/0.16)]">
          <div className="flex max-h-[min(36rem,78svh)] flex-col overflow-hidden rounded-[1.65rem] border border-navy/20 md:max-h-[36rem] lg:max-h-[clamp(36rem,calc(100svh-11rem),50rem)]">
            {instagram.posts.length > 0 ? (
              <>
                <ProfileHeader />
                <AutoScroll label="ARISE posts and reels on Instagram" className="min-h-0 flex-1 p-1.5 sm:p-2.5">
                  <PostGrid />
                </AutoScroll>
              </>
            ) : (
              // Until instagram.json is filled. The embed brings its own profile header.
              <AutoScroll label="Recent ARISE posts on Instagram" className="min-h-0 flex-1">
                <InstagramEmbed />
              </AutoScroll>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfileHeader() {
  const { profile } = instagram;
  return (
    <a
      href={site.instagram}
      target="_blank"
      rel="noopener"
      className="flex items-center gap-4 border-b border-navy/20 p-4 -outline-offset-4! sm:p-5 lg:gap-6 lg:px-9 lg:py-6"
    >
      <span className="shrink-0 rounded-full bg-[conic-gradient(from_200deg,#fdb813,#f36b0b,#e1306c,#c13584,#e1306c,#f36b0b,#fdb813)] p-[3px] lg:p-1">
        <Image
          src={profile?.picture ?? logo}
          alt=""
          width={144}
          height={144}
          className="size-16 rounded-full border-2 border-white bg-white object-cover sm:size-20 lg:size-32 lg:border-4"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block leading-tight font-bold sm:text-xl lg:text-2xl xl:text-[1.75rem]">arise_<wbr />rehabilitation_<wbr />kadapa</span>
        <span className="mt-1 block text-sm leading-snug sm:text-base lg:text-xl">Arise Physio & Child Development Center</span>
        {profile && (
          <span className="mt-1 block text-sm text-navy/75 sm:text-base lg:text-xl">
            {profile.followers.toLocaleString("en-IN")} followers <span className="mx-1.5 lg:mx-3">•</span>{" "}
            {profile.posts.toLocaleString("en-IN")} posts
          </span>
        )}
      </span>
      <span className="flex items-center gap-2 self-start text-xl font-bold lg:mt-4">
        <InstagramLogo />
        <span className="sr-only xl:not-sr-only">Instagram</span>
      </span>
    </a>
  );
}

function PostGrid() {
  return (
    <ul className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
      {instagram.posts.map(({ id, url, video, thumbnail, title }, index) => (
        <li key={id}>
          <a
            href={url}
            target="_blank"
            rel="noopener"
            aria-label={`Open ${video ? "reel" : "post"} on Instagram: ${title ?? `ARISE ${index + 1}`}`}
            className="group relative block aspect-square overflow-hidden rounded-lg bg-mist -outline-offset-4! sm:rounded-2xl"
          >
            <Image
              src={thumbnail}
              alt=""
              fill
              sizes="(min-width: 64rem) 22vw, 32vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-navy/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            {video && (
              <svg viewBox="0 0 24 24" className="absolute top-2 right-2 size-5 fill-white drop-shadow-md sm:top-4 sm:right-3 sm:size-8" aria-hidden="true">
                <path d="M5 4.2c0-1.4 1.5-2.2 2.7-1.5l12.2 7.8c1.1.7 1.1 2.3 0 3L7.7 21.3C6.5 22 5 21.2 5 19.8z" />
              </svg>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

function InstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-7 lg:size-10" fill="none" stroke="url(#instagram)" strokeWidth="2.2" aria-hidden="true">
      <defs>
        <linearGradient id="instagram" x1="3" y1="22" x2="21" y2="2" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fdb813" />
          <stop offset="0.35" stopColor="#f3502b" />
          <stop offset="0.65" stopColor="#d62976" />
          <stop offset="1" stopColor="#7b2fbe" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="17.6" cy="6.4" r="0.6" />
    </svg>
  );
}

/** Decorative shapes at the section edges. */
function Curves() {
  return (
    <div aria-hidden="true">
      <svg viewBox="0 0 400 700" preserveAspectRatio="none" className="absolute top-0 right-0 h-[70%] w-[28%]">
        <path className="fill-orange" opacity="0.13" d="M90 0H400V700C400 520 340 420 330 300C318 160 60 150 90 0Z" />
      </svg>
      <svg viewBox="0 0 600 420" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[27%] w-[62%] md:w-[36%]">
        <path className="fill-orange" opacity="0.12" d="M0 0C190 40 330 160 390 270C430 340 500 400 560 420H0Z" />
        <path fill="url(#wave)" d="M0 190C120 220 200 320 320 370C400 404 450 416 500 420H0Z" />
        <defs>
          <linearGradient id="wave" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ff9a3d" />
            <stop offset="1" stopColor="#f36b0b" />
          </linearGradient>
        </defs>
      </svg>
      <svg viewBox="0 0 600 420" preserveAspectRatio="none" className="absolute right-0 bottom-0 h-[24%] w-[45%] md:w-[26%]">
        <path className="fill-orange" opacity="0.14" d="M600 0C480 180 240 330 0 420H600Z" />
        <path fill="url(#wave)" d="M600 170C500 290 380 380 210 420H600Z" />
      </svg>
    </div>
  );
}
