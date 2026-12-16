"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const heroSlides = [
  "/new/Youth/Slider.png",
  "/new/Youth/slider2.png",
  "/new/Youth/Slider3.png",
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Youth Welfare Centers Highlights"
      className="relative w-full bg-[#003056] overflow-hidden group"
    >
      <div className="relative w-full aspect-[1440/677] lg:max-h-[760px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={slide}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-in-out",
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none",
            )}
            aria-hidden={index !== currentSlide}
          >
            <Image
              src={slide}
              alt={`Youth Welfare Center Slide ${index + 1}`}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-top"
            />
          </div>
        ))}

        <div
          className="hidden sm:block absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0, 20, 40, 0.85) 0%, rgba(0, 20, 40, 0.35) 32%, rgba(0, 20, 40, 0) 62%)",
          }}
        />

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

        <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex justify-center gap-1.5 z-30">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              className="p-1 cursor-pointer"
              aria-label={`Go to slide ${index + 1}`}
            >
              <span
                className={cn(
                  "block h-2 sm:h-2.5 rounded-full transition-all duration-300",
                  index === currentSlide ? "bg-[#FFA500] w-6 sm:w-7" : "bg-white/60 hover:bg-white w-2 sm:w-2.5",
                )}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-30 bg-gradient-to-b from-[#002847] to-[#003056] sm:bg-none sm:absolute sm:inset-0 sm:pointer-events-none">
        <div className="container mx-auto px-5 py-4 sm:py-0 sm:h-full sm:px-6 md:px-14 flex items-end sm:pb-10 lg:pb-12">
          <div className="max-w-2xl text-white space-y-1.5 md:space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 sm:bg-black/35 sm:backdrop-blur-xs border border-white/25 text-[#FFE0A3] text-[10px] sm:text-xs font-bold uppercase tracking-widest">
              Living · Holistic Student Care
            </span>
            <h1 className="font-league-gothic text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-wide leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              Youth Welfare Centers
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
