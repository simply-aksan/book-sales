import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site-content";
import { ContactPageClient } from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Kontak & Pemesanan Lembaga",
  description: `Hubungi tim penerbit ${SITE_CONFIG.brandName} untuk pemesanan grosir pesantren, undangan bedah buku, dan bantuan pengiriman.`,
};

export default function ContactPage() {
  return <ContactPageClient />;
}
