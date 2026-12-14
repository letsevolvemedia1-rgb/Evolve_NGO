import Image from "next/image";
import Link from "next/link";

export function AboutHero() {
  return (
    <section className="relative w-full h-[380px] sm:h-[460px] md:h-[540px] bg-[#003056] overflow-hidden">
      <Image
        src="/About/Hero.jpeg"
        alt="Evolve Sangh Foundation — Youth Empowerment"
        fill
        sizes="100vw"
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#001d36]/95 via-[#001d36]/55 to-transparent" />
      <div className="relative z-10 h-full container mx-auto px-6 md:px-14 flex items-end pb-10 md:pb-14">
        <div className="max-w-3xl space-y-3 text-white">
          <span className="inline-block px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[#FFE0A3] text-xs font-bold uppercase tracking-widest">
            Section 8 Non-Profit · Serving Since 2022
          </span>
          <h1 className="font-league-gothic text-4xl sm:text-6xl md:text-7xl uppercase tracking-wide leading-[0.95]">
            About Evolve Sangh Foundation
          </h1>
          <p className="text-slate-100 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
            Dedicated to empowering underprivileged youth across India through nourishment,
            holistic education, value-based mentorship, and community welfare.
          </p>
          <div className="flex flex-wrap gap-3 pt-1 text-xs sm:text-sm font-bold">
            <Link href="#vision-mission" className="px-4 py-2 rounded-lg bg-[#FFA500] text-slate-950 hover:bg-[#e59400] transition-colors">
              Vision &amp; Mission
            </Link>
            <Link href="#reports" className="px-4 py-2 rounded-lg border border-white/40 bg-white/10 text-white hover:bg-white/20 transition-colors">
              3-Year Audit Reports
            </Link>
            <Link href="#project-locations" className="px-4 py-2 rounded-lg border border-white/40 bg-white/10 text-white hover:bg-white/20 transition-colors">
              9 Project Centers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
