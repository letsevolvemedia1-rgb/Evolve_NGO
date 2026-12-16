import type { Metadata } from "next";
import Image from "next/image";
import { InterventionsTabs, type InterventionItem } from "@/components/sections/youth-welfare/InterventionsTabs";
import { ProgramCtaBanner } from "@/components/sections/activities/ProgramCtaBanner";

export const metadata: Metadata = {
  title: "Cloth Distribution",
  description:
    "Seasonal clothing, blankets, books, and essentials distributed with dignity to underserved families.",
};

const clothInterventions: InterventionItem[] = [
  {
    id: "distribution",
    label: "CLOTHING DISTRIBUTION TO COMMUNITIES",
    description:
      "Providing clean & usable clothing to children, youth, and families\nSeasonal support drives (winter wear, summer clothing, blankets)\nSpecial focus on slum regions & underserved rural communities",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    id: "donation-drives",
    label: "STUDENT & COMMUNITY DONATION DRIVES",
    description:
      "Mobilising college students and residential communities to donate pre-loved items\nOrganising campus drives, collection camps & awareness sessions\nPartnering with institutions to build a culture of compassionate giving",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    id: "toys-books",
    label: "TOYS, BOOKS & ESSENTIALS",
    description:
      "Collecting and redistributing toys, books, stationery, and learning materials\nEnsuring children receive resources that support education and play\nReducing landfill waste by giving usable goods a meaningful second life",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
];

const focusPoints = [
  "Ensure access to clothing & basic essentials for underserved families",
  "Restore dignity, warmth, and comfort to those in need",
  "Promote responsible giving and sustainable reuse culture",
  "Engage youth and communities in compassion-driven contribution",
  "Reduce waste by channeling resources to where they matter most",
  "Support children's emotional, social, and educational development",
  "Build a kinder and more inclusive community ecosystem",
];

const glimpseImages = [
  { src: "/ClothDistribution/Glimpses1.jpeg", alt: "Cloth distribution glimpse 1" },
  { src: "/ClothDistribution/Glimpses2.jpeg", alt: "Cloth distribution glimpse 2" },
  { src: "/ClothDistribution/Glimpses3.jpeg", alt: "Cloth distribution glimpse 3" },
  { src: "/ClothDistribution/Glimpses4.jpeg", alt: "Cloth distribution glimpse 4" },
];

export default function ClothDistributionPage() {
  return (
    <main className="w-full bg-white font-sans text-slate-800">
      <section className="relative w-full bg-[#003056] overflow-hidden">
        <div className="relative w-full aspect-[1714/1005] sm:aspect-auto sm:h-[420px] md:h-[520px] overflow-hidden">
          <Image
            src="/ClothDistribution/hero-banner.jpg"
            alt="Cloth Distribution — Evolve Sangh Foundation"
            fill
            className="object-cover object-[center_20%]"
            priority
            sizes="100vw"
          />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#001d36]/95 via-[#001d36]/45 to-transparent" />
        </div>
        <div className="relative z-10 bg-gradient-to-b from-[#002847] to-[#003056] sm:bg-none sm:absolute sm:inset-0 sm:pointer-events-none">
          <div className="container mx-auto px-5 py-4 sm:py-0 sm:h-full sm:px-6 md:px-14 flex items-end sm:pb-12">
            <div className="max-w-2xl text-white space-y-1.5 sm:space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[#FFE0A3] text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                Living · Dignity &amp; Warmth
              </span>
              <h1 className="font-league-gothic text-3xl sm:text-5xl md:text-6xl uppercase tracking-wide leading-[0.95]">
                Cloth Distribution
              </h1>
              <p className="text-slate-100 text-xs sm:text-sm md:text-base max-w-xl">
                Channeling seasonal clothing, blankets, books, and essentials to underserved communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-6 md:px-14 max-w-4xl text-center">
          <h2 className="section-title mb-8">Why Cloth Dignity?</h2>
          <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed text-left md:text-center">
            <p>
              Access to clean and comfortable clothing is a basic human need — essential for dignity,
              confidence, and well-being. Yet millions of underserved individuals, especially children
              living in slums and low-income communities, struggle to meet this necessity.
            </p>
            <p>
              Seasonal hardships and unstable incomes force vulnerable families to compromise on
              warmth and clothing, impacting children&apos;s health and confidence.
            </p>
            <p>
              Through collective effort, usable clothes, books, and essentials are redirected from
              campuses and households directly to families who need them most.
            </p>
          </div>
        </div>
      </section>

      <InterventionsTabs items={clothInterventions} fullWidth={true} />

      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-6 md:px-14 max-w-4xl text-center">
          <h2 className="section-title mb-8">What We Do</h2>
          <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed text-left md:text-center">
            <p>
              Evolve Sangh Foundation&apos;s Cloth Distribution Drive ensures that underprivileged
              families and children receive essential clothing and seasonal support with dignity.
            </p>
            <p>
              We collect clean pre-loved clothes, blankets, toys, and books from compassionate donors,
              colleges, and neighborhoods — distributing them thoughtfully across slum and rural areas.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#005fa5] py-12 px-6 md:px-16 lg:px-24">
        <h2 className="section-title !text-white mb-8">Our Focus</h2>
        <ul className="max-w-2xl mx-auto space-y-3 text-white text-base md:text-lg leading-relaxed">
          {focusPoints.map((pt) => (
            <li key={pt} className="flex items-start gap-3">
              <span className="shrink-0 mt-0.5">&bull;</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <h2 className="section-title mb-10">Glimpses</h2>
        <div className="container mx-auto px-6 md:px-14 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {glimpseImages.map((img) => (
              <div key={img.src} className="relative aspect-square rounded-lg overflow-hidden bg-[#ffebc6] shadow-sm">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProgramCtaBanner programName="Cloth Distribution" causeCode="food" />
    </main>
  );
}
