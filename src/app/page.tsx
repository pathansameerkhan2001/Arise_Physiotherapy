import { About } from "@/components/About";
import { Booking } from "@/components/Booking";
import { Contact } from "@/components/Contact";
import { Facilities } from "@/components/Facilities";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LifeAtArise } from "@/components/LifeAtArise";
import { Services } from "@/components/Services";
import { Stories } from "@/components/Stories";
import { Team } from "@/components/Team";
import { services, site } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  image: `${site.url}/opengraph-image.jpg`,
  sameAs: [site.instagram],
  telephone: "+918639791191",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "10:00",
    closes: "22:00",
  },
  makesOffer: services.map(({ title, description }) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: title, description },
  })),
};

export default function Home() {
  return (
    <>
      <a href="#main" className="btn fixed top-2 left-2 z-50 -translate-y-24 bg-navy text-white focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <Team />
        <Facilities />
        <LifeAtArise />
        <Stories />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
