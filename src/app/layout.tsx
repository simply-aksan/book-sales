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
  themeColor: "#C8282B",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  icons: {
    icon: "/images/logo-alc-light.png",
    apple: "/images/logo-alc-light.png",
  },
  title: {
    default: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandSubline} | Buku & Pelatihan Tahfizh`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: FEATURED_BOOK.tagline,
  keywords: [
    "Ayat Learning Center",
    "Metode Ayat",
    "buku metode tahfidz",
    "pelatihan menghafal al-quran",
    "Ustadz Imat",
    "bundling buku pelatihan tahfidz",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: `${SITE_CONFIG.brandName} · ${SITE_CONFIG.brandSubline}`,
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandSubline}`,
    description: FEATURED_BOOK.tagline,
    images: [
      {
        url: "/images/cover-juz30-front.jpg",
        width: 1200,
        height: 900,
        alt: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandSubline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandSubline}`,
    description: FEATURED_BOOK.tagline,
    images: ["/images/cover-juz30-front.jpg"],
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
