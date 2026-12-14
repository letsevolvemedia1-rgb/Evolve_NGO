import type { Metadata } from "next";
import { JoinUsClient } from "@/components/sections/join-us/JoinUsClient";

export const metadata: Metadata = {
  title: "Get Involved & Volunteer",
  description:
    "Volunteer, apply for internships, or collaborate on CSR initiatives with Evolve Sangh Foundation across India.",
};

export default function JoinUsPage() {
  return <JoinUsClient />;
}
