"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProgramHeroSliderProps {
  slides: string[];
  eyebrow: string;
  title: string;
  subtitle?: string;
}

type TaglineZone = "top-left" | "bottom-left" | "bottom-right" | "none";

const PROGRAM_TAGLINE_ZONES: Record<string, TaglineZone> = {
  "/new/environment/slider.png": "bottom-left",
  "/new/environment/slider2.png": "bottom-left",
  "/new/environment/slider3.png": "bottom-left",
  "/new/freefood/slider5.png": "bottom-left",
  "/new/wellness/slider3.png": "bottom-left",
  "/accesstoeducation/slider.svg": "top-left",
  "/new/education/slider.png": "top-left",
  "/new/freefood/slider.png": "top-left",
  "/new/freefood/slider2.png": "top-left",
  "/new/freefood/slider3.png": "top-left",
  "/new/freefood/slider4.png": "top-left",
  "/new/wellness/slider.png": "top-left",
  "/skilldev/slider.png": "top-left",
  "/skilldev/slider2.png": "top-left",
  "/new/wellness/slider2.png": "bottom-right",
};

function getProgramTaglineZone(src: string): TaglineZone {
  const normalized = src.split(/[?#]/)[0].trim().toLowerCase();
  for (const [path, zone] of Object.entries(PROGRAM_TAGLINE_ZONES)) {
    if (normalized === path || normalized.endsWith(path)) {
      return zone;
    }
  }
  return "none";
}

export function ProgramHeroSlider({
  slides,
  eyebrow,
  title,
  subtitle,
}: ProgramHeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || slides.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const activeSrc = slides[currentSlide] ?? "";
  const activeZone = getProgramTaglineZone(activeSrc);
  const alignRight = activeZone === "bottom-left";

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${title} Hero`}
      className="relative w-full h-[340px] sm:h-[420px] md:h-[520px] bg-[#003056] overflow-hidden group"
    >
      {slides.map((src, index) => (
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
            alt={`${title} Slide ${index + 1}`}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      {/* Subtle bottom-only gradient so baked-in top taglines remain bright and crisp */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(0, 20, 40, 0.85) 0%, rgba(0, 20, 40, 0.35) 32%, rgba(0, 20, 40, 0) 62%)",
        }}
      />

      <div
        className={cn(
          "relative z-30 h-full container mx-auto px-6 md:px-14 flex items-end pb-10 sm:pb-12 pointer-events-none",
          alignRight ? "justify-end text-right" : "justify-start text-left",
        )}
      >
        <div
          className={cn(
            "max-w-2xl text-white space-y-2 flex flex-col",
            alignRight ? "items-end" : "items-start",
          )}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-black/35 backdrop-blur-xs border border-white/25 text-[#FFE0A3] text-xs font-bold uppercase tracking-widest">
            {eyebrow}
          </span>
          <h1 className="font-league-gothic text-4xl sm:text-5xl md:text-6xl uppercase tracking-wide leading-[0.95] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
            {title}
          </h1>
          {subtitle && (
            <p className="hidden sm:block text-slate-100 text-sm md:text-base max-w-xl leading-snug drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex justify-center gap-1.5 z-30">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentSlide(index)}
                className="p-1 cursor-pointer"
                aria-label={`Go to slide ${index + 1}`}
              >
                <span
                  className={cn(
                    "block h-2.5 rounded-full transition-all duration-300",
                    index === currentSlide ? "bg-[#FFA500] w-7" : "bg-white/60 hover:bg-white w-2.5",
                  )}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
