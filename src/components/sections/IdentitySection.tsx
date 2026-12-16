import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { ORGANIZATION } from "@/data/organization";

export function IdentitySection() {
  return (
    <section id="identity" className="py-0 bg-white scroll-mt-16">
      <div className="w-full bg-[#0067A5] py-5 mb-12 md:mb-16">
        <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white text-center uppercase tracking-wide">
          Our Identity
        </h2>
      </div>

      <div className="container mx-auto px-6 md:px-14 max-w-6xl pb-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 items-center">
          <div className="relative w-full h-[280px] md:h-[360px]">
            <Image
              src="/About/OurIdentity.webp"
              alt="Evolve Sangh Foundation Identity"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-contain"
            />
          </div>

          <div className="space-y-5">
            <p className="text-slate-700 text-base md:text-lg leading-relaxed">
              {ORGANIZATION.name} is a {ORGANIZATION.legalType} dedicated to uplifting
              underprivileged youth in India. Our mission-driven programs cater to students who
              lack basic necessities, educational resources, or emotional support. Through
              grassroots initiatives like free food distribution in slums, midday meals in schools,
              stationery drives, and personalized career mentoring, we aim to break the cycle of
              poverty and despair. Our Youth Welfare Centers provide holistic care—including hostel
              accommodation, nutritious food, coaching, mental wellness, and value-based education.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C8E8FF]/60 text-[#003056] text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#0067A5]" aria-hidden="true" />
                PAN: {ORGANIZATION.pan}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">
                80G: {ORGANIZATION.section80G}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
