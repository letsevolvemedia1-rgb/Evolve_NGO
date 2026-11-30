import type { Metadata } from "next";
import { HeritageWalkPageClient } from "@/components/sections/heritage-walk/HeritageWalkPageClient";

export const metadata: Metadata = {
  title: "Heritage Walk 2026 – Selected Students Announcement | Evolve Sangh Foundation",
  description:
    "Official Selected Students announcement, searchable candidate directory, downloadable selection list PDF, next steps, and FAQs for Evolve Sangh Foundation's Heritage Walk – South India Tour 2026.",
};

export default function HeritageWalkPage() {
  return <HeritageWalkPageClient />;
}
