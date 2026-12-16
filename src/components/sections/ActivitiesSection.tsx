"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    category: "LIVING",
    activities: [
      {
        title: "FREE FOOD DISTRIBUTION",
        image: "/new/Homepage/freefood.webp",
        href: "/activities/free-food-drive",
      },
      {
        title: "YOUTH WELFARE CENTERS",
        image: "/new/Homepage/YouthWelfarecenters.svg",
        href: "/activities/youth-welfare-centers",
      },
      {
        title: "FREE CLOTH DISTRIBUTION",
        image: "/new/Homepage/FreeCloth.svg",
        href: "/activities/cloth-distribution",
      },
    ],
  },
  {
    category: "LOVING",
    activities: [
      {
        title: "ENVIRONMENT CARE",
        image: "/new/Homepage/Environmentcare.webp",
        href: "/activities/environment-care",
      },
      {
        title: "MENTAL WELLNESS PROGRAM",
        image: "/new/Homepage/MentalWellnessProgram.svg",
        href: "/activities/mental-wellness-program",
      },
      {
        title: "THE HERITAGE WALK 2026",
        image: "/HeritageWalk/glimpse-students.jpg",
        href: "/heritage-walk",
      },
    ],
  },
  {
    category: "LEARNING",
    activities: [
      {
        title: "SKILLS FOR BETTER TOMORROW",
        image: "/new/Homepage/SkillForBetterTommoro.webp",
        href: "/activities/skill-development",
      },
      {
        title: "ACCESS TO EDUCATION INITIATIVE",
        image: "/new/Homepage/AccesstoEducationinitiative.webp",
        href: "/activities/access-to-education",
      },
      {
        title: "VALUE EDUCATION PROGRAM",
        image: "/ValueEducation/ImgInnexttopara.png",
        href: "/activities/value-education-program",
      },
    ],
  },
];

export function ActivitiesSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const slide = SLIDES[currentSlide];

  return (
    <div className="w-full">
      <section className="w-full py-14 md:py-20 bg-white text-center">
        <div className="container mx-auto px-4 md:px-12 max-w-6xl">
          <h2 className="section-title mb-2">Our Activities</h2>
          <p className="text-[#0067A5] font-bold tracking-widest text-xs sm:text-sm uppercase mb-6">
            Living &middot; Loving &middot; Learning
          </p>

          {/* Direct Pillar Tabs */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-10 md:mb-14" role="tablist" aria-label="Activity categories">
            {SLIDES.map((s, idx) => (
              <button
                key={s.category}
                type="button"
                role="tab"
                aria-selected={idx === currentSlide}
                onClick={() => setCurrentSlide(idx)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer",
                  idx === currentSlide
                    ? "bg-[#0067A5] text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-[#C8E8FF]/70",
                )}
              >
                {s.category}
              </button>
            ))}
          </div>

          <div className="relative px-10 sm:px-14" aria-live="polite">
            <button
              type="button"
              onClick={prevSlide}
              className="absolute left-0 top-[42%] -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
              aria-label="Previous activity category"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="absolute right-0 top-[42%] -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
              aria-label="Next activity category"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-10 justify-items-center">
              {slide.activities.map((activity) => (
                <Link
                  key={activity.href}
                  href={activity.href}
                  className="group flex flex-col items-center max-w-[260px] w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0067A5] rounded-xl p-2 transition-transform hover:-translate-y-1"
                >
                  <div className="relative overflow-hidden rounded-xl mb-4 w-[210px] h-[210px] sm:w-[223px] sm:h-[222px] border-[4px] border-[#0077B6] bg-slate-100 shadow-sm">
                    <Image
                      src={activity.image}
                      alt={activity.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="223px"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-[#003056] uppercase text-base md:text-lg group-hover:text-[#0067A5] transition-colors leading-snug px-2 text-center">
                    {activity.title}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#0067A5] group-hover:underline">
                    Explore program
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="w-full bg-[#C8E8FF] py-4 md:py-6 text-center">
        <h3 className="section-title !text-[#003056]">{slide.category}</h3>
      </div>
    </div>
  );
}
