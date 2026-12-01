import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, Noto_Sans_Devanagari } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

/** One family, two voices: expanded italic for headlines, normal width for reading. */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
  variable: "--font-archivo",
  display: "swap",
});

/** Hindi. */
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "700"],
  variable: "--font-hindi",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Coming soon to ${site.city}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["Tooranto", "Patna", "bike taxi Patna", "auto booking Patna", "cab Patna", "parcel delivery Patna", "ride app Bihar"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} · Coming soon to ${site.city}`,
    description: site.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · Coming soon to ${site.city}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1789E1",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/tooranto-mark-blue.png`,
  email: site.email,
  slogan: site.tagline,
  founder: { "@type": "Person", name: site.team[0].name },
  contactPoint: site.team.map((member) => ({
    "@type": "ContactPoint",
    email: member.email,
    contactType: member.role,
    name: member.name,
  })),
  parentOrganization: { "@type": "Organization", name: site.parent },
  areaServed: { "@type": "City", name: site.city },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${archivo.variable} ${devanagari.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
