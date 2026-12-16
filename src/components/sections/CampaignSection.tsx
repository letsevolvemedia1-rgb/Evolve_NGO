import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Heart } from "lucide-react";

const campaigns = [
  {
    title: "SMALL KITS,\nBIG DREAMS",
    badge: "Education Kits",
    desc: "Every young mind carries the potential to shape tomorrow. Equip underserved students with books, stationery, and learning resources they need to stay in school.",
    image: "/Homepage/Rectangle.png",
    url: "/support-a-cause?cause=education",
  },
  {
    title: "HUNGER\nFREE NIGHT",
    badge: "Nutrition Drive",
    desc: "Help us ensure no child, daily wage earner, or family in urban slums and government schools sleeps hungry—delivering warm, freshly cooked meals every week.",
    image: "/Homepage/image.webp",
    url: "/support-a-cause?cause=food",
  },
  {
    title: "TOGETHER FOR\nEDUCATION",
    badge: "Scholarship & Coaching",
    desc: "Support free residential Youth Welfare Centers providing hostel nourishment, competitive mentoring, and holistic guidance for talented students in need.",
    image: "/Homepage/image.png",
    url: "/support-a-cause?cause=future",
  },
];

export function CampaignSection() {
  return (
    <section className="relative w-full py-16 md:py-20 bg-white overflow-hidden">
      <div className="absolute top-10 right-[-40px] w-40 h-40 md:w-56 md:h-56 rounded-full border-[6px] border-[#C8E8FF]/50 pointer-events-none" />
      <div className="absolute top-24 right-8 w-24 h-24 md:w-32 md:h-32 rounded-full border-[5px] border-[#C8E8FF]/35 pointer-events-none" />
      <div className="absolute bottom-10 left-[-30px] w-36 h-36 md:w-48 md:h-48 rounded-full border-[6px] border-[#C8E8FF]/45 pointer-events-none" />
      <div className="absolute bottom-28 left-12 w-20 h-20 md:w-28 md:h-28 rounded-full border-[4px] border-[#C8E8FF]/30 pointer-events-none" />

      <div className="relative container mx-auto px-6 md:px-14 max-w-6xl text-center">
        <span className="text-xs uppercase font-bold tracking-widest text-[#0067A5] bg-[#C8E8FF]/60 px-3 py-1 rounded-full">
          80G Tax-Exempt Giving
        </span>
        <h2 className="section-title mt-4 mb-3">Support a Cause</h2>
        <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto mb-12">
          Every contribution directly funds nutrition, educational kits, and holistic student care.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {campaigns.map((camp) => (
            <div
              key={camp.url}
              className="w-full max-w-[330px] rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl transition-all flex flex-col overflow-hidden"
            >
              <div className="relative w-full h-56 overflow-hidden">
                <Image
                  src={camp.image}
                  alt={camp.title.replace("\n", " ")}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 330px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFA500] text-slate-950 text-[11px] font-extrabold uppercase tracking-wider">
                  {camp.badge}
                </span>
                <div className="absolute bottom-4 left-4 right-4 text-white text-left">
                  <h3
                    className="uppercase whitespace-pre-line leading-none text-3xl md:text-4xl tracking-wide"
                    style={{ fontFamily: "var(--font-league-gothic), sans-serif" }}
                  >
                    {camp.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between text-left space-y-5">
                <p className="text-slate-600 text-sm leading-relaxed">
                  {camp.desc}
                </p>

                <Link
                  href={camp.url}
                  aria-label={`Donate to ${camp.title.replace("\n", " ")}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-[#0067A5] hover:bg-[#003056] text-white font-bold text-sm transition-colors"
                >
                  <Heart className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Donate to This Cause
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
