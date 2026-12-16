"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const locations = [
  { label: "NOIDA", query: "Noida, Uttar Pradesh, India" },
  { label: "KANPUR (AWADHPURI)", query: "Awadhpuri, Kanpur, Uttar Pradesh, India" },
  { label: "KANPUR (KALYANPUR)", query: "Kalyanpur, Kanpur, Uttar Pradesh, India" },
  { label: "KANPUR (GURUDEV CHAURAHA)", query: "Gurudev Chauraha, Kanpur, Uttar Pradesh, India" },
  { label: "BANGALORE", query: "Bengaluru, Karnataka, India" },
  { label: "SULTANPUR", query: "Sultanpur, Uttar Pradesh, India" },
  { label: "LUCKNOW", query: "Lucknow, Uttar Pradesh, India" },
  { label: "KANNAUJ", query: "Kannauj, Uttar Pradesh, India" },
  { label: "MAINPURI", query: "Mainpuri, Uttar Pradesh, India" },
];

export function ProjectLocationsSection() {
  const [selectedIndex, setSelectedIndex] = useState(2); // Default: Kalyanpur, Kanpur HQ
  const active = locations[selectedIndex];
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(active.query)}&t=&z=12&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="project-locations" className="py-14 md:py-20 bg-white scroll-mt-16">
      <div className="container mx-auto px-6 md:px-14 max-w-6xl">
        <h2 className="section-title mb-4">Our Project Locations</h2>
        <p className="text-center text-slate-600 text-sm md:text-base max-w-2xl mx-auto mb-10 md:mb-14">
          Select any active center below to view its city location on the map.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-100">
            <iframe
              key={active.query}
              src={mapUrl}
              title={`Map showing ${active.label} project location`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            />
          </div>

          <div>
            <h3 className="font-bold text-[#0067A5] text-lg md:text-xl mb-5 uppercase tracking-wide">
              Centres in Primary Locations
            </h3>
            <ol className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2">
              {locations.map((loc, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <li key={loc.label}>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={cn(
                        "w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-center gap-3 text-sm md:text-base font-semibold cursor-pointer",
                        isActive
                          ? "bg-[#0067A5] text-white border-[#0067A5] shadow-xs"
                          : "bg-slate-50 text-slate-800 border-slate-200 hover:border-[#0067A5] hover:bg-[#C8E8FF]/30",
                      )}
                    >
                      <span
                        className={cn(
                          "w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0",
                          isActive ? "bg-[#FFA500] text-slate-950" : "bg-[#C8E8FF]/70 text-[#003056]",
                        )}
                      >
                        {idx + 1}
                      </span>
                      <span className="flex-1">{loc.label}</span>
                      <MapPin
                        className={cn("w-4 h-4 shrink-0", isActive ? "text-[#FFA500]" : "text-slate-400")}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
