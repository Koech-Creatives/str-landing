"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { ProdAppPhone, type ScrollDemoStep } from "./ProdAppPhone";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface HeroProps {
  onOpenGetStarted: () => void;
}

const PROCESS_WORDS = ["ASKED.", "PAID.", "MATCHED.", "SORTED."] as const;

export function Hero({ onOpenGetStarted }: HeroProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const desktopPinRef = useRef<HTMLDivElement>(null);
  const mobilePhonePinRef = useRef<HTMLDivElement>(null);
  const [scrollStep, setScrollStep] = useState<ScrollDemoStep>(0);
  const [typedWord, setTypedWord] = useState<string>("SORTED.");
  const [showCursor, setShowCursor] = useState<boolean>(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isDesktop } = context.conditions ?? {};

          gsap.from("[data-hero-reveal]", {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });

          // GSAP typewriter sequence showing the rent process before landing on SORTED.
          setTypedWord("");
          setShowCursor(true);
          const typeTl = gsap.timeline({ delay: 0.25 });

          PROCESS_WORDS.forEach((word, index) => {
            const isLast = index === PROCESS_WORDS.length - 1;
            const state = { len: 0 };

            typeTl.to(state, {
              len: word.length,
              duration: word.length * 0.055,
              ease: "none",
              onUpdate: () => {
                setTypedWord(word.slice(0, Math.round(state.len)));
              },
            });

            typeTl.to({}, { duration: isLast ? 0.35 : 0.45 });

            if (!isLast) {
              typeTl.to(state, {
                len: 0,
                duration: word.length * 0.032,
                ease: "none",
                onUpdate: () => {
                  setTypedWord(word.slice(0, Math.round(state.len)));
                },
              });
              typeTl.to({}, { duration: 0.08 });
            } else {
              typeTl.call(() => setShowCursor(false));
            }
          });

          const stepFromProgress = (p: number): ScrollDemoStep => {
            if (p < 0.16) return 0;
            if (p < 0.34) return 1;
            if (p < 0.52) return 2;
            if (p < 0.7) return 3;
            if (p < 0.86) return 4;
            return 5;
          };

          if (isDesktop && wrapRef.current) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: wrapRef.current,
                start: "top top",
                end: () => `+=${Math.round(window.innerHeight * 1.35)}`,
                pin: true,
                pinSpacing: true,
                scrub: 0.25,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  const next = stepFromProgress(self.progress);
                  setScrollStep((prev) => (prev === next ? prev : next));
                },
              },
            });

            tl.fromTo(
              "[data-demo-progress]",
              { scaleX: 0 },
              { scaleX: 1, ease: "none", duration: 1 },
              0
            ).fromTo(
              "[data-phone-shell]",
              { y: 8, scale: 0.985 },
              { y: 0, scale: 1, ease: "none", duration: 1 },
              0
            );
          } else if (mobilePhonePinRef.current) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: mobilePhonePinRef.current,
                start: "top 78px",
                end: () => `+=${Math.round(window.innerHeight * 1.15)}`,
                pin: true,
                pinSpacing: true,
                scrub: 0.25,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  const next = stepFromProgress(self.progress);
                  setScrollStep((prev) => (prev === next ? prev : next));
                },
              },
            });

            tl.fromTo(
              "[data-demo-progress]",
              { scaleX: 0 },
              { scaleX: 1, ease: "none", duration: 1 },
              0
            );
          }

          if (document.fonts?.ready) {
            document.fonts.ready.then(() => ScrollTrigger.refresh());
          }
        }
      );

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <section ref={wrapRef} id="top" className="relative w-full">
      <div
        ref={desktopPinRef}
        className="mx-auto flex max-w-7xl items-center px-5 pt-[92px] pb-10 sm:px-6 sm:pt-[104px] sm:pb-14 lg:min-h-[100dvh] lg:px-8 lg:pt-[84px] lg:pb-8"
      >
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <h1
              data-hero-reveal
              className="font-display text-[clamp(42px,11.2vw,88px)] leading-[0.88] tracking-[-0.02em] uppercase text-[#163300]"
            >
              <span className="sr-only">Rent, sorted.</span>
              <span aria-hidden="true" className="relative z-0 block">
                RENT,
              </span>
              <span
                aria-hidden="true"
                className="relative z-10 -mt-1 inline-flex min-h-[1.06em] items-center bg-[#9FE870] px-2.5 py-1 leading-[0.92] text-[#163300] sm:-mt-1.5 sm:px-4 sm:py-1.5"
              >
                <span>{typedWord}</span>
                {showCursor && (
                  <span className="ml-1 inline-block h-[0.82em] w-[0.09em] animate-pulse bg-[#163300]" />
                )}
              </span>
            </h1>

            <p
              data-hero-reveal
              className="mt-5 max-w-[46ch] text-[18px] leading-[1.5] text-[#454745] sm:mt-6 sm:text-[20px]"
            >
              Ask for rent, get paid by M-Pesa and see who has paid. Every payment matched to the right tenant.
            </p>

            <div
              data-hero-reveal
              className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
            >
              <button
                type="button"
                onClick={onOpenGetStarted}
                className="group flex h-14 w-full cursor-pointer items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#9FE870] px-6 text-[17px] font-extrabold text-[#163300] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#93e061] active:scale-[0.98] sm:w-auto sm:justify-start sm:py-2 sm:pr-2 sm:pl-7"
              >
                <span>Get started</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#163300] text-[#9FE870] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 sm:h-10 sm:w-10">
                  <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                </span>
              </button>

              <a
                href="#how"
                className="flex h-14 w-full items-center justify-center whitespace-nowrap rounded-full bg-[#163300]/[0.07] px-7 text-[17px] font-bold text-[#163300] transition-all duration-200 hover:bg-[#163300]/[0.12] active:scale-[0.98] sm:w-auto"
              >
                See how it works
              </a>
            </div>
          </div>

          <div
            ref={mobilePhonePinRef}
            data-hero-phone
            className="min-w-0 pb-2 lg:col-span-6 lg:pb-0"
          >
            <ProdAppPhone scrollStep={scrollStep} />
          </div>
        </div>
      </div>
    </section>
  );
}
