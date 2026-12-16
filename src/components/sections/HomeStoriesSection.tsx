import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import storiesData from "@/data/stories.json";

const FEATURED_STORY_IDS = ["satyam-gupta", "abhishek-agrawal", "aman-kumar"];

export function HomeStoriesSection() {
  const featured = storiesData.filter((story) => FEATURED_STORY_IDS.includes(story.id));

  if (featured.length === 0) return null;

  return (
    <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-6 md:px-14 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-[#0067A5] bg-[#C8E8FF]/60 px-3 py-1 rounded-full">
            Real Voices &amp; Outcomes
          </span>
          <h2 className="section-title mt-4 mb-3">Stories of Change</h2>
          <p className="text-slate-600 text-sm md:text-base">
            Meet students whose academic journeys and careers were transformed through our Youth Welfare Centers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((story) => (
            <article
              key={story.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#0067A5] bg-slate-100 shrink-0">
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading text-lg font-bold uppercase text-[#003056] truncate">
                      {story.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#0067A5] line-clamp-2">
                      {story.role}
                      {story.company ? ` @ ${story.company}` : ""}
                    </p>
                  </div>
                </div>

                <div className="relative pl-4 border-l-2 border-[#FFA500]">
                  <Quote className="w-4 h-4 text-[#FFA500] mb-1" aria-hidden="true" />
                  <p className="text-sm text-slate-600 italic leading-relaxed line-clamp-3">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
              </div>

              <Link
                href={`/activities/youth-welfare-centers/stories/${story.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0067A5] hover:text-[#003056] transition-colors"
              >
                Read full story
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/activities/youth-welfare-centers/stories"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#0067A5] text-[#0067A5] hover:bg-[#0067A5] hover:text-white font-bold text-sm uppercase tracking-wider transition-colors"
          >
            View All Student Stories
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
