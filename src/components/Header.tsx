"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import logo from "@/images/arise-logo.png";
import { nav } from "@/lib/site";
import { Icon } from "./Icon";

export function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const { id } of nav) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 86rem)");
    const onWide = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_rgb(16_40_74/0.1)]">
      <div className="shell flex h-18 items-center gap-4 lg:h-22">
        <a href="#home" className="flex shrink-0 items-center gap-4" aria-label="ARISE home">
          <Image src={logo} alt="ARISE" loading="eager" sizes="180px" className="h-12 w-auto lg:h-14" />
          <span className="hidden border-l-2 border-orange pl-4 text-[0.95rem] leading-tight font-bold sm:block">
            Physiotherapy &<br />
            Child Development Center
          </span>
        </a>

        <nav aria-label="Main" className="ml-auto hidden nav:block">
          <ul className="flex gap-4 min-[92rem]:gap-6">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className="relative block py-3 font-semibold whitespace-nowrap after:absolute after:inset-x-0 after:bottom-1 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-full after:bg-orange after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=true]:after:scale-x-100"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#book" className="btn ml-auto hidden bg-orange text-white hover:bg-navy md:inline-flex nav:ml-2">
          <Icon name="calendar" />
          Book Appointment
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="ml-auto grid size-12 place-items-center rounded-xl bg-navy text-white md:ml-0 nav:hidden"
        >
          <Icon name={open ? "close" : "menu"} className="size-6" />
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto rounded-b-3xl bg-navy pb-7 text-white shadow-2xl nav:hidden"
      >
        <nav aria-label="Mobile" className="shell">
          <ul>
            {nav.map(({ id, label }) => (
              <li key={id} className="border-b border-white/15">
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3.5 text-xl font-bold italic"
                >
                  {label}
                  <Icon name="arrow" className="size-5 text-orange" />
                </a>
              </li>
            ))}
          </ul>
          <a href="#book" onClick={() => setOpen(false)} className="btn mt-6 w-full bg-orange text-white">
            <Icon name="calendar" />
            Book Appointment
          </a>
        </nav>
      </div>
    </header>
  );
}
