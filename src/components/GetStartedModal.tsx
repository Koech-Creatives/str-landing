"use client";

import { useState, useEffect, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CheckCircle, X } from "@phosphor-icons/react";
import { APP_LOGIN_URL } from "@/data/landingData";

interface GetStartedModalProps {
  open: boolean;
  onClose: () => void;
}

export function GetStartedModal({ open, onClose }: GetStartedModalProps) {
  const reduce = useReducedMotion();
  const [propertyName, setPropertyName] = useState("");
  const [phone, setPhone] = useState("");
  const [unitCount, setUnitCount] = useState("1-10");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\s+/g, "");
    if (!propertyName.trim()) {
      setError("Enter your property name so we can set up your units.");
      return;
    }
    if (!/^(07|01|7|1)\d{8}$/.test(cleanedPhone.replace(/^\+?254/, ""))) {
      setError("Enter a valid Kenyan mobile number, for example 0712 345 678.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="get-started-title"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-[#0E0F0C]/55 backdrop-blur-sm"
          />

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[2rem] bg-[#E2F6D5] p-1.5 shadow-2xl ring-1 ring-[#163300]/15"
          >
            <div className="rounded-[calc(2rem-0.375rem)] bg-white p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2
                    id="get-started-title"
                    className="text-[24px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#163300]"
                  >
                    {submitted ? "You are ready to add units" : "Set up your first property"}
                  </h2>
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-[#454745]">
                    {submitted
                      ? `Continue to the SortThatRent web app to finish setting up ${propertyName}.`
                      : "Takes under two minutes. Add units once and let rent requests run."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Close modal"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#163300]/[0.07] text-[#163300] hover:bg-[#163300]/[0.14]"
                >
                  <X size={18} weight="bold" aria-hidden="true" />
                </button>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="property-name"
                      className="text-[13px] font-bold text-[#163300]"
                    >
                      Property name
                    </label>
                    <input
                      id="property-name"
                      type="text"
                      value={propertyName}
                      onChange={(e) => setPropertyName(e.target.value)}
                      placeholder="Kilimani Heights"
                      className="h-12 rounded-xl border border-[#868685] bg-white px-4 text-[15px] font-medium text-[#0E0F0C] placeholder:text-[#6B6E6B]"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="landlord-phone"
                      className="text-[13px] font-bold text-[#163300]"
                    >
                      Your M-Pesa phone number
                    </label>
                    <div className="flex h-12 items-center overflow-hidden rounded-xl border border-[#868685] bg-white focus-within:ring-2 focus-within:ring-[#163300]">
                      <span className="border-r border-[#0E0F0C]/12 bg-[#F4F6F1] px-3.5 py-3 font-mono text-[14px] font-bold text-[#163300]">
                        +254
                      </span>
                      <input
                        id="landlord-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0712 345 678"
                        className="h-full w-full px-3.5 text-[15px] font-medium text-[#0E0F0C] placeholder:text-[#6B6E6B] focus:outline-none"
                      />
                    </div>
                    <p className="text-[12px] text-[#454745]">
                      Typing 0712 or 712 both work.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-[13px] font-bold text-[#163300]">
                      How many units?
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {["1-10", "11-30", "31+"].map((range) => {
                        const active = unitCount === range;
                        return (
                          <button
                            key={range}
                            type="button"
                            onClick={() => setUnitCount(range)}
                            className={`h-11 cursor-pointer rounded-full text-[13px] font-bold transition-colors ${
                              active
                                ? "bg-[#163300] text-[#9FE870]"
                                : "bg-[#F4F6F1] text-[#163300] hover:bg-[#E2F6D5]"
                            }`}
                          >
                            {range} units
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#FDE8E8] px-3.5 py-2.5 text-[13px] font-semibold text-[#A31E22]"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="mt-2 flex h-13 w-full cursor-pointer items-center justify-center rounded-full bg-[#9FE870] text-[16px] font-bold text-[#163300] transition-transform duration-150 hover:bg-[#93e061] active:scale-[0.98]"
                  >
                    Continue setup
                  </button>

                  <a
                    href={APP_LOGIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center text-[14px] font-bold text-[#163300] underline underline-offset-4"
                  >
                    Already have an account? Log in
                  </a>
                </form>
              ) : (
                <div className="mt-6 flex flex-col gap-4">
                  <div className="rounded-2xl bg-[#F3FBEC] p-4 text-[#163300] ring-1 ring-[#163300]/12">
                    <div className="flex items-center gap-2 text-[15px] font-bold">
                      <CheckCircle size={20} weight="fill" aria-hidden="true" />
                      <span>{propertyName} ({unitCount} units)</span>
                    </div>
                    <p className="mt-1 text-[13px] text-[#454745]">
                      Open the SortThatRent app to create your units and send your first tenant pay links.
                    </p>
                  </div>

                  <a
                    href={APP_LOGIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#163300] text-[16px] font-bold text-[#9FE870] hover:bg-[#0F2300]"
                  >
                    <span>Open SortThatRent app</span>
                    <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
