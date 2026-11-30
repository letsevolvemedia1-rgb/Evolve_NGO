"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  HelpCircle,
  Mail,
  MapPin,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  HERITAGE_WALK_CONTACT_EMAIL,
  HERITAGE_WALK_FAQS,
  SELECTED_NEXT_STEPS,
  SELECTED_STUDENTS,
} from "@/data/heritage-walk-selected-students";
import { downloadSelectedStudentsPdf } from "@/lib/heritage-walk-pdf";

const PAGE_SIZE = 10;

function getVisiblePageNumbers(current: number, total: number): Array<number | "ellipsis"> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: Array<number | "ellipsis"> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("ellipsis");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push("ellipsis");
  pages.push(total);
  return pages;
}

const STEP_ICONS = [
  <Mail key="mail" className="w-5 h-5 text-[#0067A5]" aria-hidden="true" />,
  <BookOpen key="book" className="w-5 h-5 text-[#FFA500]" aria-hidden="true" />,
  <CheckCircle2 key="check" className="w-5 h-5 text-emerald-600" aria-hidden="true" />,
  <MapPin key="map" className="w-5 h-5 text-[#00BCD4]" aria-hidden="true" />,
];

export function SelectedStudentsSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedInstitution, setSelectedInstitution] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [openFaqId, setOpenFaqId] = useState<string | null>(HERITAGE_WALK_FAQS[0]?.id ?? null);

  const totalSelected = SELECTED_STUDENTS.length;

  const institutions = useMemo(() => {
    const unique = Array.from(new Set(SELECTED_STUDENTS.map((s) => s.institution)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, []);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SELECTED_STUDENTS.filter((student) => {
      if (selectedInstitution !== "ALL" && student.institution !== selectedInstitution) {
        return false;
      }
      if (!q) return true;
      return (
        student.name.toLowerCase().includes(q) ||
        student.institution.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedInstitution]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedStudents = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredStudents.slice(start, start + PAGE_SIZE);
  }, [filteredStudents, safePage]);

  const hasActiveFilters = searchQuery.trim() !== "" || selectedInstitution !== "ALL";

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleInstitutionChange = (value: string) => {
    setSelectedInstitution(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedInstitution("ALL");
    setCurrentPage(1);
  };

  const handleDownloadPdf = () => {
    const listToExport = hasActiveFilters ? filteredStudents : SELECTED_STUDENTS;
    const subtitleParts: string[] = [];
    if (selectedInstitution !== "ALL") {
      subtitleParts.push(`Institution: ${selectedInstitution}`);
    }
    if (searchQuery.trim()) {
      subtitleParts.push(`Search: "${searchQuery.trim()}"`);
    }
    downloadSelectedStudentsPdf(listToExport, {
      subtitle: subtitleParts.length > 0 ? subtitleParts.join(" | ") : undefined,
    });
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const showingFrom = filteredStudents.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const showingTo = Math.min(safePage * PAGE_SIZE, filteredStudents.length);

  return (
    <>
      {/* ── SELECTED STUDENTS ANNOUNCEMENT BANNER ── */}
      <section
        id="selected-students"
        aria-labelledby="selected-students-heading"
        className="py-16 md:py-24 bg-gradient-to-br from-[#003056] via-[#004476] to-[#0067A5] text-white border-b border-[#005089] scroll-mt-16"
      >
        <div className="container mx-auto px-4 md:px-12 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy & Announcement */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-300/40 text-emerald-200 text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                  Selection Results Announced
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#C8E8FF] text-xs font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5 text-[#FFA500]" aria-hidden="true" />
                  Heritage Walk 2026 – Selected Students
                </span>
              </div>

              <h2
                id="selected-students-heading"
                className="font-league-gothic text-4xl sm:text-5xl md:text-6xl uppercase tracking-wide text-white leading-none"
              >
                Congratulations to Our Selected Students!
              </h2>

              <div
                className="space-y-4 text-slate-100 text-base md:text-lg leading-relaxed"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                <p>
                  Evolve Sangh Foundation is delighted to announce the list of students selected
                  for the Heritage Walk – South India Tour 2026.
                </p>
                <p className="text-slate-200 text-sm md:text-base leading-relaxed">
                  After successfully completing the registration and selection process, we are
                  excited to welcome the selected participants for an enriching journey exploring
                  India&apos;s historical, cultural and architectural heritage.
                </p>
                <p className="font-semibold text-[#FFA500] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Congratulations to all the selected candidates!
                </p>
              </div>

              {/* Dynamic Count + Status Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#FFA500] text-slate-950 flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#C8E8FF] font-semibold">
                      Total Selected Students
                    </p>
                    <p className="font-league-gothic text-3xl text-white tracking-wide leading-none mt-1">
                      {totalSelected}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-emerald-500 text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#C8E8FF] font-semibold">
                      Announcement Status
                    </p>
                    <p className="font-heading text-lg uppercase text-white tracking-wide mt-0.5">
                      Official List Published
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  variant="warning"
                  size="lg"
                  onClick={() => scrollToId("selected-candidates")}
                  className="text-slate-950 font-bold shadow-lg"
                >
                  View Selected Candidates
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleDownloadPdf}
                  className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white gap-2"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download Selected List (PDF)
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={() => scrollToId("what-happens-next")}
                  className="text-[#C8E8FF] hover:text-white hover:bg-white/10"
                >
                  What Happens Next →
                </Button>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-slate-900">
                <div className="relative h-72 sm:h-80 lg:h-[420px] w-full">
                  <Image
                    src="/HeritageWalk/glimpse-students.jpg"
                    alt="College students participating in Evolve Sangh Foundation Heritage Walk"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-[#FFA500] text-slate-950">
                    South India Tour 2026
                  </span>
                  <p className="font-heading text-lg md:text-xl uppercase tracking-wide text-white">
                    A Journey of Heritage, Culture &amp; Fellowship
                  </p>
                  <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                    Warmest congratulations to every selected participant joining us this year.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SELECTED CANDIDATES DIRECTORY ── */}
      <section
        id="selected-candidates"
        aria-labelledby="selected-candidates-heading"
        className="py-16 md:py-24 bg-[#f8fafc] border-b border-slate-200 scroll-mt-16"
      >
        <div className="container mx-auto px-4 md:px-12 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#0067A5] bg-[#C8E8FF]/60 px-3 py-1 rounded-full">
              Official Selection Directory
            </span>
            <h2 id="selected-candidates-heading" className="section-title mt-4 mb-4">
              Selected Candidates
            </h2>
            <div className="w-20 h-1 bg-[#0067A5] mx-auto mb-5" />
            <p
              className="text-slate-600 text-base md:text-lg leading-relaxed"
              style={{ fontFamily: "'Open Sans', sans-serif" }}
            >
              Search by student name or filter by institution below. Total selected candidates:{" "}
              <strong className="text-[#003056]">{totalSelected}</strong>.
            </p>
          </div>

          {/* Search, Institution Filter & Download Bar */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 md:p-6 mb-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center">
              {/* Search Input */}
              <div className="md:col-span-5 relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search by student name or institution..."
                  aria-label="Search selected candidates by student name or institution"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5]"
                />
              </div>

              {/* Institution Filter */}
              <div className="md:col-span-4 relative">
                <Filter
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={selectedInstitution}
                  onChange={(e) => handleInstitutionChange(e.target.value)}
                  aria-label="Filter candidates by college or institution"
                  className="w-full pl-10 pr-8 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5]"
                >
                  <option value="ALL">All Colleges / Institutions ({institutions.length})</option>
                  {institutions.map((inst) => (
                    <option key={inst} value={inst}>
                      {inst}
                    </option>
                  ))}
                </select>
              </div>

              {/* Download PDF Button */}
              <div className="md:col-span-3 flex justify-stretch md:justify-end">
                <Button
                  type="button"
                  variant="default"
                  onClick={handleDownloadPdf}
                  className="w-full md:w-auto bg-[#0067A5] hover:bg-[#005089] text-white gap-2"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  {hasActiveFilters ? "Download Filtered PDF" : "Download List (PDF)"}
                </Button>
              </div>
            </div>

            {/* Active Count & Reset */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs md:text-sm text-slate-600">
              <div className="flex flex-wrap items-center gap-2">
                <span>
                  Showing <strong className="text-slate-900">{showingFrom}</strong>–
                  <strong className="text-slate-900">{showingTo}</strong> of{" "}
                  <strong className="text-slate-900">{filteredStudents.length}</strong>{" "}
                  {hasActiveFilters ? "matching" : "selected"} candidates
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#C8E8FF]/60 text-[#003056] font-semibold text-xs">
                  Total Selected: {totalSelected}
                </span>
              </div>

              {hasActiveFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleResetFilters}
                  className="text-[#0067A5] hover:text-[#003056] hover:bg-slate-100 h-8 px-2.5 gap-1"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear filters
                </Button>
              )}
            </div>
          </div>

          {/* Directory Results */}
          {filteredStudents.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3 shadow-sm">
              <p className="font-heading text-xl uppercase text-slate-800">
                No Matching Candidates Found
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                No candidates match your current search or institution filter. Try adjusting your
                search terms or clearing the filters.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleResetFilters}
                className="bg-white text-slate-700 border-slate-300 hover:bg-slate-100 hover:text-slate-900"
              >
                Reset Search &amp; Filters
              </Button>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden md:block bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0067A5] text-white text-xs uppercase font-heading tracking-wider">
                      <th scope="col" className="py-4 px-6 w-28">
                        Serial No.
                      </th>
                      <th scope="col" className="py-4 px-6">
                        Student Name
                      </th>
                      <th scope="col" className="py-4 px-6">
                        College / Institution
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                    {paginatedStudents.map((student) => (
                      <tr
                        key={student.serialNumber}
                        className="hover:bg-[#C8E8FF]/20 transition-colors"
                      >
                        <td className="py-3.5 px-6 font-mono font-semibold text-[#003056]">
                          {String(student.serialNumber).padStart(2, "0")}
                        </td>
                        <td className="py-3.5 px-6 font-semibold text-slate-900">
                          {student.name}
                        </td>
                        <td className="py-3.5 px-6 text-slate-700">{student.institution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card List */}
              <div className="grid grid-cols-1 gap-3 md:hidden">
                {paginatedStudents.map((student) => (
                  <div
                    key={student.serialNumber}
                    className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-start gap-3"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0067A5] text-white font-mono text-xs font-bold shrink-0">
                      {String(student.serialNumber).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-slate-900 text-base leading-snug">
                        {student.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1">{student.institution}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Selected candidates pagination"
                  className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-white rounded-xl border border-slate-200 px-4 py-3 shadow-sm"
                >
                  <p className="text-xs md:text-sm text-slate-600">
                    Page <strong className="text-slate-900">{safePage}</strong> of{" "}
                    <strong className="text-slate-900">{totalPages}</strong>
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      aria-label="Previous page"
                      className="gap-1 bg-white text-slate-700 border-slate-300 hover:bg-slate-100 hover:text-slate-900"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      Prev
                    </Button>

                    {getVisiblePageNumbers(safePage, totalPages).map((entry, idx) =>
                      entry === "ellipsis" ? (
                        <span
                          key={`ellipsis-${idx}`}
                          aria-hidden="true"
                          className="px-2 text-slate-400 select-none text-sm"
                        >
                          &hellip;
                        </span>
                      ) : (
                        <Button
                          key={entry}
                          type="button"
                          variant={entry === safePage ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(entry)}
                          aria-label={`Page ${entry}`}
                          aria-current={entry === safePage ? "page" : undefined}
                          className={cn(
                            "min-w-[36px] border-slate-300",
                            entry === safePage
                              ? "bg-[#0067A5] text-white border-[#0067A5] hover:bg-[#005089]"
                              : "bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900",
                          )}
                        >
                          {entry}
                        </Button>
                      ),
                    )}

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={safePage >= totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      aria-label="Next page"
                      className="gap-1 bg-white text-slate-700 border-slate-300 hover:bg-slate-100 hover:text-slate-900"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </Button>
                  </div>
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      {/* ── WHAT HAPPENS NEXT? + IMPORTANT NOTICE ── */}
      <section
        id="what-happens-next"
        aria-labelledby="what-happens-next-heading"
        className="py-16 md:py-24 bg-white border-b border-slate-200 scroll-mt-16"
      >
        <div className="container mx-auto px-4 md:px-12 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs uppercase font-bold tracking-widest text-[#0067A5] bg-[#C8E8FF]/60 px-3 py-1 rounded-full">
              Instructions for Selected Candidates
            </span>
            <h2 id="what-happens-next-heading" className="section-title mt-4 mb-4">
              What Happens Next?
            </h2>
            <div className="w-20 h-1 bg-[#0067A5] mx-auto mb-5" />
            <p
              className="text-slate-600 text-base md:text-lg leading-relaxed"
              style={{ fontFamily: "'Open Sans', sans-serif" }}
            >
              Please follow these steps carefully to complete your confirmation for the Heritage
              Walk – South India Tour 2026.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SELECTED_NEXT_STEPS.map((step, index) => (
              <div
                key={step.stepNumber}
                className="relative bg-slate-50 rounded-xl border border-slate-200 p-6 hover:border-[#0067A5] hover:shadow-lg transition-all flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#0067A5] text-white">
                    {step.stepNumber}
                  </span>
                  <span className="font-league-gothic text-3xl text-slate-300 leading-none">
                    0{index + 1}
                  </span>
                </div>
                <div className="w-11 h-11 rounded-lg bg-white border border-slate-200 flex items-center justify-center mb-4 shadow-xs">
                  {STEP_ICONS[index]}
                </div>
                <h3 className="font-heading text-lg uppercase font-bold text-[#003056] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Highlighted Important Notice */}
          <div
            role="note"
            aria-label="Important announcement for selected candidates"
            className="mt-10 rounded-2xl border-2 border-[#FFA500]/60 bg-amber-50/90 p-6 md:p-8 shadow-sm"
          >
            <div className="flex flex-col md:flex-row items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#FFA500] text-slate-950 flex items-center justify-center shrink-0">
                <AlertCircle className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-3 text-slate-800">
                <h3 className="font-heading text-xl uppercase font-bold text-[#003056] tracking-wide">
                  Important Announcement &amp; Notice
                </h3>
                <p
                  className="text-sm md:text-base leading-relaxed text-slate-700"
                  style={{ fontFamily: "'Open Sans', sans-serif" }}
                >
                  Selection in the published list is subject to completion of the participation
                  confirmation process. All selected candidates are requested to check their
                  registered email addresses, including the spam folder, for further instructions.
                </p>
                <p
                  className="text-sm md:text-base leading-relaxed text-slate-800 font-medium"
                  style={{ fontFamily: "'Open Sans', sans-serif" }}
                >
                  For any queries, contact the Evolve Sangh Foundation Heritage Walk coordination
                  team at{" "}
                  <a
                    href={`mailto:${HERITAGE_WALK_CONTACT_EMAIL}`}
                    className="text-[#0067A5] font-bold underline hover:text-[#003056]"
                  >
                    {HERITAGE_WALK_CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ SECTION ── */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="py-16 md:py-24 bg-[#f8fafc] border-b border-slate-200 scroll-mt-16"
      >
        <div className="container mx-auto px-4 md:px-12 max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-widest text-[#0067A5] bg-[#C8E8FF]/60 px-3 py-1 rounded-full">
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              Frequently Asked Questions
            </span>
            <h2 id="faq-heading" className="section-title mt-4 mb-4">
              Selection &amp; Tour FAQs
            </h2>
            <div className="w-20 h-1 bg-[#0067A5] mx-auto mb-5" />
            <p className="text-slate-600 text-base md:text-lg">
              Answers to common questions for selected candidates.
            </p>
          </div>

          <div className="space-y-3">
            {HERITAGE_WALK_FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-trigger-${item.id}`;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 md:px-6 md:py-5 text-left font-semibold text-slate-900 hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0067A5] cursor-pointer"
                    >
                      <span className="text-sm md:text-base">{item.question}</span>
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-[#0067A5] shrink-0 transition-transform duration-200",
                          isOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-5 pb-5 md:px-6 md:pb-6 pt-1 text-sm md:text-base text-slate-600 leading-relaxed border-t border-slate-100"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
