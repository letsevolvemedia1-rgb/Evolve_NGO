import Image from "next/image";
import Link from "next/link";

export function AboutHero() {
  return (
    <section className="relative w-full bg-[#003056] overflow-hidden">
      <div className="relative w-full aspect-[4/3] sm:aspect-auto sm:h-[460px] md:h-[540px] overflow-hidden">
        <Image
          src="/About/Hero.jpeg"
          alt="Evolve Sangh Foundation — Youth Empowerment"
          fill
          sizes="100vw"
          className="object-cover object-[center_20%]"
          priority
        />
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#001d36]/95 via-[#001d36]/55 to-transparent" />
      </div>
      <div className="relative z-10 bg-gradient-to-b from-[#002847] to-[#003056] sm:bg-none sm:absolute sm:inset-0 sm:pointer-events-none">
        <div className="container mx-auto px-5 py-5 sm:py-0 sm:h-full sm:px-6 md:px-14 flex items-end sm:pb-10 md:pb-14">
          <div className="sm:pointer-events-auto max-w-3xl space-y-2.5 sm:space-y-3 text-white">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[#FFE0A3] text-[10px] sm:text-xs font-bold uppercase tracking-widest">
              Section 8 Non-Profit · Serving Since 2022
            </span>
            <h1 className="font-league-gothic text-3xl sm:text-5xl md:text-6xl uppercase tracking-wide leading-[0.95]">
              About Evolve Sangh Foundation
            </h1>
            <p className="text-slate-100 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
              Dedicated to empowering underprivileged youth across India through nourishment,
              holistic education, value-based mentorship, and community welfare.
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-1 text-xs sm:text-sm font-bold">
              <Link href="#vision-mission" className="px-3.5 py-2 sm:px-4 rounded-lg bg-[#FFA500] text-slate-950 hover:bg-[#e59400] transition-colors">
                Vision &amp; Mission
              </Link>
              <Link href="#reports" className="px-3.5 py-2 sm:px-4 rounded-lg border border-white/40 bg-white/10 text-white hover:bg-white/20 transition-colors">
                3-Year Audit Reports
              </Link>
              <Link href="#project-locations" className="px-3.5 py-2 sm:px-4 rounded-lg border border-white/40 bg-white/10 text-white hover:bg-white/20 transition-colors">
                9 Project Centers
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
