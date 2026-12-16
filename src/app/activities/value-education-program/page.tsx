import type { Metadata } from "next";
import Image from "next/image";
import { StoriesOfChange } from "@/components/sections/youth-welfare/StoriesOfChange";
import { ProgramCtaBanner } from "@/components/sections/activities/ProgramCtaBanner";

export const metadata: Metadata = {
  title: "Value Education Program",
  description:
    "Building character, focus, emotional balance, and IQ/EQ/SQ holistic development for school students (Classes 6–12).",
};

const principles = [
  {
    label: "IQ (Intelligence Quotient)",
    icon: "/ValueEducation/iq-icon.png",
    points: ["Logical thinking", "Problem-solving", "Decision making"],
  },
  {
    label: "EQ (Emotional Quotient)",
    icon: "/ValueEducation/eq-icon.png",
    points: ["Emotional strength", "Empathy", "Relationship skills", "Resilience"],
  },
  {
    label: "SQ (Spiritual Quotient)",
    icon: "/ValueEducation/sq-icon.png",
    points: ["Purpose & ethics", "Values", "Inner peace", "Mindfulness"],
  },
];

const whatWeDoPoints = [
  "Self-discipline & determination",
  "Better focus & habit of deep learning",
  "Strong willpower & consistency",
  "Ability to manage time effectively",
  "Healthy emotional balance",
  "Habit of making responsible choices",
  "Ways to overcome social media & mobile addiction",
  "Courage to face failure & bounce back strong",
  "Gratitude, empathy & positive attitude towards life",
];

const impactPoints = [
  "More focused and goal-oriented",
  "Emotionally stable and confident",
  "Disciplined and consistent in studies & life",
  "Aware of values, ethics, and responsibilities",
  "Capable of handling failures, stress & social pressure",
];

const focusLeft = [
  "Building strong determination & self-discipline",
  "Developing good habits & consistency",
  "Enhancing focus & attention span",
  "Overcoming procrastination & distractions",
];

const focusRight = [
  "Managing emotions, stress & failure",
  "Reducing mobile & social media dependency",
  "Cultivating values like empathy, gratitude & honesty",
  "Strengthening students for future leadership roles",
];

const testimonials = [
  {
    name: "Awadhesh Yadav",
    image: "/ValueEducation/Awadhesh_Yadav.png",
    quote:
      "The value education sessions helped me become more honest, kind, and responsible in my daily life, both at school and at home.",
  },
  {
    name: "Madhu Srivastava",
    image: "/ValueEducation/Madhu_Srivastava.png",
    quote:
      "Because of value education, I now think before reacting, listen to others with respect, and try to help classmates instead of making fun of them.",
  },
  {
    name: "Mriduta Chaturvedi",
    image: "/ValueEducation/Mriduta_Chaturvedi.png",
    quote:
      "My story of change began when I applied these values in real situations — now I handle conflicts peacefully, manage my time better, and feel more confident about my future.",
  },
];

export default function ValueEducationProgramPage() {
  return (
    <main className="bg-white">
      <section className="relative w-full overflow-hidden bg-[#003056]">
        <div className="relative w-full aspect-[1440/677] lg:max-h-[760px] overflow-hidden">
          <Image
            src="/ValueEducation/bannerImg.png"
            alt="Value Education Program — Students at Evolve"
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#001d36]/80 via-transparent to-transparent" />
        </div>
        <div className="relative z-10 sm:absolute sm:bottom-6 md:bottom-8 sm:left-6 md:left-10 bg-white sm:bg-white/95 sm:backdrop-blur-sm sm:rounded-lg shadow-md sm:shadow-lg px-5 py-4 sm:px-6 md:px-9 md:py-6 sm:max-w-lg border-b border-slate-200 sm:border-0">
          <p className="uppercase font-heading font-bold tracking-widest text-xs sm:text-xl md:text-2xl text-[#0067A5]">
            Let&apos;s Build a
          </p>
          <h1 className="font-heading font-bold uppercase text-2xl sm:text-4xl md:text-5xl text-[#004476] leading-tight">
            Value-Driven Generation
          </h1>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-6 md:px-14 max-w-5xl">
          <h2 className="section-title mb-8">Value Education Program</h2>
          <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed">
            <p className="font-semibold text-[#003056]">
              Nurturing Character, Discipline &amp; Purpose in the Next Generation
            </p>
            <p>
              Youth today grow up amid constant digital distraction, emotional stress, and rapid
              social change. Alongside academic learning, emotional resilience, ethics, and focus
              are essential for lifelong success.
            </p>
            <p>
              Evolve Sangh Foundation conducts the Value Education Program specifically for students
              in classes 6 to 12, shaping self-disciplined, empathetic, and confident future leaders.
            </p>
          </div>
        </div>
      </section>

      <section className="pt-4 pb-0 bg-white">
        <h2 className="section-title mb-4">Our Core Principle</h2>
        <p className="text-center text-slate-600 text-base md:text-lg mb-8 px-4">
          We focus on enhancing three essential human qualities in every student:
        </p>

        <div className="bg-[#0060a8] py-10 px-4 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {principles.map((p) => (
              <div key={p.label} className="flex flex-col bg-[#fcf8ef] rounded-xl p-6 shadow-sm">
                <p className="uppercase text-center text-slate-900 font-bold text-sm mb-4">
                  {p.label}
                </p>

                <div className="flex flex-row items-center justify-center gap-5">
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <Image src={p.icon} alt={p.label} fill className="object-contain" sizes="48px" />
                  </div>
                  <ul className="text-left text-slate-800 list-disc space-y-1 text-sm md:text-base pl-4">
                    {p.points.map((pt) => (
                      <li key={pt} className="capitalize">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#005089] border-t border-white/20 py-4 px-6 text-center">
          <p className="text-white/95 max-w-4xl mx-auto text-sm md:text-base">
            True education is not only about acquiring knowledge — it builds a strong mind,
            compassionate heart, and purposeful soul.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-6 md:px-14 max-w-5xl">
          <h2 className="section-title mb-10">What We Do</h2>
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            <div className="flex-1 space-y-4 text-slate-700 text-base md:text-lg leading-relaxed">
              <p>
                Our sessions use interactive workshops, real-life scenarios, and habit-building
                activities so students develop:
              </p>
              <ul className="list-disc ml-5 space-y-1.5 text-slate-800">
                {whatWeDoPoints.map((pt) => (
                  <li key={pt} className="pl-1">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-shrink-0 w-full lg:w-[360px]">
              <div className="relative w-full lg:w-[360px] h-[280px] lg:h-[380px] rounded-2xl overflow-hidden shadow-md">
                <Image
                  src="/ValueEducation/ImgInnexttopara.png"
                  alt="Value Education classroom session"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 360px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#005fa5] py-12 px-6 md:px-14">
        <h2 className="section-title !text-white mb-8">Impact</h2>
        <div className="max-w-4xl mx-auto text-white text-base md:text-lg leading-relaxed">
          <p className="mb-3 font-medium">Through this program, students become:</p>
          <ul className="list-disc list-inside space-y-1.5 mb-4">
            {impactPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <p className="font-semibold text-[#FFE0A3]">
            They evolve into responsible, capable, value-driven future leaders.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-6 md:px-14 max-w-5xl">
          <h2 className="section-title mb-10">Our Focus</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 text-slate-800 font-semibold text-base md:text-lg">
            <ul className="list-disc list-inside space-y-2.5">
              {focusLeft.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <ul className="list-disc list-inside space-y-2.5">
              {focusRight.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <StoriesOfChange
        title="STORIES OF CHANGE"
        showReadMore={false}
        showViewMore={false}
        stories={testimonials.map((t, i) => ({
          id: `ve-story-${i}`,
          name: t.name,
          quote: `"${t.quote}"`,
          image: t.image,
        }))}
      />

      <ProgramCtaBanner programName="Value Education" causeCode="education" />
    </main>
  );
}
