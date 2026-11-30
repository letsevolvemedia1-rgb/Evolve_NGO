import Image from "next/image";
import { Bell, Camera, Mail, Sparkles } from "lucide-react";
import { HERITAGE_WALK_CONTACT_EMAIL } from "@/data/heritage-walk-selected-students";

const futureSlots = [
  {
    icon: <Bell className="w-5 h-5 text-[#0067A5]" aria-hidden="true" />,
    tag: "Announcements",
    title: "Upcoming Updates",
    description:
      "Official notices and participation updates for Heritage Walk 2026 will be posted here as they are released.",
    image: "/HeritageWalk/puri-jagannath-hd.jpg",
    alt: "Historic temple architecture from Heritage Walk route",
  },
  {
    icon: <Sparkles className="w-5 h-5 text-[#FFA500]" aria-hidden="true" />,
    tag: "Journey",
    title: "Milestones & Highlights",
    description:
      "Key moments, cultural reflections, and student experiences from the upcoming tour will be featured here.",
    image: "/HeritageWalk/rameswaram-beach-hd.jpg",
    alt: "Coastal heritage landscape at Rameswaram",
  },
  {
    icon: <Camera className="w-5 h-5 text-[#00BCD4]" aria-hidden="true" />,
    tag: "Gallery",
    title: "Tour Photographs",
    description:
      "Photographs and visual glimpses from Heritage Walk – South India Tour 2026 will be added here after the journey.",
    image: "/HeritageWalk/srirangam-temple-hd.jpg",
    alt: "Traditional South Indian temple gopuram",
  },
];

export function StayConnectedSection() {
  return (
    <section
      id="stay-connected"
      aria-labelledby="stay-connected-heading"
      className="py-16 md:py-24 bg-white border-t border-slate-200 scroll-mt-16"
    >
      <div className="container mx-auto px-4 md:px-12 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-[#0067A5] bg-[#C8E8FF]/60 px-3 py-1 rounded-full">
            Official Updates Hub
          </span>
          <h2 id="stay-connected-heading" className="section-title mt-4 mb-4">
            Stay Connected – Heritage Walk 2026
          </h2>
          <div className="w-20 h-1 bg-[#0067A5] mx-auto mb-5" />
          <p
            className="text-slate-600 text-base md:text-lg leading-relaxed"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            Stay tuned for further updates, important announcements and glimpses of our upcoming
            Heritage Walk journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {futureSlots.map((slot) => (
            <div
              key={slot.title}
              className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={slot.image}
                  alt={slot.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-[#003056] text-[11px] font-bold uppercase tracking-wider shadow-xs">
                  {slot.icon}
                  {slot.tag}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-heading text-lg uppercase font-bold text-[#003056] mb-1.5">
                    {slot.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{slot.description}</p>
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0067A5] pt-2 border-t border-slate-200/80">
                  Coming Soon
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-xl bg-[#003056] text-white p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <h3 className="font-heading text-lg md:text-xl uppercase tracking-wide">
              Heritage Walk Coordination Desk
            </h3>
            <p className="text-xs md:text-sm text-[#C8E8FF]">
              Reach out anytime for official updates or candidate assistance.
            </p>
          </div>
          <a
            href={`mailto:${HERITAGE_WALK_CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFA500] hover:bg-[#e59400] text-slate-950 font-bold text-sm transition-colors shrink-0"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            {HERITAGE_WALK_CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </section>
  );
}
