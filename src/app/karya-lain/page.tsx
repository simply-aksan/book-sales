import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site-content";
import { OtherBooksPageClient } from "@/components/OtherBooksPageClient";

export const metadata: Metadata = {
  title: "Karya Lainnya",
  description: `Koleksi buku karya Ustadz Imat di luar seri utama ${SITE_CONFIG.brandSubline} (edisi mandiri tanpa paket pelatihan).`,
};

export default function OtherBooksPage() {
  return <OtherBooksPageClient />;
}
