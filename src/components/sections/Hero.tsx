"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const FALLBACK_SLIDES = [
  "/new/Homepage/Slider.png",
  "/new/Homepage/Slider2.png",
  "/new/Homepage/Slider3.png",
  "/new/Homepage/Slider4.png",
];

const SLIDE_ALTS = [
  "Evolve Sangh Foundation community outreach and youth support programs",
  "Free food distribution and meal drives serving underserved communities",
  "Access to education and school kit distribution for underprivileged children",
  "Youth welfare centers nurturing academic growth, values, and mental wellness",
];

type TaglineZone = "top-left" | "bottom-left" | "bottom-right" | "top-right" | "none";

const HERO_TAGLINE_ZONES: Record<string, TaglineZone> = {
  "/new/homepage/slider.png": "top-left",
  "/new/homepage/slider2.png": "bottom-left",
  "/new/homepage/slider3.png": "bottom-right",
  "/new/homepage/slider4.png": "top-left",
};

function getHeroTaglineZone(src: string): TaglineZone {
  const normalized = src.split(/[?#]/)[0].trim().toLowerCase();
  for (const [path, zone] of Object.entries(HERO_TAGLINE_ZONES)) {
    if (normalized === path || normalized.endsWith(path)) {
      return zone;
    }
  }
  return "none";
}

export function Hero({ slides }: { slides?: string[] }) {
  const images = slides && slides.length > 0 ? slides : FALLBACK_SLIDES;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isPaused || prefersReducedMotion || images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [images.length, isPaused]);

  const activeSrc = images[currentSlide] ?? "";
  const activeZone = getHeroTaglineZone(activeSrc);
  const alignRight = activeZone === "bottom-left";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured Foundation Initiatives"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative w-full bg-[#003056] overflow-hidden group"
    >
      <div className="relative w-full aspect-[1440/677] lg:max-h-[760px] overflow-hidden">
        {images.map((src, index) => (
          <div
            key={`${src}-${index}`}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-in-out",
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none",
            )}
            aria-hidden={index !== currentSlide}
          >
            <Image
              src={src}
              alt={SLIDE_ALTS[index] ?? `Evolve Sangh Foundation Highlight ${index + 1}`}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-top"
            />
          </div>
        ))}

        {/* Desktop/tablet bottom-only gradient so baked-in taglines stay bright */}
        <div
          className="hidden sm:block absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0, 20, 40, 0.86) 0%, rgba(0, 20, 40, 0.42) 30%, rgba(0, 20, 40, 0) 62%)",
          }}
        />

        {/* Previous / Next Controls */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous hero slide"
              className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next hero slide"
              className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-30">
              {images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === currentSlide ? "true" : undefined}
                  className="p-1 cursor-pointer"
                >
                  <span
                    className={cn(
                      "block h-2 sm:h-2.5 rounded-full transition-all duration-300 border border-white",
                      index === currentSlide
                        ? "w-6 sm:w-7 bg-[#FFA500] border-[#FFA500]"
                        : "w-2 sm:w-2.5 bg-white/40 hover:bg-white/75",
                    )}
                  />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Mobile: clean navy caption below uncropped banner; Desktop/Tablet: transparent bottom overlay */}
      <div className="relative z-30 bg-gradient-to-b from-[#002847] to-[#003056] sm:bg-none sm:absolute sm:inset-0 sm:pointer-events-none">
        <div
          className={cn(
            "container mx-auto px-5 py-5 sm:py-0 sm:h-full sm:px-6 md:px-14 flex items-end sm:pb-10 lg:pb-12",
            alignRight ? "sm:justify-end sm:text-right" : "justify-start text-left",
          )}
        >
          <div
            className={cn(
              "sm:pointer-events-auto max-w-xl space-y-2 lg:space-y-3 flex flex-col items-start",
              alignRight && "sm:items-end",
            )}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 sm:bg-black/35 sm:backdrop-blur-xs border border-white/25 text-[#FFE0A3] text-[10px] sm:text-xs font-bold uppercase tracking-widest">
              Section 8 Non-Profit · 80G Tax Exempt
            </span>

            <h1 className="font-league-gothic text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-wide text-white leading-[0.95] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              Empowering Youth. Nourishing Lives.
            </h1>

            <p className="sm:hidden md:block text-slate-100 text-xs sm:text-sm md:text-base max-w-lg leading-snug drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
              Delivering free meals, education kits, mentorship, and holistic youth welfare centers
              across India.
            </p>

            <div className={cn("flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1", alignRight && "sm:justify-end")}>
              <Link
                href="/support-a-cause"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 rounded-lg bg-[#FFA500] hover:bg-[#e59400] text-slate-950 font-extrabold text-xs sm:text-sm md:text-base uppercase tracking-wide shadow-lg transition-colors"
              >
                <Heart className="w-4 h-4 fill-slate-950 shrink-0" aria-hidden="true" />
                Donate Now
              </Link>
              <Link
                href="/join-us?interest=volunteer#application-form"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-4 sm:py-2.5 md:px-5 md:py-3 rounded-lg border border-white/60 bg-white/10 sm:bg-black/30 hover:bg-black/50 sm:backdrop-blur-xs text-white font-bold text-xs sm:text-sm md:text-base uppercase tracking-wide transition-colors"
              >
                <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                Volunteer With Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
