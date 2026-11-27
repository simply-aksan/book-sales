import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, JetBrains_Mono } from "next/font/google";
import { SITE_CONFIG, FEATURED_BOOK } from "@/data/site-content";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F4EBD6",
};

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
      className={`${fraunces.variable} ${bricolage.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
