"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { ORGANIZATION } from "@/data/organization";
import { cn } from "@/lib/utils";

type RazorpayPaymentResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type PaymentSlip = {
  status: string;
  paymentId: string;
  orderId: string;
  amountInr: number | null;
  donorName: string | null;
  email: string | null;
  panNumber: string | null;
  campaignTitle: string;
  paidAt: string;
};

declare global {
  interface Window {
    Razorpay?: new (options: {
      key: string;
      amount: number;
      currency: string;
      name: string;
      description: string;
      order_id: string;
      prefill: {
        name: string;
        email: string;
        contact: string;
      };
      notes: {
        causeCode: string;
      };
      theme: {
        color: string;
      };
      handler: (response: RazorpayPaymentResponse) => void | Promise<void>;
      modal: {
        ondismiss: () => void;
      };
    }) => {
      open: () => void;
    };
  }
}

const campaigns = [
  {
    id: "education",
    heroImage: "/new/Education/Slider.png",
    title: "Small Kits, Big Dreams",
    formTitle: "DONATE TO SUPPORT EDUCATION KITS",
    paragraphs: [
      "Every young mind carries the potential to shape tomorrow. But for thousands of underprivileged youth in India, dreams are cut short due to lack of proper guidance, resources, and opportunities. Without the right support, many talented students are unable to compete in today's world, leaving their future uncertain.",
      <>
        Through {ORGANIZATION.name}&apos;s{" "}
        <strong>&apos;Small Kits, Big Dreams&apos;</strong> campaign, we prepare
        young dreamers for a brighter tomorrow by providing career counseling,
        mentorship, skill development training, and essential learning kits so no
        talent goes unnoticed.
      </>,
      <>
        <strong>But we cannot do this alone.</strong> Your support can help a
        student take their first confident step towards a successful future. By
        contributing to Small Kits, Big Dreams, you uplift an entire family and
        help shape India&apos;s future leaders.
      </>,
      <>
        <span className="text-[#005089] font-semibold">
          <strong>Donate today</strong> and be the reason a student dares to
          dream bigger.
        </span>
      </>,
    ],
  },
  {
    id: "food",
    heroImage: "/new/Freefood/Slider4.png",
    title: "HUNGER FREE NIGHT",
    formTitle: "DONATE TO SUPPORT NUTRITION",
    paragraphs: [
      "Every night, millions of Indians go to bed hungry. Missing a meal weakens immunity, affects children's growth, reduces productivity, and robs families of the energy they need to study, work, and live with dignity.",
      "The situation is especially dire in urban slums and rural pockets, where families often struggle to choose between buying food or paying for basic essentials.",
      <>
        To address this urgent challenge, {ORGANIZATION.name}&apos;s{" "}
        <strong>&apos;Hunger Free Night&apos;</strong> campaign ensures that no
        one sleeps on an empty stomach—organizing free meal drives in slums,
        midday meals in underserved schools, and community nutrition support.
      </>,
      <>
        <strong>We cannot do it alone.</strong> Your contribution ensures
        children sleep with a full stomach and creates a ripple of compassion
        across communities.
      </>,
    ],
  },
  {
    id: "future",
    heroImage: "/SkillDev/Slider2.png",
    title: "Together for Education",
    formTitle: "DONATE TO SUPPORT FUTURE LEADERS",
    paragraphs: [
      "Education is the most powerful tool to break the cycle of poverty. Yet millions of children in India risk dropping out due to financial hardships, lack of resources, or family struggles.",
      <>
        Through {ORGANIZATION.name}&apos;s{" "}
        <strong>&apos;Together for Education&apos;</strong> initiative, we are
        committed to ensuring every child continues learning—providing school
        kits, books, remedial classes, and residential Youth Welfare Center
        support.
      </>,
      "Your generosity keeps children in the classroom instead of child labor, giving them knowledge, confidence, and a brighter tomorrow.",
      <>
        <strong>Donate now.</strong> Because when education continues, hope
        never stops.
      </>,
    ],
  },
];

function getIndexForCause(causeParam: string | null): number {
  if (causeParam === "food") return 1;
  if (causeParam === "future") return 2;
  return 0;
}

function SupportACauseContent() {
  const searchParams = useSearchParams();
  const causeParam = searchParams.get("cause");

  const [selectedAmount, setSelectedAmount] = useState<string>("5000");
  const [activeIndex, setActiveIndex] = useState(() => getIndexForCause(causeParam));
  const [isPaused, setIsPaused] = useState(Boolean(causeParam));
  const [formData, setFormData] = useState({
    otherAmount: "",
    donorName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    panNumber: "",
    country: "India",
    state: "",
    city: "",
    address: "",
    pincode: "",
    consentToContact: false,
  });
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({
    type: "idle",
    message: "",
  });
  const [paymentSlip, setPaymentSlip] = useState<PaymentSlip | null>(null);
  const [isSlipModalOpen, setIsSlipModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dateInputType, setDateInputType] = useState<"text" | "date">("text");

  useEffect(() => {
    if (causeParam) {
      setActiveIndex(getIndexForCause(causeParam));
      setIsPaused(true);
    }
  }, [causeParam]);

  const amountInr = formData.otherAmount.trim() || selectedAmount;
  const parsedAmount = Number(amountInr.toString().replace(/,/g, ""));
  const formattedAmount =
    Number.isFinite(parsedAmount) && parsedAmount > 0
      ? `Rs ${parsedAmount.toLocaleString("en-IN")}`
      : "Rs 0";

  const loadRazorpayScript = () =>
    new Promise<boolean>((resolve) => {
      if (typeof window === "undefined") {
        resolve(false);
        return;
      }
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const existingScript = document.querySelector(
        'script[src="https://checkout.razorpay.com/v1/checkout.js"]',
      );
      if (existingScript) {
        existingScript.addEventListener("load", () => resolve(true), { once: true });
        existingScript.addEventListener("error", () => resolve(false), { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const formatSlipDate = (value: string) =>
    new Date(value).toLocaleString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

  const escapeHtml = (value: string) =>
    value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const handleDownloadSlipPdf = () => {
    if (!paymentSlip || typeof window === "undefined") return;

    const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Donation Receipt - ${escapeHtml(ORGANIZATION.name)}</title>
    <style>
      body { font-family: Arial, sans-serif; padding: 24px; color: #1f2937; }
      .receipt { max-width: 680px; margin: 0 auto; border: 1px solid #c8e8ff; border-radius: 12px; padding: 24px; }
      .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #005089; padding-bottom: 12px; margin-bottom: 16px; }
      .title { margin: 0; color: #005089; font-size: 22px; font-weight: 700; }
      .org-meta { margin: 4px 0 0; font-size: 12px; color: #475569; }
      .status { color: #15803d; background: #dcfce7; padding: 4px 10px; border-radius: 999px; font-weight: 700; font-size: 12px; }
      .row { display: flex; justify-content: space-between; gap: 20px; padding: 8px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px; }
      .label { color: #6b7280; font-weight: 600; }
      .value { color: #111827; font-weight: 700; text-align: right; word-break: break-all; }
      .footer { margin-top: 16px; padding-top: 10px; border-top: 1px dashed #cbd5e1; font-size: 12px; color: #475569; line-height: 1.6; }
    </style>
  </head>
  <body>
    <div class="receipt">
      <div class="header">
        <div>
          <h1 class="title">Donation Receipt</h1>
          <p class="org-meta">${escapeHtml(ORGANIZATION.name)} (${escapeHtml(ORGANIZATION.legalType)})</p>
          <p class="org-meta">${escapeHtml(ORGANIZATION.address)}</p>
        </div>
        <span class="status">${escapeHtml(paymentSlip.status)}</span>
      </div>
      <div class="row"><span class="label">Donor</span><span class="value">${escapeHtml(paymentSlip.donorName ?? "-")}</span></div>
      <div class="row"><span class="label">Amount</span><span class="value">Rs ${escapeHtml(paymentSlip.amountInr?.toLocaleString("en-IN") ?? "-")}</span></div>
      <div class="row"><span class="label">Campaign</span><span class="value">${escapeHtml(paymentSlip.campaignTitle)}</span></div>
      <div class="row"><span class="label">Payment ID</span><span class="value">${escapeHtml(paymentSlip.paymentId)}</span></div>
      <div class="row"><span class="label">Order ID</span><span class="value">${escapeHtml(paymentSlip.orderId)}</span></div>
      <div class="row"><span class="label">Donor PAN</span><span class="value">${escapeHtml(paymentSlip.panNumber || "Not provided")}</span></div>
      <div class="row"><span class="label">Paid At</span><span class="value">${escapeHtml(formatSlipDate(paymentSlip.paidAt))}</span></div>
      <div class="footer">
        <strong>Foundation PAN:</strong> ${escapeHtml(ORGANIZATION.pan)} &nbsp;|&nbsp;
        <strong>80G Reg. No.:</strong> ${escapeHtml(ORGANIZATION.section80G)}<br/>
        Contributions to ${escapeHtml(ORGANIZATION.name)} are eligible for up to 50% tax benefit under Section 80G of the Income Tax Act, 1961.
      </div>
    </div>
    <script>
      window.onload = function () {
        window.print();
        window.setTimeout(function () { window.close(); }, 300);
      };
    </script>
  </body>
</html>`;

    const printWindow = window.open("", "_blank", "noopener,noreferrer,width=900,height=700");
    if (!printWindow) {
      setStatus({
        type: "error",
        message: "Unable to open print window. Please allow popups and try again.",
      });
      return;
    }

    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % campaigns.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handleInteraction = () => {
    if (!isPaused) setIsPaused(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setPaymentSlip(null);
    setIsSlipModalOpen(false);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/donation-intents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          causeCode: currentCampaign.id,
          donorName: formData.donorName,
          email: formData.email,
          phone: formData.phone,
          amountInr,
          dateOfBirth: formData.dateOfBirth,
          panNumber: formData.panNumber,
          country: formData.country,
          state: formData.state,
          city: formData.city,
          address: formData.address,
          pincode: formData.pincode,
          consentToContact: formData.consentToContact,
        }),
      });

      const result = (await response.json()) as {
        error?: string;
        razorpayKeyId?: string;
        orderId?: string;
        amount?: number;
        currency?: string;
        campaignTitle?: string;
        donationIntentId?: string | null;
      };
      if (!response.ok) {
        throw new Error(result.error || "Unable to submit the donation form right now.");
      }
      if (!result.razorpayKeyId || !result.orderId || !result.amount || !result.currency) {
        throw new Error("Payment initialization failed. Please try again.");
      }

      const razorpayLoaded = await loadRazorpayScript();
      if (!razorpayLoaded || !window.Razorpay) {
        throw new Error("Unable to load Razorpay checkout. Please check your internet and try again.");
      }

      const razorpay = new window.Razorpay({
        key: result.razorpayKeyId,
        amount: result.amount,
        currency: result.currency,
        name: ORGANIZATION.name,
        description: `${result.campaignTitle || "Support a Cause Donation"} - Rs ${Math.round(result.amount / 100).toLocaleString()}`,
        order_id: result.orderId,
        prefill: {
          name: formData.donorName,
          email: formData.email,
          contact: formData.phone,
        },
        notes: { causeCode: currentCampaign.id },
        theme: { color: "#005089" },
        handler: async (paymentResponse) => {
          try {
            const verifyResponse = await fetch("/api/donation-intents/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                donationIntentId: result.donationIntentId ?? null,
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
                donorName: formData.donorName,
                email: formData.email,
                panNumber: formData.panNumber,
                campaignTitle: result.campaignTitle ?? currentCampaign.title,
                amountInr: Math.round((result.amount ?? 0) / 100),
              }),
            });

            const verifyResult = (await verifyResponse.json()) as {
              error?: string;
              slip?: PaymentSlip;
            };

            if (!verifyResponse.ok || !verifyResult.slip) {
              throw new Error(
                verifyResult.error ||
                  "Payment succeeded but receipt verification failed. Please contact support.",
              );
            }

            setPaymentSlip(verifyResult.slip);
            setIsSlipModalOpen(true);
            setStatus({
              type: "success",
              message: "Payment successful. Your donation receipt is ready.",
            });

            setFormData({
              otherAmount: "",
              donorName: "",
              email: "",
              phone: "",
              dateOfBirth: "",
              panNumber: "",
              country: "India",
              state: "",
              city: "",
              address: "",
              pincode: "",
              consentToContact: false,
            });
            setSelectedAmount("5000");
            setDateInputType("text");
          } catch (verificationError) {
            const message =
              verificationError instanceof Error
                ? verificationError.message
                : "Payment verification failed. Please contact support.";
            setStatus({ type: "error", message });
          }
        },
        modal: {
          ondismiss: () => {
            setStatus({
              type: "error",
              message: "Payment was cancelled before completion.",
            });
          },
        },
      });

      razorpay.open();
      setStatus({ type: "success", message: "Redirecting to payment..." });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to submit the donation form right now.";
      setStatus({ type: "error", message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentCampaign = campaigns[activeIndex];
  const shareUrl = `https://letsevolve.org.in/support-a-cause?cause=${currentCampaign.id}`;
  const shareText = `Support ${ORGANIZATION.name} — ${currentCampaign.title} (80G Tax Exempt):`;

  const scrollToForm = () => {
    document.getElementById("donation-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="w-full bg-white font-sans text-slate-800">
      {/* Hero Banner */}
      <section className="relative w-full bg-[#003056] overflow-hidden">
        <div className="relative w-full aspect-[1440/677] lg:max-h-[760px] overflow-hidden">
          {campaigns.map((camp, idx) => (
            <div
              key={camp.id}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000 ease-in-out",
                idx === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none",
              )}
              aria-hidden={idx !== activeIndex}
            >
              <Image
                src={camp.heroImage}
                alt={camp.title}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-top"
              />
            </div>
          ))}

          <div
            className="hidden sm:block absolute inset-0 z-20 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(0, 20, 40, 0.88) 0%, rgba(0, 20, 40, 0.4) 36%, rgba(0, 20, 40, 0) 68%)",
            }}
          />

          <div className="absolute bottom-2 sm:bottom-4 right-4 sm:right-6 md:right-14 flex items-center gap-2 z-30">
            {campaigns.map((camp, idx) => (
              <button
                key={camp.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  handleInteraction();
                }}
                className={cn(
                  "h-2 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer",
                  idx === activeIndex ? "bg-[#FFA500] w-6 sm:w-8" : "bg-white/60 hover:bg-white w-2 sm:w-2.5",
                )}
                aria-label={`Select campaign ${camp.title}`}
              />
            ))}
          </div>
        </div>

        <div className="relative z-30 bg-gradient-to-b from-[#002847] to-[#003056] sm:bg-none sm:absolute sm:inset-0 sm:pointer-events-none">
          <div className="container mx-auto px-5 py-4 sm:py-0 sm:h-full sm:px-6 md:px-14 flex items-end sm:pb-10 md:pb-12">
            <div className="sm:pointer-events-auto max-w-3xl space-y-1.5 sm:space-y-2.5 text-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 sm:bg-black/35 sm:backdrop-blur-xs border border-white/25 text-[#FFE0A3] text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Section 80G Tax-Exempt Contributions
              </span>
              <h1 className="font-league-gothic text-3xl sm:text-5xl md:text-6xl uppercase tracking-wide leading-[0.95] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                Support a Cause
              </h1>
              <p className="text-slate-100 text-xs sm:text-sm md:text-base max-w-xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
                {currentCampaign.title} — help provide meals, educational kits, and holistic student care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Tabs */}
      <div className="w-full bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-14 py-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {campaigns.map((camp, idx) => (
            <button
              key={camp.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                handleInteraction();
              }}
              className={cn(
                "px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer",
                idx === activeIndex
                  ? "bg-[#0067A5] text-white shadow-xs"
                  : "bg-white border border-slate-200 text-slate-700 hover:border-[#0067A5]",
              )}
            >
              {camp.title}
            </button>
          ))}
        </div>
      </div>

      {/* Content + Donation Form */}
      <section className="container mx-auto px-4 md:px-8 lg:px-16 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start">
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#005089] uppercase tracking-wide">
              {currentCampaign.title}
            </h2>

            <div className="space-y-4 text-sm md:text-base text-slate-700 leading-relaxed">
              {currentCampaign.paragraphs.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>

            <div className="rounded-xl bg-[#F8FCFF] border border-[#C8E8FF] p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#005089] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                Verified 80G &amp; Secure Razorpay Checkout
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Foundation PAN: <strong>{ORGANIZATION.pan}</strong> · 80G Number:{" "}
                <strong>{ORGANIZATION.section80G}</strong>. Instant downloadable confirmation
                receipt after payment.
              </p>
            </div>
          </div>

          <div
            id="donation-form"
            className="w-full lg:w-1/2 scroll-mt-20"
            onFocus={handleInteraction}
            onClick={handleInteraction}
          >
            <div className="border border-slate-200 rounded-xl shadow-sm bg-white overflow-hidden">
              <div className="bg-[#F8FCFF] px-6 py-5 text-center border-b border-slate-200">
                <h3 className="text-lg md:text-2xl font-extrabold text-[#005089] uppercase tracking-wide">
                  {currentCampaign.formTitle}
                </h3>
                <p className="text-xs md:text-sm text-slate-500 mt-1 font-medium uppercase tracking-wider">
                  MAKE A DIFFERENCE
                </p>
              </div>

              <form onSubmit={handleSubmit} className="px-6 py-6 space-y-5">
                <div className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap">
                  {["5000", "10000", "15000"].map((amt) => (
                    <label
                      key={amt}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-colors",
                        selectedAmount === amt && !formData.otherAmount.trim()
                          ? "border-[#005089] bg-[#C8E8FF]/30"
                          : "border-slate-200 hover:border-slate-300",
                      )}
                    >
                      <input
                        type="radio"
                        name="amount"
                        value={amt}
                        checked={selectedAmount === amt}
                        onChange={(e) => setSelectedAmount(e.target.value)}
                        className="w-4 h-4 text-[#005089] accent-[#005089]"
                      />
                      <span className="text-xs md:text-sm font-semibold text-slate-800">
                        Rs {Number(amt).toLocaleString("en-IN")}
                      </span>
                    </label>
                  ))}
                </div>

                <p className="text-xs text-center text-slate-500 uppercase tracking-wide font-medium">
                  YOUR DONATION DIRECTLY SUPPORTS NEEDY CHILDREN AND FAMILIES
                </p>

                <div className="space-y-3">
                  <input
                    type="text"
                    name="otherAmount"
                    aria-label="Custom Donation Amount in INR"
                    placeholder="Or enter custom amount (INR)"
                    value={formData.otherAmount}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="donorName"
                      aria-label="Full Name"
                      placeholder="Full Name *"
                      required
                      value={formData.donorName}
                      onChange={handleInputChange}
                      className="border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                    />
                    <input
                      type="email"
                      name="email"
                      aria-label="Email Address"
                      placeholder="Email Address *"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="tel"
                      name="phone"
                      aria-label="Mobile Number"
                      placeholder="Mobile Number *"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                    />
                    <input
                      type={dateInputType}
                      name="dateOfBirth"
                      aria-label="Date of Birth"
                      placeholder="Date of Birth"
                      value={formData.dateOfBirth}
                      onFocus={() => setDateInputType("date")}
                      onBlur={() => {
                        if (!formData.dateOfBirth) setDateInputType("text");
                      }}
                      onChange={handleInputChange}
                      className="border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="panNumber"
                      aria-label="Donor PAN Number for 80G Tax Receipt"
                      placeholder="PAN Number (for 80G, e.g. ABCDE1234F)"
                      value={formData.panNumber}
                      onChange={handleInputChange}
                      className="border border-slate-300 rounded-md px-3 py-2.5 text-sm uppercase placeholder:normal-case focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                    />
                    <input
                      type="text"
                      name="country"
                      aria-label="Country"
                      placeholder="India"
                      disabled
                      value={formData.country}
                      className="border border-slate-300 rounded-md px-3 py-2.5 text-sm bg-slate-50 text-slate-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="state"
                      aria-label="State"
                      placeholder="State"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                    />
                    <input
                      type="text"
                      name="city"
                      aria-label="City"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                    />
                  </div>

                  <input
                    type="text"
                    name="address"
                    aria-label="Street Address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                  />
                  <input
                    type="text"
                    name="pincode"
                    aria-label="Pincode"
                    placeholder="Pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0067A5] text-slate-800"
                  />
                </div>

                <div className="bg-slate-50 px-4 py-3 rounded-md text-center">
                  <p className="text-[11px] text-slate-600 leading-relaxed uppercase">
                    *YOUR CONTRIBUTIONS ARE ELIGIBLE FOR UP TO 50% TAX BENEFIT UNDER SECTION 80G AS{" "}
                    {ORGANIZATION.name.toUpperCase()} IS A REGISTERED NON-PROFIT ORGANIZATION.
                  </p>
                  <p className="text-[11px] text-[#005089] font-bold mt-1">
                    PAN: {ORGANIZATION.pan} | 80G NUMBER: {ORGANIZATION.section80G}
                  </p>
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    name="consentToContact"
                    checked={formData.consentToContact}
                    onChange={handleInputChange}
                    className="mt-0.5 w-4 h-4 accent-[#005089]"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    I agree that {ORGANIZATION.name} may reach out via WhatsApp, email, or phone
                    regarding my donation, 80G receipt, and campaign updates.
                  </span>
                </label>

                <div className="text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-[#FFA500] hover:bg-[#e59400] text-slate-950 font-extrabold uppercase text-sm px-10 py-3.5 rounded-lg transition-colors cursor-pointer tracking-wider disabled:cursor-not-allowed disabled:opacity-70 shadow-sm"
                  >
                    {isSubmitting ? "PROCESSING..." : `DONATE ${formattedAmount}`}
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
        </div>
      </section>

      {/* Bottom Share & Quick Scroll Bar */}
      <section className="w-full bg-[#005089] py-4">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-white/90 mr-1">
              Share Cause:
            </span>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Facebook"
              className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on WhatsApp"
              className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center hover:bg-[#20bd5a] transition-colors"
            >
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToForm}
            className="bg-[#FFA500] hover:bg-[#e59400] text-slate-950 font-extrabold uppercase text-sm px-6 py-2.5 rounded-md transition-colors tracking-wider cursor-pointer"
          >
            DONATE NOW
          </button>
        </div>
      </section>

      {paymentSlip && isSlipModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="payment-slip-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 py-8"
        >
          <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-[#C8E8FF] overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#C8E8FF] px-5 py-4 bg-[#F8FCFF]">
              <div>
                <h3 id="payment-slip-title" className="text-lg md:text-xl font-extrabold text-[#005089] uppercase">
                  Donation Receipt
                </h3>
                <p className="text-xs text-slate-600">
                  {ORGANIZATION.name} · PAN: {ORGANIZATION.pan} · 80G: {ORGANIZATION.section80G}
                </p>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-green-100 text-green-700">
                {paymentSlip.status}
              </span>
            </div>

            <div className="px-5 py-5 space-y-3 text-sm text-slate-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <p>
                  <span className="font-semibold text-slate-500">Donor:</span>{" "}
                  {paymentSlip.donorName ?? "-"}
                </p>
                <p>
                  <span className="font-semibold text-slate-500">Amount:</span>{" "}
                  Rs {paymentSlip.amountInr?.toLocaleString("en-IN") ?? "-"}
                </p>
              </div>
              <p>
                <span className="font-semibold text-slate-500">Campaign:</span>{" "}
                {paymentSlip.campaignTitle}
              </p>
              <p className="break-all">
                <span className="font-semibold text-slate-500">Payment ID:</span>{" "}
                {paymentSlip.paymentId}
              </p>
              <p className="break-all">
                <span className="font-semibold text-slate-500">Order ID:</span>{" "}
                {paymentSlip.orderId}
              </p>
              {paymentSlip.panNumber && (
                <p>
                  <span className="font-semibold text-slate-500">Donor PAN:</span>{" "}
                  {paymentSlip.panNumber}
                </p>
              )}
              <p>
                <span className="font-semibold text-slate-500">Paid At:</span>{" "}
                {formatSlipDate(paymentSlip.paidAt)}
              </p>
              <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                Registered Address: {ORGANIZATION.address}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-end border-t border-[#C8E8FF] px-5 py-4 bg-[#F8FCFF]">
              <button
                type="button"
                onClick={handleDownloadSlipPdf}
                className="bg-[#005089] hover:bg-[#003d6b] text-white font-semibold text-sm px-5 py-2.5 rounded-md transition-colors cursor-pointer"
              >
                Download / Print Receipt
              </button>
              <button
                type="button"
                onClick={() => setIsSlipModalOpen(false)}
                className="border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm px-5 py-2.5 rounded-md transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export function SupportACauseClient() {
  return (
    <Suspense fallback={<div className="w-full h-screen bg-white" />}>
      <SupportACauseContent />
    </Suspense>
  );
}
