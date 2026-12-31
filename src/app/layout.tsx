import type { Metadata, Viewport } from "next";
import { Noto_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import "./globals.css";

const noto = Noto_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-noto",
  display: "swap",
});

const title = "ARISE Physiotherapy & Child Development Center, Kadapa";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: `${site.description} Visit us on R.S. Road, Kadapa.`,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: `ARISE – ${site.tagline}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#10284a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={noto.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
