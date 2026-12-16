import type { Metadata } from "next";
import Image from "next/image";
import { InterventionsTabs, type InterventionItem } from "@/components/sections/youth-welfare/InterventionsTabs";
import { ProgramHeroSlider } from "@/components/sections/activities/ProgramHeroSlider";
import { ProgramCtaBanner } from "@/components/sections/activities/ProgramCtaBanner";

export const metadata: Metadata = {
  title: "Access To Education Initiative",
  description:
    "Supporting first-generation learners with textbooks, digital literacy, after-school coaching, and career mentoring.",
};

const educationInterventions: InterventionItem[] = [
  {
    id: "learning-support",
    label: "LEARNING SUPPORT & ACADEMIC ENRICHMENT",
    description:
      "Academic Guidance And Foundational Learning Sessions\nAfter-School Learning Support For School And College Students\nSTEM Education Support And Digital Literacy Training",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    id: "learning-resources",
    label: "ACCESS TO LEARNING RESOURCES",
    description:
      "Providing Free Textbooks, Study Materials & Stationery To Students\nSetting Up Community Libraries And Reading Corners\nDigital Learning Kits And E-Learning Access For Remote Learners",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    id: "digital-education",
    label: "DIGITAL EDUCATION & TECHNOLOGY ACCESS",
    description:
      "Computer Literacy Programs For First-Generation Learners\nOnline Learning Platforms And Virtual Classroom Access\nTechnology-Enabled Teaching Aids And Smart Learning Tools",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
      </svg>
    ),
  },
  {
    id: "mentorship-career",
    label: "MENTORSHIP & CAREER GUIDANCE",
    description:
      "One-On-One Mentorship Programs With Experienced Professionals\nCareer Counseling, Goal-Setting & Higher Education Guidance\nScholarship Awareness And Application Support",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    id: "community-parental",
    label: "COMMUNITY & PARENTAL ENGAGEMENT",
    description:
      "Parent Awareness Programs On Importance Of Education\nCommunity Mobilization Drives To Reduce School Dropouts\nPartnerships With Schools And Local Bodies For Inclusive Education",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 md:w-16 md:h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
];

const educationWhatWeDo = [
  "Evolve Sangh Foundation's Access to Education Initiative supports economically disadvantaged students to continue their education, excel academically, and unlock their true potential.",
  "We provide learning support, academic mentorship, digital access, and essential educational resources — enabling students to thrive in school, pursue higher education, and gain opportunities that would otherwise remain inaccessible.",
];

const educationFocus = [
  "Enable equal access to quality education for underserved students",
  "Support first-generation learners to transition and excel academically",
  "Provide learning tools, digital access, and academic guidance",
  "Build strong learning foundations and future-ready skills",
  "Reduce dropout rates and create long-term learning opportunities",
  "Promote education as a pathway to dignity, empowerment, and independence",
  "Empower students to lead meaningful, inspired, and purposeful lives",
];

const HERO_IMAGES = [
  "/AccessToEducation/Slider.svg",
  "/AccessToEducation/Slider2.png",
  "/AccessToEducation/Slider3.webp",
];

export default function AccessToEducationPage() {
  return (
    <main className="w-full bg-white font-sans text-slate-800">
      <ProgramHeroSlider
        slides={HERO_IMAGES}
        eyebrow="Learning · Equal Opportunity"
        title="Access To Education Initiative"
        subtitle="Equipping first-generation and underserved learners with study kits, mentorship, and digital access."
      />

      <section className="container mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-16 max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide">
            Why Free Access To Education?
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12">
          <div className="w-full md:w-2/5 flex justify-center">
            <div className="relative w-[240px] h-[240px] md:w-[300px] md:h-[300px]">
              <div className="absolute top-0 left-0 w-36 h-36 md:w-40 md:h-40 rounded-full border-4 border-[#87CEEB] overflow-hidden bg-slate-100 z-10">
                <Image src="/new/Education/Slider2.webp" alt="Students learning" fill sizes="160px" className="object-cover" />
              </div>
              <div className="absolute bottom-0 left-6 w-36 h-36 md:w-40 md:h-40 rounded-full border-4 border-[#00AEFF] overflow-hidden bg-slate-200 z-20">
                <Image src="/new/Education/Slider3.webp" alt="Classroom mentoring" fill sizes="160px" className="object-cover" />
              </div>
              <div className="absolute top-1/4 right-0 w-32 h-32 md:w-36 md:h-36 rounded-full border-4 border-white shadow-lg overflow-hidden bg-slate-300 z-30">
                <Image src="/new/Education/glimse.png" alt="Study kits drive" fill sizes="144px" className="object-cover" />
              </div>
            </div>
          </div>

          <div className="w-full md:w-3/5 space-y-4 text-sm md:text-base text-slate-700 leading-relaxed">
            <p>
              Education is one of the strongest tools for breaking cycles of poverty, empowering
              individuals, and building equitable societies. Yet millions of children remain outside
              formal schooling due to financial constraints, lack of learning materials, and the
              digital divide.
            </p>
            <p>
              Many first-generation learners face additional hurdles — inadequate academic
              mentoring, minimal technology access, and family financial pressure — resulting in high
              dropout rates.
            </p>
            <p>
              Ensuring equal access to education helps every learner pursue their aspirations with
              dignity and confidence.
            </p>
          </div>
        </div>
      </section>

      <InterventionsTabs items={educationInterventions} fullWidth={true} />

      <section className="w-full py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide text-center mb-10">
            What We Do
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-14">
            <div className="w-full md:w-1/2 space-y-4">
              {educationWhatWeDo.map((para) => (
                <p key={para} className="text-sm md:text-base text-slate-700 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
            <div className="w-full md:w-1/2 flex justify-center md:justify-end">
              <div className="relative w-full aspect-video md:aspect-[16/10] max-w-lg rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                <Image src="/new/Education/WhatWedo.png" alt="What We Do" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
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
        <div className="container mx-auto px-4 md:px-8 lg:px-16 py-10 md:py-14 bg-white max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-14">
            <div className="w-full md:w-5/12">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-slate-200">
                <Image src="/new/Education/OurFocus.webp" alt="Our Focus" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
              </div>
            </div>
            <div className="w-full md:w-7/12">
              <ul className="space-y-3">
                {educationFocus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700 text-sm md:text-base leading-relaxed">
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
        <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide text-center mb-8">
            Glimpses
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "/new/Education/glimse.png",
              "/new/Education/glimse2.png",
              "/new/Education/glimes3.png",
              "/new/Education/glimes4.png",
            ].map((src, i) => (
              <div key={src} className="relative aspect-[4/3] bg-slate-200 rounded-lg overflow-hidden shadow-xs">
                <Image src={src} alt={`Access to Education Glimpse ${i + 1}`} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProgramCtaBanner programName="Access to Education" causeCode="education" />
    </main>
  );
}
