"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { TurnstileWidget } from "@/components/forms/TurnstileWidget";
import { ORGANIZATION } from "@/data/organization";
import { cn } from "@/lib/utils";

const waysToJoin = [
  {
    id: "volunteer",
    title: "VOLUNTEER WITH US",
    description:
      "Join our on-ground team and make a direct difference. Whether it's teaching, organizing events, or supporting our welfare activities — your time and skills matter.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    id: "internship",
    title: "INTERNSHIP PROGRAM",
    description:
      "Gain real-world experience working alongside our passionate team. We offer internships across field operations, communications, fundraising, and program management.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    id: "corporate",
    title: "CORPORATE PARTNERSHIP & CSR",
    description:
      "Partner with us under your CSR mandate. We work with companies to design impactful programs aligned with your goals — from skill development to community welfare.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    id: "donate",
    title: "SUPPORT A CAUSE",
    description:
      "Your donation directly funds meals, education, shelter, and opportunity for those who need it most. Every rupee counts and every contribution transforms lives.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

const VALID_INTERESTS = new Set(["volunteer", "internship", "corporate", "donation", "other"]);

function normalizeInterest(raw: string | null): string {
  if (!raw) return "";
  if (raw === "csr") return "corporate";
  return VALID_INTERESTS.has(raw) ? raw : "";
}

function JoinUsContent() {
  const searchParams = useSearchParams();
  const initialInterest = normalizeInterest(searchParams.get("interest"));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: initialInterest,
    message: "",
  });
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaResetKey, setCaptchaResetKey] = useState(0);

  useEffect(() => {
    const mapped = normalizeInterest(searchParams.get("interest"));
    if (mapped) {
      setFormData((prev) => ({ ...prev, interest: mapped }));
    }
  }, [searchParams]);

  const handleSelectWay = (id: string) => {
    const mapped = normalizeInterest(id);
    if (mapped) {
      setFormData((prev) => ({ ...prev, interest: mapped }));
      document.getElementById("application-form")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/engagement-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, captchaToken }),
      });

      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error || "Unable to submit the form right now.");
      }

      setFormData({ name: "", email: "", phone: "", interest: "", message: "" });
      setStatus({
        type: "success",
        message: "Thanks for registering your interest. We will contact you soon.",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to submit the form right now.";
      setStatus({ type: "error", message });
    } finally {
      setCaptchaToken(null);
      setCaptchaResetKey((prev) => prev + 1);
      setIsSubmitting(false);
    }
  };

  return (
    <main className="w-full bg-white font-sans text-slate-800">
      {/* Hero */}
      <section className="relative w-full aspect-[16/9] sm:aspect-auto sm:h-[320px] md:h-[380px] overflow-hidden bg-[#003056]">
        <Image
          src="/Homepage/hero-bg-2.jpg"
          alt="Join Our Mission"
          fill
          className="object-cover object-[center_25%]"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001d36]/85 via-[#001d36]/40 to-transparent" />
        <div className="relative z-10 h-full container mx-auto px-5 sm:px-6 md:px-14 flex items-center">
          <div className="bg-[#0067A5]/90 backdrop-blur-sm border border-white/20 rounded-xl px-5 py-4 sm:px-6 sm:py-5 max-w-md shadow-lg">
            <p className="text-[11px] sm:text-sm text-[#FFE0A3] uppercase tracking-widest font-bold">
              Be The Change
            </p>
            <h1 className="font-league-gothic text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wide leading-none mt-1">
              Join Our Mission
            </h1>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="container mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-14 text-center max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide mb-4">
          Together, We Can Do More
        </h2>
        <p className="text-sm md:text-base text-slate-600 leading-relaxed">
          {ORGANIZATION.name} is built on the belief that change happens when communities come
          together. Whether you choose to volunteer your time, share your skills, partner through
          CSR, or donate — you become a vital part of uplifting lives across India.
        </p>
      </section>

      {/* Ways to Join */}
      <section className="w-full bg-slate-50 py-12 md:py-16 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide text-center mb-10">
            Ways to Get Involved
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {waysToJoin.map((item) => {
              const isSelected = formData.interest === item.id;
              return (
                <div
                  key={item.id}
                  className={cn(
                    "bg-white border rounded-xl p-6 flex items-start gap-5 shadow-sm hover:shadow-md transition-all",
                    isSelected ? "border-[#0067A5] ring-2 ring-[#C8E8FF]" : "border-slate-200",
                  )}
                >
                  <div className="text-[#005089] shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#005089] uppercase tracking-wide mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                    {item.id === "donate" ? (
                      <Link
                        href="/support-a-cause"
                        className="inline-block mt-3 text-xs font-extrabold text-[#0067A5] uppercase tracking-wide hover:underline"
                      >
                        Donate Now →
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSelectWay(item.id)}
                        className="inline-block mt-3 text-xs font-extrabold text-[#0067A5] uppercase tracking-wide hover:underline cursor-pointer"
                      >
                        Apply for this role →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="application-form" className="container mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-16 scroll-mt-16">
        <div className="max-w-2xl mx-auto">
          <div className="border border-slate-200 rounded-xl shadow-sm bg-white overflow-hidden">
            <div className="bg-[#F8FCFF] px-6 py-5 text-center border-b border-slate-200">
              <h2 className="text-xl md:text-2xl font-extrabold text-[#005089] uppercase tracking-wide">
                Register Your Interest
              </h2>
              <p className="text-xs md:text-sm text-slate-500 mt-1">
                Fill in the form and our team will get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  aria-label="Full Name"
                  placeholder="Full Name *"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                />
                <input
                  type="email"
                  name="email"
                  aria-label="Email Address"
                  placeholder="Email Address *"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="phone"
                  aria-label="Phone Number"
                  placeholder="Phone Number *"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                />
                <select
                  name="interest"
                  aria-label="Area of Interest"
                  required
                  value={formData.interest}
                  onChange={handleChange}
                  className="border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800 bg-white"
                >
                  <option value="">Area of Interest *</option>
                  <option value="volunteer">Volunteering</option>
                  <option value="internship">Internship</option>
                  <option value="corporate">Corporate Partnership &amp; CSR</option>
                  <option value="donation">Donation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <textarea
                name="message"
                aria-label="Message"
                placeholder="Tell us a little about yourself and why you'd like to join us..."
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800 resize-none"
              />

              <TurnstileWidget onTokenChange={setCaptchaToken} resetKey={captchaResetKey} />

              <div className="text-center pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting || !captchaToken}
                  className="bg-[#FFA500] hover:bg-[#e59400] text-slate-950 font-extrabold uppercase text-sm px-10 py-3 rounded-lg transition-colors tracking-wider cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "SUBMITTING..." : "SUBMIT APPLICATION"}
                </button>
              </div>

              {status.type !== "idle" && (
                <p
                  className={`text-sm text-center font-medium ${
                    status.type === "success" ? "text-emerald-700" : "text-red-600"
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="w-full bg-[#005089] py-5">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-white text-xs md:text-sm font-medium">
            Have questions? Reach out to us at{" "}
            <a href={`mailto:${ORGANIZATION.email}`} className="underline hover:text-white/80">
              {ORGANIZATION.email}
            </a>
          </p>
          <Link
            href="/contact-us"
            className="bg-[#FFA500] hover:bg-[#e59400] text-slate-950 font-extrabold uppercase text-sm px-6 py-2.5 rounded-md transition-colors tracking-wider shrink-0"
          >
            CONTACT US
          </Link>
        </div>
      </section>
    </main>
  );
}

export function JoinUsClient() {
  return (
    <Suspense fallback={<div className="w-full h-screen bg-white" />}>
      <JoinUsContent />
    </Suspense>
  );
}
