import { site, whatsapp } from "@/lib/site";
import { BookingForm } from "./BookingForm";
import { Icon } from "./Icon";

export function Contact() {
  const rows = [
    { icon: "pin", title: "Our Location", body: <>{site.street},<br />{site.city}, {site.region}</> },
    { icon: "phone", title: "Call Us", body: <a href={site.tel} className="text-2xl font-bold hover:underline sm:text-3xl">{site.phone}</a> },
    { icon: "clock", title: "Working Hours", body: <>{site.days}<br />{site.hours}</> },
  ] as const;

  return (
    <section id="contact" className="relative overflow-hidden bg-navy text-white">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -top-px h-12 w-full lg:h-24"
        aria-hidden="true"
      >
        <path className="fill-orange" d="M0 0H1440V80C1040 10 420 10 0 104Z" />
        <path className="fill-mist" d="M0 0H1440V62C1040 -8 420 -8 0 84Z" />
      </svg>
      <div className="shell grid items-center gap-14 grid-cols-1 pt-24 pb-16 lg:grid-cols-2 lg:gap-20 lg:pt-40 lg:pb-24">
        <div>
          <h2 className="display text-[clamp(2.6rem,5vw,4.5rem)]">Contact ARISE</h2>
          <p className="mt-4 text-xl font-semibold">{site.name}</p>
          <address className="mt-9 space-y-7 not-italic">
            {rows.map(({ icon, title, body }) => (
              <div key={title} className="flex gap-5">
                <Icon name={icon} className="size-11 text-orange" />
                <div>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <div className="mt-1 text-lg leading-relaxed text-white/90">{body}</div>
                </div>
              </div>
            ))}
          </address>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={site.tel} className="btn bg-white text-navy hover:bg-orange hover:text-white">
              <Icon name="phone" />
              Call now
            </a>
            <a
              href={whatsapp("Hello ARISE, I have a question.")}
              target="_blank"
              rel="noopener"
              className="btn border-2 border-white/80 hover:bg-white hover:text-navy"
            >
              <Icon name="chat" />
              WhatsApp
            </a>
            <a
              href={site.maps}
              target="_blank"
              rel="noopener"
              className="btn border-2 border-white/80 hover:bg-white hover:text-navy"
            >
              <Icon name="pin" />
              Get directions
            </a>
          </div>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
