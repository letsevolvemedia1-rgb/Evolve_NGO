import type { Metadata } from "next";
import Image from "next/image";
import { InterventionsTabs, type InterventionItem } from "@/components/sections/youth-welfare/InterventionsTabs";
import { ProgramHeroSlider } from "@/components/sections/activities/ProgramHeroSlider";
import { ProgramCtaBanner } from "@/components/sections/activities/ProgramCtaBanner";

export const metadata: Metadata = {
  title: "Skill Development Program",
  description:
    "Equipping underserved youth with coding, digital literacy, employability coaching, and career readiness skills.",
};

const skillInterventions: InterventionItem[] = [
  {
    id: "digital-technical",
    label: "DIGITAL & TECHNICAL SKILLS TRAINING",
    description:
      "Basic & Advanced Computer Training\nCoding & Software Development Fundamentals\nIndustry-Oriented Digital Tools & Technology Skills",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
      </svg>
    ),
  },
  {
    id: "employability",
    label: "EMPLOYABILITY & CAREER READINESS",
    description:
      "Resume Writing, Interview Preparation & Communication Skills\nSoft Skills Training For Workplace Readiness\nPersonality Development And Professional Etiquette Workshops",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    id: "vocational",
    label: "VOCATIONAL & PROFESSIONAL TRAINING",
    description:
      "Hands-On Vocational Training In High-Demand Trades\nCertification Programs For Skilled Employment\nIndustry-Aligned Courses For Sustainable Livelihoods",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-3.06a1.5 1.5 0 010-2.58l5.1-3.06a1.5 1.5 0 011.639.02l4.907 3.06a1.5 1.5 0 010 2.54l-4.907 3.06a1.5 1.5 0 01-1.639.02zM4.5 17.5l6.42-3.86a1.5 1.5 0 011.639.02L19.5 17.5" />
      </svg>
    ),
  },
  {
    id: "mentorship-industry",
    label: "MENTORSHIP & INDUSTRY EXPOSURE",
    description:
      "Connecting Youth With Industry Mentors And Professionals\nIndustry Visits, Workshops & Real-World Project Exposure\nGuidance On Career Paths, Higher Education & Skill Specialization",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    id: "entrepreneurship",
    label: "ENTREPRENEURSHIP & LEADERSHIP SUPPORT",
    description:
      "Entrepreneurship Awareness And Startup Incubation Support\nLeadership Development Programs And Team-Building Activities\nFinancial Literacy And Business Planning Workshops",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5" />
      </svg>
    ),
  },
];

const skillWhatWeDo = [
  "Evolve Sangh Foundation's Skill Development & Training Programs empower underserved youth with essential technical, digital, and professional skills to enhance employability, boost confidence, and support long-term career growth.",
  "We provide hands-on training, mentorship, industry-relevant learning pathways, and career guidance — helping students become confident, future-ready, and capable of pursuing meaningful opportunities in a competitive world.",
];

const skillFocus = [
  "Bridge the skill-gap for underserved youth",
  "Provide digital education and future-ready skillsets",
  "Strengthen employability & career confidence",
  "Support pathways to jobs, internships, or entrepreneurship",
  "Promote personal, social & professional development",
  "Reduce economic inequality through career empowerment",
  "Create confident, skilled and responsible young citizens",
];

const heroSlides = ["/SkillDev/Slider.png", "/SkillDev/Slider2.png"];

export default function SkillDevelopmentProgramPage() {
  return (
    <main className="w-full bg-white font-sans text-slate-800">
      <ProgramHeroSlider
        slides={heroSlides}
        eyebrow="Learning · Career Empowerment"
        title="Skill Development Program"
        subtitle="Hands-on digital skills, coding training, and interview preparation for underserved youth."
      />

      <section className="container mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-16 max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide">
            Why Skill Development?
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          <div className="w-full lg:w-2/5 flex justify-center shrink-0">
            <div className="relative w-full max-w-[300px] aspect-square">
              <Image src="/SkillDev/Why.png" alt="Why Skill Development" fill sizes="300px" className="object-contain" />
            </div>
          </div>

          <div className="w-full lg:w-3/5 space-y-4 text-sm md:text-base text-slate-700 leading-relaxed">
            <p>
              In an ever-evolving world, formal education alone is not enough — today&apos;s youth
              need practical skills, digital competency, and real-world industry exposure to thrive.
            </p>
            <p>
              Millions of hardworking young people face barriers due to financial limitations, lack of
              training resources, and minimal professional mentorship.
            </p>
            <p>
              Equipping young people with future-ready skills unlocks sustainable livelihoods,
              dignity, and economic independence.
            </p>
          </div>
        </div>
      </section>

      <InterventionsTabs items={skillInterventions} fullWidth={true} />

      <section className="w-full py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide text-center mb-10">
            What We Do
          </h2>

          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-14">
            <div className="w-full md:w-1/2 order-2 md:order-1 space-y-4 text-sm md:text-base text-slate-700 leading-relaxed">
              {skillWhatWeDo.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="w-full md:w-1/2 order-1 md:order-2">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-md">
                <Image src="/SkillDev/WHATWeDo.png" alt="What We Do" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full">
        <div className="w-full bg-[#005089] py-4">
          <div className="container mx-auto px-4 md:px-8 lg:px-16">
            <h2 className="text-xl md:text-2xl font-extrabold text-white uppercase tracking-wider text-center">
              Our Focus
            </h2>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-8 lg:px-16 py-10 md:py-16 bg-white max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-14">
            <div className="w-full md:w-5/12">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-md">
                <Image src="/SkillDev/OurFocus.png" alt="Our Focus" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
              </div>
            </div>

            <div className="w-full md:w-7/12">
              <ul className="space-y-3">
                {skillFocus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-800 font-medium text-sm md:text-base leading-relaxed">
                    <span className="text-[#005089] mt-0.5 shrink-0 font-bold">&bull;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide text-center mb-10">
            Glimpses
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              "/SkillDev/glimes.png",
              "/SkillDev/glimes2.png",
              "/SkillDev/glimes3.png",
              "/SkillDev/glimes4.png",
            ].map((src, i) => (
              <div key={src} className="relative aspect-square bg-[#fdefd1] rounded-lg overflow-hidden shadow-sm">
                <Image src={src} alt={`Skill Development Glimpse ${i + 1}`} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProgramCtaBanner programName="Skill Development" causeCode="future" />
    </main>
  );
}
