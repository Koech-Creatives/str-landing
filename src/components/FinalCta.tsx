"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "@phosphor-icons/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface FinalCtaProps {
  onOpenGetStarted: () => void;
}

export function FinalCta({ onOpenGetStarted }: FinalCtaProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-cta-box]",
          { scale: 0.94, y: 28, opacity: 0.75 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              end: "center 60%",
              scrub: 0.35,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="get-started"
      aria-label="Get started"
      className="mx-auto max-w-7xl px-3 pb-12 sm:px-6 md:pb-24 lg:px-8"
    >
      <div
        data-cta-box
        className="rounded-[2rem] bg-[#9FE870] p-1.5 ring-1 ring-[#163300]/12 sm:rounded-[2.5rem] sm:p-2"
      >
        <div className="rounded-[calc(2rem-0.375rem)] bg-[#9FE870] px-5 py-10 text-center text-[#163300] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] sm:rounded-[calc(2.5rem-0.5rem)] sm:px-10 sm:py-20">
          <h2 className="mx-auto max-w-4xl font-display text-[clamp(28px,5.4vw,72px)] leading-[0.96] tracking-[-0.015em] uppercase">
            Stop chasing rent. Start sorting it.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[16px] leading-[1.55] text-[#163300]/90 sm:mt-6 sm:text-[18px]">
            Set up your first property today. Add your units, add your tenants and let the requests go out.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={onOpenGetStarted}
              className="group flex h-14 w-full cursor-pointer items-center justify-between gap-3 whitespace-nowrap rounded-full bg-[#163300] py-2 pr-2 pl-7 text-[17px] font-bold text-white transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#0F2300] active:scale-[0.98] sm:w-auto sm:justify-start"
            >
              <span>Get started</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9FE870] text-[#163300] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
              </span>
            </button>

            <a
              href="#how"
              className="flex h-14 w-full items-center justify-center whitespace-nowrap rounded-full bg-[#163300]/12 px-7 text-[17px] font-bold text-[#163300] transition-all duration-200 hover:bg-[#163300]/18 active:scale-[0.98] sm:w-auto"
            >
              See how it works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
