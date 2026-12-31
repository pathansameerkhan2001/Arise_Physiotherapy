import Image from "next/image";
import logo from "@/images/arise-logo.png";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="shell flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Image src={logo} alt="ARISE" sizes="180px" className="h-14 w-auto" />
          <p className="display text-2xl">
            Move Better. <span className="text-orange">Live Better.</span>
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="block py-2 font-semibold decoration-orange decoration-2 underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="shell border-t border-navy/15 py-5 text-navy/85">
        © {new Date().getFullYear()} {site.name}, {site.city}
      </p>
    </footer>
  );
}
