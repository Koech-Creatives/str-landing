"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SETUP_STEPS } from "@/data/landingData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-how-heading]", {
          y: 24,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
            once: true,
          },
        });

        gsap.from("[data-how-card]", {
          y: 30,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-how-grid]",
            start: "top 84%",
            once: true,
          },
        });

        gsap.fromTo(
          "[data-how-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-how-grid]",
              start: "top 75%",
              end: "bottom 35%",
              scrub: 0.35,
              onUpdate: (self) => {
                const idx = Math.min(2, Math.floor(self.progress * 3));
                setActiveStep(idx);
              },
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const cardStyles = {
    tint: {
      outer: "bg-[#E2F6D5]/70 ring-[#163300]/10",
      inner: "bg-[#E2F6D5] text-[#163300]",
      num: "text-[#163300]",
      body: "text-[#163300]/85",
    },
    subtle: {
      outer: "bg-[#163300]/[0.04] ring-[#163300]/10",
      inner: "bg-[#EDF1EA] text-[#163300]",
      num: "text-[#163300]",
      body: "text-[#454745]",
    },
    forest: {
      outer: "bg-[#163300] ring-[#163300]",
      inner: "bg-[#163300] text-[#E2F6D5] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]",
      num: "text-[#9FE870]",
      body: "text-[#E2F6D5]/90",
    },
  } as const;

  return (
    <section
      ref={sectionRef}
      id="how"
      className="mx-auto max-w-7xl px-5 pb-14 sm:px-6 md:pb-32 lg:px-8"
    >
      <h2
        data-how-heading
        className="max-w-4xl font-display text-[clamp(30px,8vw,60px)] leading-[0.95] tracking-[-0.015em] uppercase text-[#163300]"
      >
        Set up once. Get paid every month.
      </h2>

      {/* Scrubbed step progress rail */}
      <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-[#163300]/10">
        <div
          data-how-progress
          className="h-full w-full origin-left scale-x-0 rounded-full bg-[#9FE870]"
        />
      </div>

      <div
        data-how-grid
        className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:gap-5 md:grid-cols-3"
      >
        {SETUP_STEPS.map((step, idx) => {
          const style = cardStyles[step.variant];
          const isActive = idx === activeStep;
          return (
            <div
              key={step.number}
              data-how-card
              onMouseEnter={() => setActiveStep(idx)}
              className={`min-w-0 rounded-[2rem] p-1.5 ring-1 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                style.outer
              } ${
                isActive
                  ? "md:-translate-y-2 shadow-[0_18px_40px_rgba(22,51,0,0.14)] ring-2 ring-[#163300]/35"
                  : "opacity-90"
              }`}
            >
              <div
                className={`flex h-full flex-col rounded-[calc(2rem-0.375rem)] p-6 sm:p-8 ${style.inner}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`font-display text-[48px] leading-none tracking-[-0.02em] sm:text-[56px] ${style.num}`}
                  >
                    {step.number}
                  </div>
                  {isActive && (
                    <span className="rounded-full bg-[#FFEB69] px-2.5 py-1 text-[10.5px] font-extrabold text-[#3A2F00]">
                      Active step
                    </span>
                  )}
                </div>
                <h3 className="mt-7 text-[22px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[24px]">
                  {step.title}
                </h3>
                <p className={`mt-3 text-[15.5px] leading-[1.55] sm:text-[16px] ${style.body}`}>
                  {step.body}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
