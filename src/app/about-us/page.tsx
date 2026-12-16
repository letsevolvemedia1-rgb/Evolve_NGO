import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/AboutHero";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection";
import { IdentitySection } from "@/components/sections/IdentitySection";
import { AboutImpactSection } from "@/components/sections/AboutImpactSection";
import { ProjectLocationsSection } from "@/components/sections/ProjectLocationsSection";
import { ProjectReportsSection } from "@/components/sections/ProjectReportsSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Evolve Sangh Foundation's vision, three-fold Living-Loving-Learning mission, 9 active project locations, impact metrics, and 3-year audit transparency.",
};

export default function AboutUsPage() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <AboutHero />
      <VisionMissionSection />
      <IdentitySection />
      <AboutImpactSection />
      <ProjectLocationsSection />
      <ProjectReportsSection />
    </main>
  );
}
