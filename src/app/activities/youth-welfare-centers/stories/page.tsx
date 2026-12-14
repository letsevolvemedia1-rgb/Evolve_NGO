import type { Metadata } from "next";
import { StoryCard } from "@/components/sections/youth-welfare/StoryCard";
import { storiesData } from "@/components/sections/youth-welfare/storiesData";
import { ProgramCtaBanner } from "@/components/sections/activities/ProgramCtaBanner";

export const metadata: Metadata = {
  title: "Stories of Change | Youth Welfare Centers",
  description:
    "Read inspiring journeys of students supported by Evolve Sangh Foundation's Youth Welfare Centers.",
};

export default function StoriesPage() {
  return (
    <main className="w-full bg-white font-sans text-slate-800">
      <section className="bg-gradient-to-r from-[#003056] to-[#0067A5] text-white py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-12 text-center space-y-2">
          <h1 className="font-league-gothic text-4xl sm:text-6xl uppercase tracking-wide">
            Stories of Change
          </h1>
          <p className="text-sm md:text-base text-[#C8E8FF] max-w-xl mx-auto">
            Student journeys from our Youth Welfare Centers across India.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-12 py-12 md:py-16 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {storiesData.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      <ProgramCtaBanner programName="Youth Welfare Centers" causeCode="future" />
    </main>
  );
}
