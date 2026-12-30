"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowCounterClockwise, Check, CheckCircle } from "@phosphor-icons/react";
import { TENANT_POINTS } from "@/data/landingData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function ForTenants() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"full" | "part">("full");
  const [partAmount, setPartAmount] = useState<string>("12500");
  const [paid, setPaid] = useState(false);

  const userInteractedRef = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-tenant-point]", {
          x: -16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        gsap.from("[data-tenant-card]", {
          y: 28,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        // 3-stage GSAP ScrollTrigger walkthrough: Full -> Part -> Receipt (brisk scrub window)
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 75%",
          end: "center 28%",
          onUpdate: (self) => {
            if (userInteractedRef.current) return;
            const p = self.progress;
            if (p < 0.34) {
              setPaid(false);
              setMode("full");
            } else if (p < 0.7) {
              setPaid(false);
              setMode("part");
            } else {
              setMode("part");
              setPaid(true);
            }
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const numericPart = Math.min(25000, Math.max(500, Number(partAmount) || 0));
  const payAmount = mode === "full" ? 25000 : numericPart;
  const remaining = Math.max(0, 25000 - payAmount);

  return (
    <section
      ref={sectionRef}
      id="tenants"
      className="mx-auto max-w-7xl px-3 pb-14 sm:px-6 md:pb-32 lg:px-8"
    >
      <div className="rounded-[2rem] bg-[#E2F6D5]/80 p-1.5 ring-1 ring-[#163300]/10 sm:rounded-[2.5rem] sm:p-2">
        <div className="grid grid-cols-1 items-center gap-7 rounded-[calc(2rem-0.375rem)] bg-[#E2F6D5] px-5 py-8 sm:gap-10 sm:rounded-[calc(2.5rem-0.5rem)] sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="min-w-0 lg:col-span-6">
            <h2 className="font-display text-[clamp(28px,4.5vw,56px)] leading-[0.98] tracking-[-0.01em] uppercase text-[#163300]">
              Easy for tenants, too.
            </h2>

            <ul className="mt-7 flex flex-col gap-4">
              {TENANT_POINTS.map((point) => (
                <li
                  key={point}
                  data-tenant-point
                  className="flex items-start gap-3.5 text-[16px] leading-[1.45] font-medium text-[#163300] sm:text-[18px]"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#163300] text-[#9FE870]">
                    <Check size={15} weight="bold" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 justify-center lg:col-span-6">
            <div
              data-tenant-card
              className="w-full max-w-[380px] rounded-[2rem] bg-white p-5 text-[#0E0F0C] shadow-[0_20px_50px_rgba(22,51,0,0.12)] ring-1 ring-[#163300]/10 sm:p-6"
            >
              <div className="text-[13px] font-semibold text-[#454745]">
                Kilimani Heights · B2
              </div>
              <div className="mt-1 text-[24px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0E0F0C] sm:text-[26px]">
                Hi Peter, rent for November
              </div>

              {!paid ? (
                <>
                  <div
                    className="mt-5 flex flex-col gap-2.5"
                    role="radiogroup"
                    aria-label="Payment amount option"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={mode === "full"}
                      onClick={() => {
                        userInteractedRef.current = true;
                        setMode("full");
                      }}
                      className={`flex cursor-pointer items-center gap-3 rounded-[18px] px-4 py-3.5 text-left transition-all ${
                        mode === "full"
                          ? "border-2 border-[#163300] bg-[#F3FBEC]"
                          : "border border-[#0E0F0C]/14 bg-white hover:bg-[#F4F6F1]"
                      }`}
                    >
                      <span
                        className={`h-5 w-5 shrink-0 rounded-full ${
                          mode === "full"
                            ? "border-[6px] border-[#163300] bg-[#9FE870]"
                            : "border-2 border-[#868685] bg-white"
                        }`}
                      />
                      <span className="text-[15px] font-bold text-[#0E0F0C]">
                        Full amount · KES 25,000
                      </span>
                    </button>

                    <button
                      type="button"
                      role="radio"
                      aria-checked={mode === "part"}
                      onClick={() => {
                        userInteractedRef.current = true;
                        setMode("part");
                      }}
                      className={`flex cursor-pointer items-center gap-3 rounded-[18px] px-4 py-3.5 text-left transition-all ${
                        mode === "part"
                          ? "border-2 border-[#163300] bg-[#F3FBEC]"
                          : "border border-[#0E0F0C]/14 bg-white hover:bg-[#F4F6F1]"
                      }`}
                    >
                      <span
                        className={`h-5 w-5 shrink-0 rounded-full ${
                          mode === "part"
                            ? "border-[6px] border-[#163300] bg-[#9FE870]"
                            : "border-2 border-[#868685] bg-white"
                        }`}
                      />
                      <span className="text-[15px] font-bold text-[#0E0F0C]">
                        Part payment
                      </span>
                    </button>
                  </div>

                  {mode === "part" && (
                    <div className="mt-3 rounded-[16px] bg-[#F4F6F1] p-3.5">
                      <label
                        htmlFor="part-amount-input"
                        className="block text-[12px] font-bold text-[#163300]"
                      >
                        Amount to pay now (KES)
                      </label>
                      <input
                        id="part-amount-input"
                        type="number"
                        min={500}
                        max={25000}
                        step={500}
                        value={partAmount}
                        onChange={(e) => {
                          userInteractedRef.current = true;
                          setPartAmount(e.target.value);
                        }}
                        className="mt-1.5 w-full rounded-xl border border-[#868685] bg-white px-3 py-2 font-mono text-[16px] font-bold text-[#0E0F0C]"
                      />
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-[12px] text-[#454745]">
                          Remaining balance:
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-bold ${
                            remaining > 0
                              ? "bg-[#FFEB69] text-[#3A2F00]"
                              : "bg-[#E2F6D5] text-[#163300]"
                          }`}
                        >
                          KES {remaining.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="mt-3.5 rounded-[16px] bg-[#163300]/[0.07] px-4 py-3 text-[13px] text-[#454745]">
                    We&apos;ll send the M-Pesa prompt to
                    <div className="mt-0.5 font-mono text-[16px] font-bold text-[#0E0F0C]">
                      +254 722 118 904
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      userInteractedRef.current = true;
                      setPaid(true);
                    }}
                    className="mt-4 flex h-14 w-full cursor-pointer items-center justify-center rounded-full bg-[#9FE870] text-[16px] font-bold text-[#163300] transition-all duration-200 hover:bg-[#93e061] active:scale-[0.98]"
                  >
                    Pay KES {payAmount.toLocaleString()}
                  </button>
                </>
              ) : (
                <div className="mt-5 rounded-[20px] bg-[#F3FBEC] p-5 text-[#163300] ring-1 ring-[#163300]/15">
                  <div className="flex items-center gap-2.5 text-[16px] font-extrabold">
                    <CheckCircle size={22} weight="fill" aria-hidden="true" />
                    <span>Payment received</span>
                  </div>
                  <div className="tabular-nums mt-2 text-[28px] font-extrabold tracking-[-0.03em]">
                    KES {payAmount.toLocaleString()}
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-[#454745]">
                    Receipt texted to +254 722 118 904.{" "}
                    {remaining > 0
                      ? `Balance due: KES ${remaining.toLocaleString()}.`
                      : "November rent is settled."}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      userInteractedRef.current = true;
                      setPaid(false);
                    }}
                    className="mt-4 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 text-[13px] font-bold text-[#163300] ring-1 ring-[#163300]/12 hover:bg-[#E2F6D5]"
                  >
                    <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
                    <span>Try another amount</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
