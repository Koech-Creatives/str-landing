"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PAYMENT_METHODS } from "@/data/landingData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function PaymentMethodsBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-method-pill]", {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 25%",
          onUpdate: (self) => {
            const idx = Math.min(
              PAYMENT_METHODS.length - 1,
              Math.floor(self.progress * PAYMENT_METHODS.length)
            );
            setActiveIdx(idx);
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Payment methods"
      className="mx-auto max-w-7xl pb-12 sm:px-6 md:pb-24 lg:px-8"
    >
      {/* Mobile: edge-to-edge swipeable horizontal pill strip per SortThatRent mobile guideline */}
      <div className="md:hidden">
        <h2 className="px-5 text-[18px] font-bold tracking-[-0.01em] text-[#163300]">
          Works with how your tenants already pay
        </h2>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto px-5">
          {PAYMENT_METHODS.map((method, idx) => {
            const highlighted = idx === activeIdx;
            return (
              <button
                key={method}
                type="button"
                data-method-pill
                onClick={() => setActiveIdx(idx)}
                className={`inline-flex h-11 shrink-0 cursor-pointer items-center rounded-full px-[18px] text-[14px] font-bold transition-colors ${
                  highlighted
                    ? "bg-[#163300] text-[#9FE870]"
                    : "bg-[#163300]/[0.08] text-[#163300]"
                }`}
              >
                {method}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop: Double-Bezel summary band */}
      <div className="hidden rounded-[2rem] bg-[#163300]/[0.05] p-1.5 ring-1 ring-[#163300]/8 md:block">
        <div className="flex flex-row items-center justify-between gap-5 rounded-[calc(2rem-0.375rem)] bg-[#F4F6F1] px-8 py-6">
          <h2 className="text-[18px] font-bold tracking-[-0.015em] text-[#163300]">
            Works with how your tenants already pay
          </h2>
          <div className="flex flex-wrap gap-2">
            {PAYMENT_METHODS.map((method, idx) => {
              const highlighted = idx === activeIdx;
              return (
                <button
                  key={method}
                  type="button"
                  data-method-pill
                  onClick={() => setActiveIdx(idx)}
                  className={`inline-flex h-11 cursor-pointer items-center rounded-full px-5 text-[14px] font-bold transition-all duration-200 ${
                    highlighted
                      ? "bg-[#163300] text-[#9FE870] ring-1 ring-[#163300]"
                      : "bg-white text-[#163300] ring-1 ring-[#163300]/10 hover:bg-[#E2F6D5]"
                  }`}
                >
                  {method}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
