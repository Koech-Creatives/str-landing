"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const MONTH_SNAPSHOTS = {
  november: {
    label: "November",
    collected: 86000,
    expected: 148000,
    pct: 58,
    paid: 5,
    unpaid: 3,
  },
  october: {
    label: "October",
    collected: 148000,
    expected: 148000,
    pct: 100,
    paid: 8,
    unpaid: 0,
  },
} as const;

const GLANCE_COPY_WORDS =
  "See what's collected, who's late and what needs your decision, the moment you open the app. Request rent from everyone who hasn't paid in one tap.".split(
    " "
  );

export function MonthAtAGlance() {
  const sectionRef = useRef<HTMLElement>(null);
  const [month, setMonth] = useState<"november" | "october">("november");
  const userPickedMonthRef = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Scrubbed image scale & opacity reveal
        gsap.fromTo(
          "[data-glance-photo]",
          { scale: 0.88, opacity: 0.72 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              end: "center 45%",
              scrub: 0.4,
            },
          }
        );

        // Scrubbed word-by-word text reveal per GSAP skill
        gsap.fromTo(
          "[data-glance-word]",
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              end: "center 40%",
              scrub: 0.35,
            },
          }
        );

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 70%",
          end: "center 28%",
          onUpdate: (self) => {
            if (userPickedMonthRef.current) return;
            setMonth(self.progress > 0.52 ? "october" : "november");
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const snapshot = MONTH_SNAPSHOTS[month];

  return (
    <section
      ref={sectionRef}
      aria-label="Your month at a glance"
      className="mx-auto max-w-7xl px-3 pb-14 sm:px-6 md:pb-32 lg:px-8"
    >
      <div className="rounded-[2rem] bg-[#163300] p-1.5 ring-1 ring-[#163300] sm:rounded-[2.5rem] sm:p-2">
        <div className="grid grid-cols-1 items-center gap-6 rounded-[calc(2rem-0.375rem)] bg-[#163300] px-5 py-8 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] sm:gap-8 sm:rounded-[calc(2.5rem-0.5rem)] sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-12">
          <div className="min-w-0 lg:col-span-6">
            <h2 className="font-display text-[clamp(28px,4.5vw,56px)] leading-[0.98] tracking-[-0.01em] uppercase text-[#9FE870]">
              Your whole month at a glance.
            </h2>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.6] text-[#E2F6D5] sm:text-[17px]">
              {GLANCE_COPY_WORDS.map((word, idx) => (
                <span key={`${word}-${idx}`} data-glance-word className="inline-block">
                  {word}
                  {idx < GLANCE_COPY_WORDS.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </p>

            <div className="mt-7 overflow-hidden rounded-[24px] bg-white/10 p-1.5 ring-1 ring-white/15">
              <img
                data-glance-photo
                src="/images/kilimani-apartments.jpg"
                alt="Sunlit modern residential apartment building in Kilimani, Nairobi with stone and timber balconies"
                className="aspect-[16/9] w-full rounded-[18px] object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-[28px] bg-white/[0.08] p-5 ring-1 ring-white/12 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-[14px] font-semibold text-[#E2F6D5]">
                  {snapshot.label} collected (sample data)
                </div>

                <div
                  className="inline-flex rounded-full bg-white/10 p-1"
                  role="group"
                  aria-label="Switch sample month"
                >
                  {(["november", "october"] as const).map((key) => {
                    const active = month === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          userPickedMonthRef.current = true;
                          setMonth(key);
                        }}
                        className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-bold capitalize transition-colors ${
                          active
                            ? "bg-[#9FE870] text-[#163300]"
                            : "text-[#E2F6D5] hover:text-white"
                        }`}
                      >
                        {key}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="tabular-nums mt-4 text-[clamp(34px,6vw,68px)] font-extrabold leading-none tracking-[-0.04em] text-[#9FE870]">
                KES {snapshot.collected.toLocaleString()}
              </div>
              <div className="mt-2 text-[14px] text-[#E2F6D5]">
                of KES {snapshot.expected.toLocaleString()} expected
              </div>

              <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-white/20">
                <div
                  style={{ transform: `scaleX(${snapshot.pct / 100})` }}
                  className="h-full w-full origin-left rounded-full bg-[#9FE870] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#9FE870] px-4 py-2 text-[14px] font-bold text-[#163300]">
                  {snapshot.pct}% collected
                </span>
                <span className="rounded-full bg-white/12 px-4 py-2 text-[14px] font-bold text-white">
                  {snapshot.paid} paid
                </span>
                <span
                  className={`rounded-full px-4 py-2 text-[14px] font-bold ${
                    snapshot.unpaid > 0
                      ? "bg-[#FFEB69] text-[#3A2F00]"
                      : "bg-white/12 text-white"
                  }`}
                >
                  {snapshot.unpaid} unpaid
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
