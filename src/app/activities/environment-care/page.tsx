import type { Metadata } from "next";
import Image from "next/image";
import { InterventionsTabs, type InterventionItem } from "@/components/sections/youth-welfare/InterventionsTabs";
import { ProgramHeroSlider } from "@/components/sections/activities/ProgramHeroSlider";
import { ProgramCtaBanner } from "@/components/sections/activities/ProgramCtaBanner";

export const metadata: Metadata = {
  title: "Environment Care",
  description:
    "Tree plantation drives, land rejuvenation, and youth-led environmental stewardship by Evolve Sangh Foundation.",
};

const envInterventions: InterventionItem[] = [
  {
    id: "tree-plantation",
    label: "TREE PLANTATION DRIVES",
    description:
      "Plantation Of Diverse, Eco-Friendly, And Climate-Resilient Saplings\nFocus On Public Spaces, Schools, Rural Lands, And Underserved Areas\nEnsuring Post-Plantation Care To Support Long-Term Growth",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-6m0 0c-2.485 0-4.5-2.015-4.5-4.5S9.515 6 12 6s4.5 2.015 4.5 4.5S14.485 15 12 15zm0-9c-1.38 0-2.5-1.12-2.5-2.5S10.62 1 12 1s2.5 1.12 2.5 2.5S13.38 6 12 6z" />
      </svg>
    ),
  },
  {
    id: "land-rejuvenation",
    label: "LAND REJUVENATION & SOIL ENRICHMENT",
    description:
      "Restoring Barren And Degraded Land Through Natural Rejuvenation Techniques\nSoil Health Improvement Using Organic And Sustainable Methods\nCreating Green Zones In Urban And Rural Areas For Ecological Balance",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 01-1.652.928l-.679-.906a1.125 1.125 0 00-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 00-8.862 12.872M12.75 3.031a9 9 0 016.69 14.036m0 0l-.177-.529A2.25 2.25 0 0017.128 15H16.5l-.324-.324a1.453 1.453 0 00-2.328.377l-.036.073a1.586 1.586 0 01-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643m5.276-3.67a9.012 9.012 0 01-5.276 3.67m0 0a9 9 0 01-10.275-4.835M15.75 9c0 .896-.393 1.7-1.016 2.25" />
      </svg>
    ),
  },
  {
    id: "community-participation",
    label: "COMMUNITY PARTICIPATION & AWARENESS",
    description:
      "Organizing Community Clean-Up Drives And Environmental Awareness Campaigns\nEngaging Youth And Volunteers In Eco-Conservation Activities\nSchool And College Environmental Education Programs And Green Clubs",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
];

const envFocus = [
  "Increase green cover and reduce carbon footprint",
  "Promote ecological balance and biodiversity",
  "Restore barren land and improve soil health",
  "Inspire youth and community participation in sustainability",
  "Reduce pollution and improve air quality over time",
  "Encourage long-term environmental responsibility and awareness",
  "Contribute to a healthier and greener planet",
];

const heroSlides = [
  "/new/Environment/Slider.png",
  "/new/Environment/Slider2.png",
  "/new/Environment/Slider3.png",
];

export default function EnvironmentCarePage() {
  return (
    <main className="w-full bg-white font-sans text-slate-800">
      <ProgramHeroSlider
        slides={heroSlides}
        eyebrow="Loving · Sustainability"
        title="Environment Care"
        subtitle="Planting hope, rejuvenating land, and mobilizing youth for a greener planet."
      />

      <section className="container mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-16 max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide">
            Why Environment Care?
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12">
          <div className="w-full md:w-2/5 flex justify-center">
            <div className="relative w-[240px] h-[240px] md:w-[300px] md:h-[300px]">
              <div className="absolute top-0 left-0 w-36 h-36 md:w-40 md:h-40 rounded-[2rem] border-4 border-[#87CEEB] overflow-hidden bg-slate-100 z-10">
                <Image src="/new/Environment/glimse.jpeg" alt="Tree plantation" fill sizes="160px" className="object-cover" />
              </div>
              <div className="absolute bottom-0 left-6 w-36 h-36 md:w-40 md:h-40 rounded-[2rem] border-4 border-[#00AEFF] overflow-hidden bg-slate-200 z-20">
                <Image src="/new/Environment/glimse2.jpeg" alt="Sapling care" fill sizes="160px" className="object-cover" />
              </div>
              <div className="absolute top-1/4 right-0 w-32 h-32 md:w-36 md:h-36 rounded-[2rem] border-4 border-white shadow-lg overflow-hidden bg-slate-300 z-30">
                <Image src="/new/Environment/glimse3.png" alt="Community green drive" fill sizes="144px" className="object-cover" />
              </div>
            </div>
          </div>

          <div className="w-full md:w-3/5 space-y-4 text-sm md:text-base text-slate-700 leading-relaxed">
            <p className="text-[#005089] font-semibold italic">
              Planting Hope, Growing Futures
            </p>
            <p>
              A healthy planet is the foundation of a healthy future. Rapid urbanization,
              deforestation, and climate change continue to degrade ecosystems and threaten global
              well-being.
            </p>
            <p>
              Environmental deterioration directly impacts communities — reducing air quality,
              raising temperatures, harming soil fertility, and affecting food and water security.
            </p>
            <p>
              To secure a sustainable future for the next generation, we restore green spaces,
              rejuvenate degraded land, and encourage ecological stewardship across campuses and
              communities.
            </p>
          </div>
        </div>
      </section>

      <InterventionsTabs items={envInterventions} fullWidth={true} />

      <section className="w-full py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide text-center mb-10">
            What We Do
          </h2>

          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-full md:w-1/2 order-2 md:order-1 space-y-4 text-sm md:text-base text-slate-700 leading-relaxed">
              <p>
                Evolve Sangh Foundation&apos;s Environment Care Programs nurture a cleaner,
                greener planet by mobilizing youth and local volunteers for environmental action.
              </p>
              <p>
                Through plantation drives, land restoration, and eco-awareness workshops, we increase
                green cover and help rebuild resilient ecosystems.
              </p>
            </div>
            <div className="w-full md:w-1/2 order-1 md:order-2">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-md border border-slate-200">
                <Image src="/new/Environment/Slider.png" alt="What We Do" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full">
        <div className="w-full bg-[#005089] py-4">
          <div className="container mx-auto px-4 md:px-8 lg:px-16">
            <h2 className="text-xl md:text-2xl font-extrabold text-white uppercase tracking-wider text-center">
              Our Focus
            </h2>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-8 lg:px-16 py-10 md:py-14 bg-white max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-full md:w-5/12">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-slate-200">
                <Image src="/new/Environment/Slider2.png" alt="Our Focus" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
              </div>
            </div>

            <div className="w-full md:w-7/12">
              <ul className="space-y-3">
                {envFocus.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-slate-700 text-sm md:text-base leading-relaxed">
                    <span className="text-[#005089] mt-0.5 shrink-0 font-bold">&bull;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide text-center mb-8">
            Glimpses
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              "/new/Environment/glimse.jpeg",
              "/new/Environment/glimse2.jpeg",
              "/new/Environment/glimse3.png",
              "/new/Environment/glimse4.jpeg",
            ].map((src, i) => (
              <div key={src} className="relative aspect-square bg-slate-200 rounded-lg overflow-hidden shadow-sm">
                <Image src={src} alt={`Environment Care Glimpse ${i + 1}`} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProgramCtaBanner programName="Environment Care" causeCode="future" />
    </main>
  );
}
