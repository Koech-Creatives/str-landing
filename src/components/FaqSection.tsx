"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "@phosphor-icons/react";
import { FAQ_ITEMS } from "@/data/landingData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number>(0);
  const reduce = useReducedMotion();
  const userClickedFaqRef = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-faq-photo]",
          { scale: 0.93, opacity: 0.82 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "center center",
              scrub: 1,
            },
          }
        );

        gsap.from("[data-faq-item]", {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-faq-list]",
            start: "top 82%",
            once: true,
          },
        });

        ScrollTrigger.create({
          trigger: "[data-faq-list]",
          start: "top 68%",
          end: "bottom 30%",
          onUpdate: (self) => {
            if (userClickedFaqRef.current) return;
            const idx = Math.min(
              FAQ_ITEMS.length - 1,
              Math.floor(self.progress * FAQ_ITEMS.length)
            );
            setOpenIndex(idx);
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
      id="faq"
      className="mx-auto max-w-7xl px-5 pb-14 sm:px-6 md:pb-32 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <h2 className="font-display text-[clamp(30px,8vw,56px)] leading-[0.95] tracking-[-0.015em] uppercase text-[#163300]">
              Questions, answered.
            </h2>

            <div className="mt-5 overflow-hidden rounded-[2rem] bg-[#163300]/[0.04] p-1.5 ring-1 ring-[#163300]/10 sm:mt-7">
              <img
                data-faq-photo
                src="/images/landlord-calm.jpg"
                alt="Kenyan landlord reviewing monthly rent payments calmly on a smartphone at a sunlit desk"
                className="aspect-[16/10] w-full rounded-[calc(2rem-0.375rem)] object-cover lg:aspect-[4/3]"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div data-faq-list className="border-t border-[#0E0F0C]/12">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  data-faq-item
                  className="border-b border-[#0E0F0C]/12"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      userClickedFaqRef.current = true;
                      setOpenIndex(isOpen ? -1 : idx);
                    }}
                    className="flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-[17.5px] leading-[1.4] font-bold tracking-[-0.01em] text-[#0E0F0C] transition-colors hover:text-[#163300] sm:text-[20px]"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-[#9FE870] text-[#163300]"
                          : "bg-[#163300]/[0.07] text-[#163300]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={18} weight="bold" aria-hidden="true" />
                      ) : (
                        <Plus size={18} weight="bold" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduce ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                      >
                        <p className="pb-6 pr-2 text-[15.5px] leading-[1.6] text-[#454745] sm:pr-12 sm:text-[16px]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
