import type { Metadata, Viewport } from "next";
import "./compiled.css";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  metadataBase: new URL("https://abodebuilders.com"),
  title: "Abode Builders | Design • Build • Inspire",
  description:
    "Abode Builders creates thoughtfully designed modern homes that blend contemporary architecture, quality craftsmanship, and the warmth of nature. Modern Homes. Earthy Feels.",
  keywords: [
    "Abode Builders",
    "Luxury Home Builders",
    "Modern Architecture",
    "Contemporary Villas",
    "Kerala Modern Homes",
    "Perinthalmanna Builders",
    "Angadipuram Architects",
    "Malappuram Home Builders",
    "Sustainable Home Design",
    "Custom Residential Construction",
    "Interior Design Architecture",
    "Kerala Luxury Architects",
  ],
  authors: [{ name: "Abode Builders" }],
  openGraph: {
    title: "Abode Builders | Design • Build • Inspire",
    description:
      "Modern Homes. Earthy Feels. Thoughtfully designed, expertly built homes blending modern living with the warmth of nature.",
    url: "https://abodebuilders.com",
    siteName: "Abode Builders",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Abode Builders - Luxury Modern Architecture",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abode Builders | Design • Build • Inspire",
    description: "Modern Homes. Earthy Feels. Luxury home design and construction.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F6F1",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: "Abode Builders",
    alternateName: "Abode Architectural Spaces",
    url: "https://abodebuilders.com",
    logo: "https://abodebuilders.com/logo-dark.png",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    description: COMPANY_INFO.description,
    telephone: [COMPANY_INFO.phone, COMPANY_INFO.secondaryPhone],
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_INFO.office.address,
      addressLocality: COMPANY_INFO.office.city,
      addressRegion: COMPANY_INFO.office.state,
      postalCode: COMPANY_INFO.office.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "10.9785",
      longitude: "76.2255",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:30",
      },
    ],
    sameAs: [
      COMPANY_INFO.socials.instagram,
      COMPANY_INFO.socials.facebook,
      COMPANY_INFO.socials.linkedin,
      COMPANY_INFO.socials.youtube,
    ],
    priceRange: "₹₹₹₹",
  };

  return (
    <html lang="en" className="light" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link
          rel="dns-prefetch"
          href="https://oowffyalnmnchejdfdtw.supabase.co"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#F8F6F1] text-[#252522] antialiased selection:bg-[#E8DDCC] selection:text-[#252522] flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
