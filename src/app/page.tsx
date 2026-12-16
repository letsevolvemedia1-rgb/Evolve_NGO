import { readAllContent } from "@/lib/content";
import { Hero } from "@/components/sections/Hero";
import { MissionSection } from "@/components/sections/MissionSection";
import { ImpactSection, type ImpactStatItem } from "@/components/sections/ImpactSection";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { HomeStoriesSection } from "@/components/sections/HomeStoriesSection";
import { CampaignSection } from "@/components/sections/CampaignSection";
import { TrustJoinBanner } from "@/components/sections/TrustJoinBanner";

export const dynamic = "force-dynamic";

export default async function Home() {
  const allContent = await readAllContent();
  const valueFor = (key: string): string | undefined =>
    allContent.find((entry) => entry.key === key)?.value;

  const slides = ["home.hero.slide1", "home.hero.slide2", "home.hero.slide3", "home.hero.slide4"]
    .map(valueFor)
    .filter((v): v is string => Boolean(v));

  const missionBody = valueFor("home.mission.body");

  const stats: ImpactStatItem[] = [1, 2, 3, 4].map((index) => {
    const rawNum = Number(valueFor(`home.impact.stat${index}.value`) ?? "");
    const defaults: ImpactStatItem[] = [
      { numericValue: 90000, suffix: "+", label: "PLATES", sub: "SERVED IN UNDERPRIVILEGED SCHOOLS" },
      { numericValue: 700, suffix: "+", label: "MEALS", sub: "SERVED WEEKLY IN SLUMS" },
      { numericValue: 5000, suffix: "+", label: "CHILDREN", sub: "RECEIVED QUALITY EDUCATION KIT" },
      { numericValue: 500, suffix: "+", label: "CHILDREN", sub: "BENEFITTED THROUGH FREE COACHING" },
    ];
    const fallback = defaults[index - 1];
    return {
      numericValue: Number.isFinite(rawNum) && rawNum > 0 ? rawNum : fallback.numericValue,
      suffix: valueFor(`home.impact.stat${index}.suffix`) || fallback.suffix,
      label: valueFor(`home.impact.stat${index}.label`) || fallback.label,
      sub: valueFor(`home.impact.stat${index}.sub`) || fallback.sub,
    };
  });

  return (
    <main className="flex min-h-screen flex-col items-stretch bg-white">
      <Hero slides={slides} />
      <MissionSection body={missionBody} />
      <ImpactSection stats={stats} />
      <ActivitiesSection />
      <HomeStoriesSection />
      <CampaignSection />
      <TrustJoinBanner />
    </main>
  );
}
