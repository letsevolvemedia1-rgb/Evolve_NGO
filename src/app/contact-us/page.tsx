import type { Metadata } from "next";
import { ContactUsClient } from "@/components/sections/contact-us/ContactUsClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Evolve Sangh Foundation in Kanpur for corporate partnerships, donation and 80G tax receipt queries, or general support.",
};

export default function ContactUsPage() {
  return <ContactUsClient />;
}
