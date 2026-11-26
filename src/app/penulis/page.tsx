import type { Metadata } from "next";
import { AUTHOR_PROFILE } from "@/data/site-content";
import { AuthorPageClient } from "@/components/AuthorPageClient";

export const metadata: Metadata = {
  title: "Biografi Penulis",
  description: AUTHOR_PROFILE.leadParagraph,
};

export default function AuthorPage() {
  return <AuthorPageClient />;
}
