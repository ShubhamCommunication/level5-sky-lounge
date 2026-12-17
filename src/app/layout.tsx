import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BUSINESS_INFO } from "@/config/business";
import { getLogoSrc } from "@/lib/gallery";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.siteUrl),
  title: {
    default: `${BUSINESS_INFO.brandName} | Rooftop Café & Multi-Cuisine Dining in Uttarpara`,
    template: `%s | ${BUSINESS_INFO.brandName}`,
  },
  description:
    "Level 5 Sky Lounge (a brand of LEVEL 5) is a vibrant rooftop café at Regent Star Mall, Uttarpara offering multi-cuisine dining, weekend DJ nights, and unforgettable vibes.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${BUSINESS_INFO.brandName} | Great Food. Epic Vibes.`,
    description:
      "Rooftop café & multi-cuisine dining at Regent Star Mall, Uttarpara, West Bengal. Weekend DJ Nights every Friday, Saturday & Sunday.",
    url: BUSINESS_INFO.siteUrl,
    siteName: BUSINESS_INFO.brandName,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const logoSrc = getLogoSrc();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BUSINESS_INFO.brandName,
    legalName: BUSINESS_INFO.legalName,
    url: BUSINESS_INFO.siteUrl,
    telephone: BUSINESS_INFO.phoneDisplay,
    servesCuisine: "Multi-Cuisine",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Roof top, Block no. 15, L R Dag Nos. 6720 and 6721, Regent Star Mall, 9KG T Road, Ward No. 5 under Uttarpara",
      addressLocality: "Uttarpara Kotrung",
      addressRegion: "West Bengal",
      postalCode: "712232",
      addressCountry: "IN",
    },
    sameAs: [BUSINESS_INFO.social.facebook, BUSINESS_INFO.social.instagram],
  };

  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header logoSrc={logoSrc} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
