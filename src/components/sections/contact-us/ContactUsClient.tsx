"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TurnstileWidget } from "@/components/forms/TurnstileWidget";
import { ORGANIZATION } from "@/data/organization";

export function ContactUsClient() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaResetKey, setCaptchaResetKey] = useState(0);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, captchaToken }),
      });

      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error || "Unable to submit the form right now.");
      }

      setFormData({ name: "", phone: "", email: "", message: "" });
      setStatus({
        type: "success",
        message: "Thank you. Our team will get back to you shortly.",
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
      <section className="bg-gradient-to-r from-[#003056] to-[#0067A5] text-white py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-12 text-center space-y-2">
          <h1 className="font-league-gothic text-4xl sm:text-6xl uppercase tracking-wide">
            Get In Touch
          </h1>
          <p className="text-sm md:text-base text-[#C8E8FF] max-w-xl mx-auto">
            Reach out for donations, 80G tax receipts, volunteering, or CSR collaborations.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-12 py-12 md:py-20 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-10">
            <div>
              <h2 className="text-xl font-bold text-[#003056] uppercase mb-3">
                For Corporate Partnerships
              </h2>
              <div className="text-base text-slate-600 space-y-1">
                <p>
                  Vishant –{" "}
                  <a href="tel:+919151050779" className="font-semibold text-slate-800 hover:text-[#0067A5] hover:underline">
                    +91 9151050779
                  </a>
                </p>
                <a href={`mailto:${ORGANIZATION.email}`} className="text-[#0067A5] hover:underline">
                  {ORGANIZATION.email}
                </a>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#003056] uppercase mb-3">
                Donation &amp; 80G Receipt Queries
                <span className="block text-sm font-semibold text-slate-600 normal-case mt-0.5">
                  PAN: {ORGANIZATION.pan} · 80G: {ORGANIZATION.section80G}
                </span>
              </h2>
              <div className="text-base text-slate-600 space-y-1">
                <p>
                  Prakarsh –{" "}
                  <a href="tel:+919151050780" className="font-semibold text-slate-800 hover:text-[#0067A5] hover:underline">
                    +91 9151050780
                  </a>
                </p>
                <a href={`mailto:${ORGANIZATION.email}`} className="text-[#0067A5] hover:underline">
                  {ORGANIZATION.email}
                </a>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#003056] uppercase mb-4">
                Visit Us Here
              </h2>

              <div className="mb-5">
                <h3 className="text-base font-bold text-slate-800 uppercase mb-1.5">
                  Head Office:
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  3rd Floor, {ORGANIZATION.shortAddress}
                  <br />
                  <span className="font-semibold">Phone:</span>{" "}
                  <a href="tel:+919151050780" className="hover:text-[#0067A5] hover:underline">
                    +91 9151050780
                  </a>
                  ,{" "}
                  <a href="tel:+919151050778" className="hover:text-[#0067A5] hover:underline">
                    +91 9151050778
                  </a>
                  <br />
                  <span className="font-semibold">Email:</span>{" "}
                  <a href={`mailto:${ORGANIZATION.email}`} className="text-[#0067A5] hover:underline">
                    {ORGANIZATION.email}
                  </a>
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-800 uppercase mb-1.5">
                  Regd. Office:
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  {ORGANIZATION.shortAddress}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 shadow-xs">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-[#003056] uppercase mb-2">
                Help Desk
              </h2>
              <p className="text-sm text-slate-600">
                For any grievance, suggestions, or queries, kindly write to us below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-sm font-semibold text-slate-700">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-slate-300 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-sm placeholder:text-slate-400"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-sm font-semibold text-slate-700">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter 10-digit phone number"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-slate-300 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-sm placeholder:text-slate-400"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email address"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-slate-300 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-sm placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-sm font-semibold text-slate-700">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your message..."
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-slate-300 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-sm placeholder:text-slate-400 resize-none"
                />
              </div>

              <TurnstileWidget onTokenChange={setCaptchaToken} resetKey={captchaResetKey} />

              <Button
                type="submit"
                disabled={isSubmitting || !captchaToken}
                className="w-full bg-[#0067A5] hover:bg-[#003056] text-white font-bold py-6 rounded-md uppercase tracking-wider text-sm transition-all cursor-pointer"
              >
                {isSubmitting ? "Submitting..." : "Submit Query"}
              </Button>

              {status.type !== "idle" && (
                <p
                  className={`text-sm font-medium ${
                    status.type === "success" ? "text-emerald-700" : "text-red-600"
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
