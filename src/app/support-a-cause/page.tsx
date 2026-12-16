import type { Metadata } from "next";
import { SupportACauseClient } from "@/components/sections/support/SupportACauseClient";

export const metadata: Metadata = {
  title: "Support a Cause (Donate)",
  description:
    "Support Evolve Sangh Foundation's 80G tax-exempt campaigns: Small Kits Big Dreams, Hunger Free Night, and Together for Education.",
};

export default function SupportACausePage() {
  return <SupportACauseClient />;
}
