"use client";

import { useState, useEffect, useRef } from "react";

interface ImpactStatProps {
  value: number;
  description: string;
  animateFromZero: boolean;
}

function ImpactStat({ value, description, animateFromZero }: ImpactStatProps) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!animateFromZero) {
      setDisplayValue(value);
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    let startTime: number | null = null;
    let animationFrame = 0;
    const duration = 1600;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.floor(eased * value));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [animateFromZero, value]);

  return (
    <div className="flex flex-col items-start text-left">
      <h3 className="font-heading font-bold text-white text-5xl md:text-6xl mb-2 tabular-nums">
        {displayValue.toLocaleString("en-IN")}+
      </h3>
      <p className="text-white/95 uppercase text-sm md:text-base font-medium max-w-[260px] leading-snug">
        {description}
      </p>
    </div>
  );
}

const stats = [
  { value: 700, desc: "MEALS SERVED WEEKLY IN SLUMS" },
  { value: 90000, desc: "PLATES SERVED IN UNDERPRIVILEGED SCHOOLS" },
  { value: 5000, desc: "CHILDREN RECEIVED QUALITY EDUCATION KIT" },
  { value: 500, desc: "CHILDREN BENEFITTED THROUGH FREE COACHING" },
  { value: 70, desc: "UNDERPRIVILEGED STUDENTS PLACED IN TECH JOBS WITH VOLUNTEER MENTORSHIP" },
  { value: 7, desc: "SLUM AREAS COVERED" },
];

export function AboutImpactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#0067A5] py-14 md:py-20 text-white">
      <div className="container mx-auto px-6 md:px-14 max-w-6xl">
        <h2 className="font-heading text-4xl md:text-6xl text-center uppercase mb-8 md:mb-12 tracking-wide">
          Our Impact
        </h2>

        <div className="w-full h-px bg-white/40 mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
          {stats.map((stat) => (
            <ImpactStat
              key={stat.desc}
              value={stat.value}
              description={stat.desc}
              animateFromZero={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
