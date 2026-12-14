"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const activitiesDropdown = {
  Living: [
    { label: "Food Distribution", href: "/activities/free-food-drive" },
    {
      label: "Youth Welfare Centers",
      href: "/activities/youth-welfare-centers",
    },
    { label: "Cloth Distribution", href: "/activities/cloth-distribution" },
  ],
  Learning: [
    {
      label: "Access To Education Initiative",
      href: "/activities/access-to-education",
    },
    {
      label: "Skill Development Program",
      href: "/activities/skill-development",
    },
    {
      label: "Value Education Program",
      href: "/activities/value-education-program",
    },
  ],
  Loving: [
    { label: "Environment Care", href: "/activities/environment-care" },
    {
      label: "Mental Wellness Program",
      href: "/activities/mental-wellness-program",
    },
  ],
};

const getInvolvedDropdown = [
  { label: "Become A Volunteer", href: "/join-us?interest=volunteer#application-form" },
  { label: "Internships", href: "/join-us?interest=internship#application-form" },
  { label: "Corporate Partnership & CSR", href: "/join-us?interest=corporate#application-form" },
];

export function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const toggleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <header className="w-full flex flex-col font-sans bg-white border-b border-slate-200 shadow-xs sticky top-0 z-50">
      <div className="w-full flex justify-end px-4 md:px-12 pt-1.5 pb-1">
        <Link
          href="/support-a-cause"
          className="flex items-center justify-center gap-2 font-extrabold text-slate-950 uppercase tracking-wide rounded-none bg-[#FFA500] hover:bg-[#e59400] transition-colors shadow-sm w-[195px] h-[38px] text-xs sm:text-sm md:w-[265px] md:h-[46px] md:text-base"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5 fill-slate-950 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          SUPPORT A CAUSE
        </Link>
      </div>

      <div className="w-full">
        <div className="container mx-auto px-4 md:px-12 py-2 md:py-2.5 flex items-center justify-between">
          <Link href="/" className="flex items-center group shrink-0">
            <Image
              src="/nav/evolve-full-logo.png"
              alt="Evolve Sangh Foundation — Living, Loving, Learning"
              width={762}
              height={235}
              className="h-12 sm:h-14 md:h-16 w-auto object-contain"
              priority
            />
          </Link>

            <nav ref={navRef} aria-label="Main navigation" className="hidden md:flex items-center gap-8">
              <Link
                href="/about-us"
                className="text-sm font-bold text-slate-700 hover:text-[#0067A5] uppercase tracking-wide transition-colors"
              >
                About Us
              </Link>

              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown("activities")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={openDropdown === "activities"}
                  aria-haspopup="true"
                  onClick={() => toggleDropdown("activities")}
                  className="text-sm font-bold text-slate-700 hover:text-[#0067A5] uppercase tracking-wide flex items-center gap-1 transition-colors cursor-pointer"
                >
                  Our Activities
                  <svg
                    className={`w-3 h-3 transition-transform ${openDropdown === "activities" ? "rotate-180" : ""}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {openDropdown === "activities" && (
                  <div className="absolute top-full left-0 pt-2 z-50 min-w-[320px]">
                    <div className="bg-white rounded-lg shadow-xl border border-gray-100 p-6">
                      <h3 className="font-bold text-[#0067A5] text-base mb-4 uppercase">
                        Our Activities
                      </h3>
                      {Object.entries(activitiesDropdown).map(([category, items]) => (
                        <div key={category} className="mb-4 last:mb-0">
                          <h4 className="font-bold text-slate-800 text-sm mb-2">
                            {category}
                          </h4>
                          <ul className="space-y-1 pl-3">
                            {items.map((item) => (
                              <li key={item.label}>
                                <Link
                                  href={item.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className="text-sm text-slate-600 hover:text-[#0067A5] transition-colors block py-[2px]"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown("involved")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={openDropdown === "involved"}
                  aria-haspopup="true"
                  onClick={() => toggleDropdown("involved")}
                  className="text-sm font-bold text-slate-700 hover:text-[#0067A5] uppercase tracking-wide flex items-center gap-1 transition-colors cursor-pointer"
                >
                  Get Involved
                  <svg
                    className={`w-3 h-3 transition-transform ${openDropdown === "involved" ? "rotate-180" : ""}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {openDropdown === "involved" && (
                  <div className="absolute top-full left-0 pt-2 z-50 min-w-[260px]">
                    <div className="bg-white rounded-lg shadow-xl border border-gray-100 p-5">
                      <h3 className="font-bold text-[#0067A5] text-base mb-3 uppercase">
                        Get Involved
                      </h3>
                      <ul className="space-y-2">
                        {getInvolvedDropdown.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenDropdown(null)}
                              className="text-sm font-semibold text-slate-700 hover:text-[#0067A5] transition-colors block py-1"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/heritage-walk"
                className="text-sm font-bold text-[#0067A5] hover:text-[#003056] uppercase tracking-wide transition-colors flex items-center gap-1.5"
              >
                Heritage Walk
                <span className="bg-[#FFA500] text-slate-950 text-[10px] px-1.5 py-0.5 rounded font-black tracking-normal">
                  NEW
                </span>
              </Link>

              <Link
                href="/contact-us"
                className="text-sm font-bold text-slate-700 hover:text-[#0067A5] uppercase tracking-wide transition-colors"
              >
                Contact Us
              </Link>
            </nav>

            <div className="md:hidden flex items-center">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="text-slate-800 hover:bg-slate-100"
              >
                {isMobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </Button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div
              id="mobile-navigation-drawer"
              className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg py-4 px-6 flex flex-col gap-4 h-[calc(100vh-92px)] overflow-y-auto z-50"
            >
              <Link
                href="/"
                className="text-base font-bold text-slate-800 hover:text-[#0067A5]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                HOME
              </Link>
              <Link
                href="/about-us"
                className="text-base font-bold text-slate-800 hover:text-[#0067A5]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ABOUT US
              </Link>

              <div className="flex flex-col gap-2">
                <div className="text-base font-bold text-slate-800 uppercase">
                  Our Activities
                </div>
                <div className="pl-4 flex flex-col gap-2 border-l-2 border-slate-100">
                  {Object.entries(activitiesDropdown).map(([category, items]) => (
                    <div key={category}>
                      <div className="text-sm font-semibold text-slate-900 mb-1">
                        {category}
                      </div>
                      {items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="block text-sm text-slate-600 py-1 hover:text-[#0067A5]"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="text-base font-bold text-slate-800 uppercase">
                  Get Involved
                </div>
                <div className="pl-4 flex flex-col gap-1 border-l-2 border-slate-100">
                  {getInvolvedDropdown.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block text-sm text-slate-600 py-1 hover:text-[#0067A5]"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/heritage-walk"
                className="text-base font-bold text-[#0067A5] flex items-center justify-between"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span>THE HERITAGE WALK</span>
                <span className="bg-[#FFA500] text-slate-950 text-[10px] px-2 py-0.5 rounded font-black">
                  NEW
                </span>
              </Link>

              <Link
                href="/contact-us"
                className="text-base font-bold text-slate-800 hover:text-[#0067A5]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                CONTACT US
              </Link>

              <Link
                href="/support-a-cause"
                className="flex items-center justify-center gap-2 font-extrabold text-slate-950 uppercase tracking-wide rounded-sm py-3 mt-4 bg-[#FFA500] hover:bg-[#e59400] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                SUPPORT A CAUSE
              </Link>
            </div>
          )}
      </div>
    </header>
  );
}
