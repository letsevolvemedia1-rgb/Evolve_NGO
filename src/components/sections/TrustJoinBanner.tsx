import Link from "next/link";
import { ArrowRight, FileCheck2, Handshake, ShieldCheck } from "lucide-react";
import { ORGANIZATION } from "@/data/organization";

export function TrustJoinBanner() {
  return (
    <section className="py-14 md:py-20 bg-[#003056] text-white">
      <div className="container mx-auto px-6 md:px-14 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="rounded-2xl bg-white/10 border border-white/15 p-7 md:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FFE0A3]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Accountability &amp; Governance
              </span>
              <h2 className="font-heading text-2xl md:text-3xl uppercase font-bold tracking-wide">
                Transparent Stewardship of Every Rupee
              </h2>
              <p className="text-sm md:text-base text-slate-200 leading-relaxed">
                {ORGANIZATION.name} operates as a registered {ORGANIZATION.legalType} with Section 80G
                tax-exemption eligibility (PAN: <strong className="text-white">{ORGANIZATION.pan}</strong> ·
                80G: <strong className="text-white">{ORGANIZATION.section80G}</strong>).
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-1">
              <Link
                href="/about-us#reports"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FFA500] hover:underline"
              >
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                3-Year Audit Reports
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about-us#project-locations"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8E8FF] hover:text-white underline underline-offset-4"
              >
                Explore Our 9 Centers
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#0067A5] to-[#005089] border border-white/15 p-7 md:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C8E8FF]">
                <Handshake className="w-4 h-4" aria-hidden="true" />
                Get Involved
              </span>
              <h2 className="font-heading text-2xl md:text-3xl uppercase font-bold tracking-wide">
                Partner, Volunteer, or Mentor With Us
              </h2>
              <p className="text-sm md:text-base text-slate-100 leading-relaxed">
                Join campus chapters, contribute weekend mentoring hours, apply for internships, or
                collaborate through Corporate CSR initiatives.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/join-us?interest=volunteer#application-form"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFA500] hover:bg-[#e59400] text-slate-950 font-extrabold text-sm uppercase tracking-wide transition-colors"
              >
                Volunteer / Join Us
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/join-us?interest=csr#application-form"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/40 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
              >
                CSR Partnerships
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
