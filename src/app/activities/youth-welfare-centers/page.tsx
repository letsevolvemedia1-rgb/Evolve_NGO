import type { Metadata } from "next";
import Image from "next/image";
import { InterventionsTabs } from "@/components/sections/youth-welfare/InterventionsTabs";
import { WhatWeDo } from "@/components/sections/youth-welfare/WhatWeDo";
import { OurFocus } from "@/components/sections/youth-welfare/OurFocus";
import { StoriesOfChange } from "@/components/sections/youth-welfare/StoriesOfChange";
import { HeroSlider } from "@/components/sections/youth-welfare/HeroSlider";
import { ProgramCtaBanner } from "@/components/sections/activities/ProgramCtaBanner";

export const metadata: Metadata = {
  title: "Youth Welfare Centers",
  description:
    "Explore Evolve Sangh Foundation's Youth Welfare Centers providing free residential support, nutritious meals, competitive mentoring, and career placement guidance.",
};

export default function YouthWelfareCentersPage() {
  return (
    <main className="w-full bg-white font-sans text-slate-800">
      <HeroSlider />

      <section className="container mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-16 max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide">
            Why Youth Welfare Centers?
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="w-full md:w-2/5 flex justify-center shrink-0">
            <div className="relative w-[260px] h-[260px] md:w-[340px] md:h-[340px]">
              <Image
                src="/new/Youth/logo.png"
                alt="Why Youth Welfare Center"
                fill
                sizes="(max-width: 768px) 260px, 340px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="w-full md:w-3/5 space-y-4 text-sm md:text-base text-slate-700 leading-relaxed">
            <p>
              India is home to the world&apos;s largest youth population, yet millions of talented
              young individuals from financially challenged backgrounds struggle to access quality
              education, skill training, and emotional support.
            </p>
            <p>
              A significant percentage of students from rural areas and urban slums face barriers
              such as limited academic resources, lack of mentorship, absence of career guidance,
              and financial constraints. Many first-generation learners drop out due to
              socio-economic pressures and limited exposure to opportunities.
            </p>
            <p>
              Our Youth Welfare Centers bridge this crucial gap and empower young minds to transform
              their future through holistic residential care, coaching, and mentorship.
            </p>
          </div>
        </div>
      </section>

      <InterventionsTabs fullWidth={true} />
      <WhatWeDo />
      <OurFocus />
      <StoriesOfChange />
      <ProgramCtaBanner programName="Youth Welfare Centers" causeCode="future" />
    </main>
  );
}
