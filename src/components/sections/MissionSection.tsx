import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const DEFAULT_MISSION_BODY =
  "Evolve Sangh Foundation is a Section 8 nonprofit dedicated to uplifting underprivileged youth in India. Our mission-driven programs cater to students who lack basic necessities, educational resources, or emotional support. Through grassroots initiatives like free food distribution in slums, midday meals in schools, stationery drives, and personalized career mentoring, we aim to break the cycle of poverty and despair. Our Youth Welfare Centers provide holistic care—including hostel food, coaching, mental wellness, and value-based education. Anchored in compassion and guided by purpose, we believe every young mind deserves the tools, support, and environment to thrive.";

export function MissionSection({ body }: { body?: string }) {
  const missionCopy = body?.trim() ? body.trim() : DEFAULT_MISSION_BODY;

  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="container mx-auto px-6 md:px-14 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12">
          <div className="w-full md:w-1/3 flex justify-center flex-shrink-0">
            <Image
              src="/nav/evolve-full-logo.png"
              alt="Evolve Sangh Foundation — Living, Loving, Learning"
              width={762}
              height={235}
              className="w-56 sm:w-64 md:w-full max-w-[290px] h-auto object-contain"
            />
          </div>

          <div className="w-full md:w-2/3 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0067A5]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C8E8FF]/60">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                Section 8 Non-Profit
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                80G Tax Exempt
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                9 Active Centers
              </span>
            </div>

            <p className="text-slate-700 text-base md:text-lg leading-relaxed">
              {missionCopy}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 text-[#0067A5] hover:text-[#003056] font-bold text-sm md:text-base transition-colors"
              >
                Read more about our mission
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about-us#reports"
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0067A5] font-semibold text-sm underline underline-offset-4 transition-colors"
              >
                View 3-Year Audit Reports
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
