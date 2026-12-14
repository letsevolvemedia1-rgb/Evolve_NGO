import Link from "next/link";
import { ArrowRight, Heart, Users } from "lucide-react";

interface ProgramCtaBannerProps {
  programName: string;
  causeCode?: "education" | "food" | "future";
}

export function ProgramCtaBanner({
  programName,
  causeCode = "education",
}: ProgramCtaBannerProps) {
  return (
    <section className="w-full bg-[#003056] text-white py-12 md:py-16">
      <div className="container mx-auto px-6 md:px-14 max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFE0A3]">
            Support This Initiative · 80G Tax Exempt
          </span>
          <h2 className="font-heading text-2xl md:text-4xl uppercase font-bold tracking-wide">
            Help Us Expand {programName}
          </h2>
          <p className="text-sm md:text-base text-slate-200 leading-relaxed">
            Every contribution and volunteer hour directly expands our reach to students and families in need.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <Link
            href={`/support-a-cause?cause=${causeCode}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FFA500] hover:bg-[#e59400] text-slate-950 font-extrabold text-sm uppercase tracking-wide transition-colors shadow-md"
          >
            <Heart className="w-4 h-4 fill-slate-950 shrink-0" aria-hidden="true" />
            Donate Now
          </Link>
          <Link
            href="/join-us?interest=volunteer#application-form"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/40 bg-white/10 hover:bg-white/20 text-white font-bold text-sm uppercase tracking-wide transition-colors"
          >
            <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
            Volunteer
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
