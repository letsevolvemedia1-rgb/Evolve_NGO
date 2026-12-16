export function VisionMissionSection() {
  return (
    <section id="vision-mission" className="py-14 md:py-20 bg-white scroll-mt-16">
      <div className="container mx-auto px-6 md:px-14 max-w-5xl">
        <h2 className="section-title mb-8 md:mb-12">Vision and Mission</h2>

        <div className="space-y-6 text-slate-700 text-base md:text-lg leading-relaxed">
          <p>
            Evolve Sangh Foundation is committed to transforming the lives of youth from economically
            weaker backgrounds through a three-fold mission:
          </p>

          <ol className="space-y-4 pl-6 list-decimal">
            <li>
              <span className="font-bold text-[#003056]">Living:</span>{" "}
              Ensuring no one sleeps hungry by organizing food, clothing, and basic-needs drives.
            </li>
            <li>
              <span className="font-bold text-[#003056]">Loving:</span>{" "}
              Addressing the mental and emotional health crisis among students through counseling,
              de-addiction programs, and a supportive environment.
            </li>
            <li>
              <span className="font-bold text-[#003056]">Learning:</span>{" "}
              Enabling academic and career success through free education, skill development,
              mentoring, and Youth Welfare Centers.
            </li>
          </ol>

          <p className="p-5 rounded-xl bg-slate-50 border-l-4 border-[#0067A5] font-medium text-slate-800">
            To build a compassionate and empowered society where every underprivileged student
            receives holistic support—nourishment for the body, education for the mind, and
            guidance for the soul.
          </p>
        </div>
      </div>
    </section>
  );
}
