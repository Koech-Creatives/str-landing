"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowCounterClockwise,
  ChartPieSlice,
  CheckCircle,
  ClockCounterClockwise,
  Money,
  Receipt,
} from "@phosphor-icons/react";
import { FEATURE_TILES, REMINDER_STAGES } from "@/data/landingData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const featureIcons = {
  receipt: Receipt,
  cash: Money,
  part: ChartPieSlice,
  history: ClockCounterClockwise,
} as const;

export function FeaturesBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const [matched, setMatched] = useState(false);
  const [activeStageId, setActiveStageId] = useState<string>("before");
  const [activeTileIdx, setActiveTileIdx] = useState<number>(0);

  const userToggledMatchRef = useRef(false);
  const userToggledStageRef = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-bento-top]", {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-bento-top-wrap]",
            start: "top 82%",
            once: true,
          },
        });

        // Drive live match demo and autopilot timeline briskly as user scrolls
        ScrollTrigger.create({
          trigger: "[data-bento-top-wrap]",
          start: "top 75%",
          end: "center 28%",
          onUpdate: (self) => {
            if (!userToggledMatchRef.current) {
              setMatched(self.progress > 0.32);
            }
            if (!userToggledStageRef.current) {
              if (self.progress < 0.33) setActiveStageId("before");
              else if (self.progress < 0.66) setActiveStageId("due");
              else setActiveStageId("after");
            }
          },
        });

        gsap.from("[data-bento-tile]", {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-bento-grid]",
            start: "top 82%",
            once: true,
          },
        });

        ScrollTrigger.create({
          trigger: "[data-bento-grid]",
          start: "top 72%",
          end: "bottom 25%",
          onUpdate: (self) => {
            const idx = Math.min(
              FEATURE_TILES.length - 1,
              Math.floor(self.progress * FEATURE_TILES.length)
            );
            setActiveTileIdx(idx);
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const activeStage =
    REMINDER_STAGES.find((stage) => stage.id === activeStageId) ?? REMINDER_STAGES[1];

  return (
    <section
      ref={sectionRef}
      id="features"
      className="mx-auto max-w-7xl px-5 pb-14 sm:px-6 md:pb-32 lg:px-8"
    >
      <h2 className="max-w-4xl font-display text-[clamp(30px,8vw,60px)] leading-[0.95] tracking-[-0.015em] uppercase text-[#163300]">
        Every shilling, in the right place.
      </h2>

      {/* Top row: 2 + 1 asymmetric bento */}
      <div
        data-bento-top-wrap
        className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:mt-12 lg:grid-cols-12"
      >
        <div
          data-bento-top
          className="min-w-0 rounded-[2rem] bg-[#163300] p-1.5 ring-1 ring-[#163300] lg:col-span-8"
        >
          <div className="grid h-full grid-cols-1 items-center gap-6 rounded-[calc(2rem-0.375rem)] bg-[#163300] p-5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] sm:gap-7 sm:p-8 md:grid-cols-12">
            <div className="min-w-0 md:col-span-6">
              <h3 className="text-[26px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#9FE870] sm:text-[32px]">
                Every payment, matched.
              </h3>
              <p className="mt-3 text-[15.5px] leading-[1.55] text-[#E2F6D5]/95 sm:text-[16px]">
                Payments are grouped by phone number with a likely match beside them. Assign once and we remember the number. Made a mistake? Undo it for 24 hours.
              </p>
            </div>

            <div className="min-w-0 md:col-span-6">
              <div className="rounded-[22px] bg-white p-4 text-[#0E0F0C] shadow-lg">
                <div className="flex items-center justify-between gap-2 text-[15px] font-bold">
                  <span className="font-mono tracking-tight">0722 118 904</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-bold ${
                      matched
                        ? "bg-[#E2F6D5] text-[#163300]"
                        : "bg-[#FFEB69] text-[#3A2F00]"
                    }`}
                  >
                    {matched ? "Matched" : "2 to review"}
                  </span>
                </div>

                {!matched ? (
                  <>
                    <div className="mt-3 rounded-[16px] bg-[#E2F6D5] p-3.5 text-[#163300]">
                      <div className="font-display text-[11px] tracking-[0.04em] uppercase">
                        LIKELY MATCH
                      </div>
                      <div className="mt-0.5 text-[16px] font-extrabold">
                        Peter Otieno · B2
                      </div>
                      <p className="mt-1 text-[13px] leading-[1.45] text-[#163300]/85">
                        Rent amount matches, and he paid from this number before.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        userToggledMatchRef.current = true;
                        setMatched(true);
                      }}
                      className="mt-3 flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-[#9FE870] px-4 text-[14px] font-bold text-[#163300] transition-transform duration-150 hover:bg-[#93e061] active:scale-[0.98]"
                    >
                      Assign both to Peter
                    </button>
                  </>
                ) : (
                  <div className="mt-3 rounded-[16px] bg-[#F3FBEC] p-4 text-[#163300] ring-1 ring-[#163300]/15">
                    <div className="flex items-center gap-2 text-[14px] font-extrabold">
                      <CheckCircle size={20} weight="fill" aria-hidden="true" />
                      <span>Assigned to Peter Otieno · B2</span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-[1.45] text-[#454745]">
                      Future payments from 0722 118 904 will match to B2 automatically.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        userToggledMatchRef.current = true;
                        setMatched(false);
                      }}
                      className="mt-3 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#163300]/[0.08] px-4 text-[13px] font-bold text-[#163300] transition-colors hover:bg-[#163300]/[0.14]"
                    >
                      <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
                      <span>Undo (available 24h)</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div
          data-bento-top
          className="min-w-0 rounded-[2rem] bg-[#9FE870] p-1.5 ring-1 ring-[#163300]/12 lg:col-span-4"
        >
          <div className="flex h-full flex-col justify-between rounded-[calc(2rem-0.375rem)] bg-[#9FE870] p-6 text-[#163300] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] sm:p-8">
            <div>
              <h3 className="text-[26px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[32px]">
                Requests on autopilot
              </h3>
              <p className="mt-3 text-[15.5px] leading-[1.55] text-[#163300]/90 sm:text-[16px]">
                A reminder 3 days before, a payment prompt on the due date, and a pay link by SMS if the prompt doesn&apos;t reach.
              </p>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Reminder timing">
                {REMINDER_STAGES.map((stage) => {
                  const selected = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        userToggledStageRef.current = true;
                        setActiveStageId(stage.id);
                      }}
                      className={`cursor-pointer rounded-full px-3.5 py-2 text-[13px] font-bold transition-all duration-200 active:scale-[0.97] ${
                        selected
                          ? "bg-[#163300] text-[#9FE870]"
                          : "bg-[#163300]/10 text-[#163300] hover:bg-[#163300]/16"
                      }`}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 rounded-[16px] bg-white/85 p-3.5 text-[#163300] ring-1 ring-[#163300]/10">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-bold">
                  <span>{activeStage.timing}</span>
                  <span className="font-mono text-[11px] text-[#454745]">
                    {activeStage.channel}
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-[1.45] text-[#454745]">
                  {activeStage.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row: 4 capability cards */}
      <div
        data-bento-grid
        className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
      >
        {FEATURE_TILES.map((item, idx) => {
          const IconComponent = featureIcons[item.iconName];
          const isTint = item.tone === "tint";
          const isHighlighted = idx === activeTileIdx;
          return (
            <div
              key={item.id}
              data-bento-tile
              onMouseEnter={() => setActiveTileIdx(idx)}
              className={`min-w-0 rounded-[2rem] p-1.5 ring-1 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                isTint
                  ? "bg-[#E2F6D5]/75 ring-[#163300]/10"
                  : "bg-[#163300]/[0.04] ring-[#163300]/8"
              } ${
                isHighlighted
                  ? "lg:-translate-y-1.5 ring-2 ring-[#163300]/30 shadow-[0_14px_32px_rgba(22,51,0,0.1)]"
                  : ""
              }`}
            >
              <div
                className={`flex h-full flex-row items-start gap-4 rounded-[calc(2rem-0.375rem)] p-5 sm:flex-col sm:gap-0 sm:p-7 ${
                  isTint ? "bg-[#E2F6D5]" : "bg-[#EDF1EA]"
                }`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#163300] ring-1 ring-[#163300]/8 sm:h-12 sm:w-12">
                  <IconComponent size={22} weight="bold" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[19px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#163300] sm:mt-5 sm:text-[21px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-[#454745] sm:mt-2.5 sm:leading-[1.55]">
                    {item.body}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
