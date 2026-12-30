"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CaretRight } from "@phosphor-icons/react";
import { APP_LOGIN_URL, NAV_LINKS } from "@/data/landingData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface NavbarProps {
  onOpenGetStarted: () => void;
}

export function Navbar({ onOpenGetStarted }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-scroll-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.15,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: headerRef }
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-30 border-b border-[#E8EBE6] bg-white/92 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="SortThatRent home"
          className="flex shrink-0 items-center"
        >
          <img
            src="/assets/logo-on-light-h.png"
            alt="SortThatRent"
            className="h-6 w-auto object-contain sm:h-8"
          />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex min-h-[44px] items-center rounded-full px-4 text-[15px] font-semibold text-[#0E0F0C] transition-colors duration-200 hover:bg-[#163300]/[0.06] hover:text-[#163300]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={APP_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 items-center whitespace-nowrap rounded-full bg-[#163300]/[0.07] px-5 text-[15px] font-bold text-[#163300] transition-all duration-200 hover:bg-[#163300]/[0.13] active:scale-[0.98] sm:flex"
          >
            Log in
          </a>

          <button
            type="button"
            onClick={onOpenGetStarted}
            className="group flex h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-[#9FE870] py-1 pr-1 pl-3.5 text-[13px] font-bold text-[#163300] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] transition-all duration-200 hover:bg-[#93e061] active:scale-[0.98] sm:h-11 sm:gap-2 sm:py-1.5 sm:pr-1.5 sm:pl-5 sm:text-[15px]"
          >
            <span>Get started</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#163300] text-[#9FE870] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 sm:h-8 sm:w-8">
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#163300]/[0.07] text-[#163300] transition-colors duration-200 hover:bg-[#163300]/[0.13] active:scale-[0.96] sm:h-11 sm:w-11 lg:hidden"
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span
              aria-hidden="true"
              className={`absolute h-[2px] w-5 rounded-full bg-[#163300] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                menuOpen ? "translate-y-0 rotate-45" : "-translate-y-[5px]"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-[2px] w-5 rounded-full bg-[#163300] transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-[2px] w-5 rounded-full bg-[#163300] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                menuOpen ? "translate-y-0 -rotate-45" : "translate-y-[5px]"
              }`}
            />
          </button>
        </div>
      </div>

      {/* GSAP scrubbed scroll progress bar */}
      <div
        aria-hidden="true"
        data-scroll-progress
        className="h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#163300] via-[#9FE870] to-[#FFEB69]"
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            className="px-4 pt-2 pb-4 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col rounded-[24px] bg-[#E2F6D5] px-5 py-2 shadow-lg ring-1 ring-[#163300]/10">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[52px] items-center justify-between border-t border-[#163300]/15 text-[17px] font-bold text-[#163300] first:border-t-0"
                >
                  <span>{item.label}</span>
                  <CaretRight size={18} weight="bold" aria-hidden="true" />
                </a>
              ))}
              <a
                href={APP_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-1 mb-2 flex h-12 items-center justify-center rounded-full bg-white text-[15px] font-bold text-[#163300] ring-1 ring-[#163300]/10"
              >
                Log in to existing account
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
