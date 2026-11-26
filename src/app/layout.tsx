import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SITE_CONFIG, FEATURED_BOOK } from "@/data/site-content";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${FEATURED_BOOK.title} — ${FEATURED_BOOK.subtitle} | ${SITE_CONFIG.brandName}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: FEATURED_BOOK.tagline,
  keywords: [
    "buku metode tahfidz",
    "cara mudah menghafal al-quran",
    "Ustadz Imat",
    "Jejak Ayat",
    "metode 3 jangkar tahfidz",
    "murojaah al-quran",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: `${SITE_CONFIG.brandName} · ${SITE_CONFIG.publisherName}`,
    title: `${FEATURED_BOOK.title} — ${FEATURED_BOOK.subtitle}`,
    description: FEATURED_BOOK.tagline,
    images: [
      {
        url: "/images/author-study.jpg",
        width: 1200,
        height: 900,
        alt: `${FEATURED_BOOK.title} karya ${SITE_CONFIG.brandName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${FEATURED_BOOK.title} — ${SITE_CONFIG.brandName}`,
    description: FEATURED_BOOK.tagline,
    images: ["/images/author-study.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-abyss text-ivory">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
