import { FileText, Mail, ShieldCheck } from "lucide-react";
import { AUDIT_REPORTS, ORGANIZATION } from "@/data/organization";

export function ProjectReportsSection() {
  const credentials = [
    { label: "Legal Structure", value: ORGANIZATION.legalType },
    { label: "PAN", value: ORGANIZATION.pan },
    { label: "80G Registration", value: ORGANIZATION.section80G },
    ...(ORGANIZATION.cin ? [{ label: "Section 8 CIN", value: ORGANIZATION.cin }] : []),
    ...(ORGANIZATION.registration12A ? [{ label: "12A Registration", value: ORGANIZATION.registration12A }] : []),
    ...(ORGANIZATION.darpanId ? [{ label: "NGO DARPAN ID", value: ORGANIZATION.darpanId }] : []),
  ];

  return (
    <section id="reports" className="py-14 md:py-20 bg-slate-50 border-t border-slate-200 scroll-mt-16">
      <div className="container mx-auto px-6 md:px-14 max-w-6xl space-y-12">
        {/* Legal & Registration Disclosures */}
        <div id="transparency" className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm scroll-mt-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0067A5]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Governance &amp; Legal Disclosures
              </span>
              <h2 className="font-heading text-2xl md:text-4xl uppercase font-bold text-[#003056] mt-1">
                Registered Non-Profit Credentials
              </h2>
            </div>
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 w-fit">
              80G Tax Exemption Active
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {credentials.map((item) => (
              <div key={item.label} className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {item.label}
                </p>
                <p className="text-sm md:text-base font-bold text-[#003056] mt-1 font-mono break-all">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Year Audit Reports */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase font-bold tracking-widest text-[#0067A5] bg-[#C8E8FF]/60 px-3 py-1 rounded-full">
              Financial Accountability
            </span>
            <h2 className="section-title mt-4 mb-3">3-Year Audit Reports</h2>
            <p className="text-slate-600 text-sm md:text-base">
              Review our audited annual statements covering the past three financial years.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AUDIT_REPORTS.map((report) => (
              <div
                key={report.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="bg-[#0067A5] text-white px-5 py-3.5 flex items-center justify-between">
                    <span className="font-heading text-lg uppercase font-bold tracking-wide">
                      {report.financialYear}
                    </span>
                    <FileText className="w-5 h-5 text-[#FFE0A3]" aria-hidden="true" />
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-heading text-lg font-bold uppercase text-[#003056] leading-snug">
                      {report.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {report.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  {report.pdfPath ? (
                    <a
                      href={report.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-[#0067A5] hover:bg-[#003056] text-white font-bold text-sm transition-colors"
                    >
                      <FileText className="w-4 h-4" aria-hidden="true" />
                      Download Audit Report (PDF)
                    </a>
                  ) : (
                    <a
                      href={`mailto:${ORGANIZATION.email}?subject=${encodeURIComponent(`Request for ${report.financialYear} Audit Report`)}`}
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg border border-[#0067A5] text-[#0067A5] hover:bg-[#0067A5] hover:text-white font-bold text-sm transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Request Report Copy
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
