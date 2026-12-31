import { site, whatsapp } from "@/lib/site";
import { Icon } from "./Icon";

export function Contact() {
  const rows = [
    { icon: "pin", title: "Our Location", body: <>{site.street},<br />{site.city}, {site.region}</> },
    { icon: "phone", title: "Call Us", body: <a href={site.tel} className="text-2xl font-bold whitespace-nowrap hover:underline">{site.phone}</a> },
    { icon: "clock", title: "Working Hours", body: <>{site.days}<br />{site.hours}</> },
  ] as const;
  const outline = "btn border-2 border-navy hover:bg-navy hover:text-white";

  return (
    <section id="contact" className="bg-mist py-16 lg:py-24">
      <div className="shell">
        <h2 className="display text-[clamp(2.6rem,5vw,4.5rem)]">Contact ARISE</h2>
        <p className="mt-3 text-xl font-semibold">{site.name}</p>
        <address className="mt-10 grid gap-8 not-italic md:grid-cols-3">
          {rows.map(({ icon, title, body }) => (
            <div key={title} className="border-t-[3px] border-orange pt-6">
              <Icon name={icon} className="size-10 text-orange" />
              <h3 className="mt-3 text-xl font-bold">{title}</h3>
              <div className="mt-1 text-lg leading-relaxed">{body}</div>
            </div>
          ))}
        </address>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={site.tel} className="btn bg-navy text-white hover:bg-orange">
            <Icon name="phone" />
            Call now
          </a>
          <a href={whatsapp("Hello ARISE, I have a question.")} target="_blank" rel="noopener" className={outline}>
            <Icon name="chat" />
            WhatsApp
          </a>
          <a href={site.maps} target="_blank" rel="noopener" className={outline}>
            <Icon name="pin" />
            Get directions
          </a>
          <a href={site.instagram} target="_blank" rel="noopener" className={outline}>
            <Icon name="instagram" />
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
