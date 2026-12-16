"use client";

import { useState, useEffect, useRef } from "react";

export interface ImpactStatItem {
  numericValue: number;
  suffix: string;
  label: string;
  sub: string;
}

const DEFAULT_STATS: ImpactStatItem[] = [
  { numericValue: 90000, suffix: "+", label: "PLATES", sub: "SERVED IN UNDERPRIVILEGED SCHOOLS" },
  { numericValue: 700, suffix: "+", label: "MEALS", sub: "SERVED WEEKLY IN SLUMS" },
  { numericValue: 5000, suffix: "+", label: "CHILDREN", sub: "RECEIVED QUALITY EDUCATION KIT" },
  { numericValue: 500, suffix: "+", label: "CHILDREN", sub: "BENEFITTED THROUGH FREE COACHING" },
];

function StatCard({
  numericValue,
  suffix,
  label,
  sub,
  animateFromZero,
}: ImpactStatItem & { animateFromZero: boolean }) {
  const [displayValue, setDisplayValue] = useState(numericValue);

  useEffect(() => {
    if (!animateFromZero) {
      setDisplayValue(numericValue);
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setDisplayValue(numericValue);
      return;
    }

    let startTime: number | null = null;
    let animationFrame = 0;
    const duration = 1600;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.floor(eased * numericValue));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setDisplayValue(numericValue);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [animateFromZero, numericValue]);

  return (
    <div className="flex flex-col items-center group">
      <h3 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-[#003056] mb-1 tabular-nums transition-transform duration-300 group-hover:scale-105">
        {displayValue.toLocaleString("en-IN")}
        <span>{suffix}</span>
      </h3>
      <p className="text-[#0067A5] font-bold uppercase tracking-widest text-sm md:text-base mb-1.5">
        {label}
      </p>
      <p className="text-slate-600 text-xs max-w-[200px] uppercase font-medium leading-snug">
        {sub}
      </p>
    </div>
  );
}

export function ImpactSection({ stats }: { stats?: ImpactStatItem[] }) {
  const items = stats && stats.length > 0 ? stats : DEFAULT_STATS;
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasIntersected, setHasIntersected] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasIntersected(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="w-full">
      <div className="w-full h-4 md:h-8 bg-[#C8E8FF]" />

      <section aria-label="Our Grassroots Impact" className="relative w-full py-14 md:py-20 bg-white overflow-hidden">
        <div className="absolute -top-4 right-6 md:right-16 w-28 h-28 md:w-36 md:h-36 rounded-full border-[5px] border-[#C8E8FF]/60" />
        <div className="absolute top-8 right-16 md:right-36 w-16 h-16 md:w-24 md:h-24 rounded-full border-[4px] border-[#C8E8FF]/40" />
        <div className="absolute -bottom-6 -left-6 w-32 h-32 md:w-44 md:h-44 rounded-full border-[6px] border-[#C8E8FF]/50" />
        <div className="absolute bottom-10 left-6 w-20 h-20 md:w-24 md:h-24 rounded-full border-[4px] border-[#C8E8FF]/35" />

        <div className="relative container mx-auto px-6 md:px-14 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-4 md:gap-8 text-center">
            {items.map((stat, index) => (
              <StatCard
                key={`${stat.label}-${index}`}
                {...stat}
                animateFromZero={hasIntersected}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="w-full h-4 md:h-8 bg-[#C8E8FF]" />
    </div>
  );
}
