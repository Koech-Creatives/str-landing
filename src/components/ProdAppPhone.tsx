"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  Bell,
  CaretDown,
  ChatCircleText,
  CheckCircle,
  MagnifyingGlass,
  PaperPlaneTilt,
  Sparkle,
  UserCircle,
} from "@phosphor-icons/react";

type ProdTab = "home" | "payments" | "tenants" | "settings";
type HomeFilter = "all" | "paid" | "partial" | "unpaid";
type PaymentsFilter = "all" | "matched" | "unmatched";
type TenantsFilter = "all" | "active" | "moved";

// 0: Home Register | 1: Unmatched Matcher | 2: Auto-matched Peter B2 | 3: Payments List | 4: Tenants | 5: Settings
export type ScrollDemoStep = 0 | 1 | 2 | 3 | 4 | 5;

interface ProdAppPhoneProps {
  scrollStep?: ScrollDemoStep;
}

interface RegisterRow {
  id: string;
  unit: string;
  name: string;
  property: string;
  phone: string;
  rent: number;
  paid: number;
  state: "paid" | "partial" | "unpaid";
  daysLate?: number;
  lastPaidNote?: string;
}

interface PaymentTx {
  id: string;
  code: string;
  amount: number;
  phone: string;
  when: string;
  group: "TODAY" | "YESTERDAY";
  status: "matched" | "unmatched";
  tenantName?: string;
  unit?: string;
  likelyUnit?: string;
  likelyName?: string;
}

const INITIAL_REGISTER: RegisterRow[] = [
  {
    id: "t1",
    unit: "C2",
    name: "Grace Wanjiku",
    property: "Kilimani Heights",
    phone: "+254 712 345 678",
    rent: 28000,
    paid: 28000,
    state: "paid",
    lastPaidNote: "Paid 14 Dec via M-Pesa",
  },
  {
    id: "t2",
    unit: "B4",
    name: "Daniel Mwangi",
    property: "Kilimani Heights",
    phone: "+254 720 419 882",
    rent: 25000,
    paid: 0,
    state: "unpaid",
    daysLate: 7,
    lastPaidNote: "Last paid: 10 Nov via M-Pesa",
  },
  {
    id: "t3",
    unit: "A3",
    name: "Mercy Achieng",
    property: "Kilimani Heights",
    phone: "+254 733 540 217",
    rent: 18000,
    paid: 9000,
    state: "partial",
    daysLate: 3,
    lastPaidNote: "Part paid: 16 Dec via M-Pesa",
  },
  {
    id: "t4",
    unit: "B2",
    name: "Peter Otieno",
    property: "Kilimani Heights",
    phone: "+254 722 118 904",
    rent: 25000,
    paid: 0,
    state: "unpaid",
    daysLate: 5,
    lastPaidNote: "Last paid: 5 Nov via M-Pesa",
  },
  {
    id: "t5",
    unit: "A1",
    name: "Brian Kamau",
    property: "Kilimani Heights",
    phone: "+254 711 908 331",
    rent: 32000,
    paid: 32000,
    state: "paid",
    lastPaidNote: "Paid 5 Dec via M-Pesa",
  },
];

const INITIAL_PAYMENTS: PaymentTx[] = [
  {
    id: "p1",
    code: "SLK8Q2M9VP",
    amount: 25000,
    phone: "0722 118 904",
    when: "10:24 AM",
    group: "TODAY",
    status: "unmatched",
    likelyUnit: "B2",
    likelyName: "Peter Otieno",
  },
  {
    id: "p2",
    code: "SLK7R4N1CX",
    amount: 28000,
    phone: "0712 345 678",
    when: "08:15 AM",
    group: "TODAY",
    status: "matched",
    tenantName: "Grace Wanjiku",
    unit: "C2",
  },
  {
    id: "p3",
    code: "SLJ5W8T3AZ",
    amount: 9000,
    phone: "0733 540 217",
    when: "4:42 PM",
    group: "YESTERDAY",
    status: "unmatched",
    likelyUnit: "A3",
    likelyName: "Mercy Achieng",
  },
  {
    id: "p4",
    code: "SLJ1D6K9PL",
    amount: 32000,
    phone: "0711 908 331",
    when: "11:08 AM",
    group: "YESTERDAY",
    status: "matched",
    tenantName: "Brian Kamau",
    unit: "A1",
  },
];

const STEP_PILLS = [
  { step: 0, label: "Register", caption: "See collected vs overdue across every unit" },
  { step: 1, label: "Unmatched", caption: "Incoming M-Pesa payments grouped by phone" },
  { step: 2, label: "Matched", caption: "Assign once to Peter B2 and update the register" },
  { step: 3, label: "Payments", caption: "Search any transaction by unit, phone or code" },
  { step: 4, label: "Tenants", caption: "Active and moved-out tenant history in one place" },
  { step: 5, label: "Settings", caption: "Paybill channel and automated rent reminders" },
] as const;

export function ProdAppPhone({ scrollStep }: ProdAppPhoneProps) {
  const reduce = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ProdTab>("home");
  const [showUnmatchedScreen, setShowUnmatchedScreen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<"December" | "November">("December");
  const [homeFilter, setHomeFilter] = useState<HomeFilter>("all");
  const [paymentsFilter, setPaymentsFilter] = useState<PaymentsFilter>("all");
  const [tenantsFilter, setTenantsFilter] = useState<TenantsFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [register, setRegister] = useState<RegisterRow[]>(INITIAL_REGISTER);
  const [payments, setPayments] = useState<PaymentTx[]>(INITIAL_PAYMENTS);
  const [nudgedIds, setNudgedIds] = useState<Record<string, boolean>>({});
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [rentReminders, setRentReminders] = useState(true);
  const [paymentAlerts, setPaymentAlerts] = useState(true);
  const [userInteracted, setUserInteracted] = useState(false);
  const prevScrollStepRef = useRef<ScrollDemoStep | undefined>(undefined);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((current) => (current === msg ? null : current));
    }, 2200);
  };

  useEffect(() => {
    if (scrollStep === undefined || userInteracted) return;
    if (prevScrollStepRef.current === scrollStep) return;
    prevScrollStepRef.current = scrollStep;

    if (scrollStep === 0) {
      setShowUnmatchedScreen(false);
      setActiveTab("home");
      setHomeFilter("all");
      setRegister(INITIAL_REGISTER);
      setPayments(INITIAL_PAYMENTS);
      setToastMsg(null);
    } else if (scrollStep === 1) {
      setActiveTab("home");
      setShowUnmatchedScreen(true);
      setRegister(INITIAL_REGISTER);
      setPayments(INITIAL_PAYMENTS);
      setToastMsg(null);
    } else if (scrollStep === 2) {
      setActiveTab("home");
      setShowUnmatchedScreen(true);
      setPayments(
        INITIAL_PAYMENTS.map((p) =>
          p.id === "p1"
            ? { ...p, status: "matched", unit: "B2", tenantName: "Peter Otieno" }
            : p
        )
      );
      setRegister(
        INITIAL_REGISTER.map((r) =>
          r.unit === "B2"
            ? { ...r, paid: 25000, state: "paid", lastPaidNote: "Matched just now via M-Pesa" }
            : r
        )
      );
      showToast("Assigned KES 25,000 to B2");
    } else if (scrollStep === 3) {
      setShowUnmatchedScreen(false);
      setActiveTab("payments");
      setPaymentsFilter("all");
    } else if (scrollStep === 4) {
      setShowUnmatchedScreen(false);
      setActiveTab("tenants");
      setTenantsFilter("all");
    } else if (scrollStep === 5) {
      setShowUnmatchedScreen(false);
      setActiveTab("settings");
    }
  }, [scrollStep, userInteracted]);

  const unmatchedPayments = payments.filter((p) => p.status === "unmatched");
  const unmatchedCount = unmatchedPayments.length;

  const paidRows = register.filter((r) => r.state === "paid");
  const partialRows = register.filter((r) => r.state === "partial");
  const unpaidRows = register.filter((r) => r.state === "unpaid");

  const paidAmount = paidRows.reduce((s, r) => s + r.paid, 0);
  const partialAmount = partialRows.reduce((s, r) => s + r.paid, 0);
  const unpaidAmount = unpaidRows.reduce((s, r) => s + Math.max(0, r.rent - r.paid), 0);
  const totalCollected =
    selectedMonth === "December" ? paidAmount + partialAmount : 128000;
  const totalExpected = register.reduce((s, r) => s + r.rent, 0);

  const paidPct = Math.round((paidAmount / totalExpected) * 100);
  const partialPct = Math.round((partialAmount / totalExpected) * 100);
  const unpaidPct = Math.max(0, 100 - paidPct - partialPct);

  const filteredRegister = register.filter((r) =>
    homeFilter === "all" ? true : r.state === homeFilter
  );

  const overdueRows = register.filter(
    (r) => r.state === "unpaid" || r.state === "partial"
  );

  const assignPayment = (payment: PaymentTx) => {
    setUserInteracted(true);
    const targetUnit = payment.likelyUnit ?? "B2";
    const targetName = payment.likelyName ?? "Peter Otieno";

    setPayments((prev) =>
      prev.map((p) =>
        p.id === payment.id
          ? {
              ...p,
              status: "matched",
              unit: targetUnit,
              tenantName: targetName,
            }
          : p
      )
    );

    setRegister((prev) =>
      prev.map((r) => {
        if (r.unit !== targetUnit) return r;
        const newPaid = Math.min(r.rent, r.paid + payment.amount);
        return {
          ...r,
          paid: newPaid,
          state: newPaid >= r.rent ? "paid" : "partial",
          lastPaidNote: "Matched just now via M-Pesa",
        };
      })
    );

    showToast(`Assigned KES ${payment.amount.toLocaleString()} to ${targetUnit}`);
  };

  const nudgeAll = () => {
    setUserInteracted(true);
    const next: Record<string, boolean> = { ...nudgedIds };
    overdueRows.forEach((r) => {
      next[r.id] = true;
    });
    setNudgedIds(next);
    showToast(`WhatsApp + SMS reminders sent to ${overdueRows.length} tenants`);
  };

  const filteredPayments = payments.filter((p) => {
    if (paymentsFilter !== "all" && p.status !== paymentsFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.code.toLowerCase().includes(q) ||
        p.phone.toLowerCase().includes(q) ||
        (p.tenantName ?? "").toLowerCase().includes(q) ||
        (p.unit ?? "").toLowerCase().includes(q)
      );
    }
    return true;
  });

  const allTenantsList = [
    ...register.map((r) => ({ ...r, active: true })),
    {
      id: "moved-1",
      unit: "D1",
      name: "Samuel Kiprop",
      property: "Kilimani Heights",
      phone: "+254 724 881 012",
      rent: 22000,
      paid: 22000,
      state: "paid" as const,
      active: false,
      lastPaidNote: "Moved out Oct 2026",
    },
  ];

  const filteredTenants = allTenantsList.filter((t) => {
    if (tenantsFilter === "active") return t.active;
    if (tenantsFilter === "moved") return !t.active;
    return true;
  });

  const resetDemo = () => {
    setRegister(INITIAL_REGISTER);
    setPayments(INITIAL_PAYMENTS);
    setNudgedIds({});
    setHomeFilter("all");
    setShowUnmatchedScreen(false);
    setUserInteracted(false);
    prevScrollStepRef.current = undefined;
    showToast("Synced with scroll");
  };

  const currentStepIdx = userInteracted
    ? showUnmatchedScreen
      ? unmatchedCount < 2
        ? 2
        : 1
      : activeTab === "payments"
      ? 3
      : activeTab === "tenants"
      ? 4
      : activeTab === "settings"
      ? 5
      : 0
    : (scrollStep ?? 0);

  const activeCaption = STEP_PILLS[currentStepIdx]?.caption ?? STEP_PILLS[0].caption;

  return (
    <div className="rounded-[2rem] bg-[#163300] p-1.5 ring-1 ring-[#163300] shadow-[0_24px_64px_rgba(22,51,0,0.2)] sm:rounded-[2.25rem] sm:p-2">
      <div className="relative flex h-[min(540px,calc(100dvh-100px))] min-h-[440px] flex-col items-center justify-end overflow-hidden rounded-[calc(2rem-0.375rem)] bg-[radial-gradient(circle_at_50%_18%,#2B5E07_0%,#163300_74%)] px-3 pt-3.5 shadow-[inset_0_1px_0_rgba(159,232,112,0.25)] sm:h-[min(620px,calc(100dvh-112px))] sm:rounded-[calc(2.25rem-0.5rem)] sm:px-5 sm:pt-5">
        {/* Scroll Tour Step Pills + Live Scrubbed Progress Bar */}
        <div className="mb-2.5 w-full max-w-[360px]">
          <div className="flex flex-wrap items-center justify-center gap-1">
            {STEP_PILLS.map(({ step, label }) => {
              const isCurrent = currentStepIdx === step;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setUserInteracted(true);
                    if (step === 0) {
                      setShowUnmatchedScreen(false);
                      setActiveTab("home");
                      setRegister(INITIAL_REGISTER);
                      setPayments(INITIAL_PAYMENTS);
                    } else if (step === 1) {
                      setActiveTab("home");
                      setShowUnmatchedScreen(true);
                      setPayments(INITIAL_PAYMENTS);
                      setRegister(INITIAL_REGISTER);
                    } else if (step === 2) {
                      setActiveTab("home");
                      setShowUnmatchedScreen(true);
                      assignPayment(INITIAL_PAYMENTS[0]);
                    } else if (step === 3) {
                      setShowUnmatchedScreen(false);
                      setActiveTab("payments");
                    } else if (step === 4) {
                      setShowUnmatchedScreen(false);
                      setActiveTab("tenants");
                    } else {
                      setShowUnmatchedScreen(false);
                      setActiveTab("settings");
                    }
                  }}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors sm:text-[10.5px] ${
                    isCurrent
                      ? "bg-[#9FE870] text-[#163300]"
                      : "bg-white/12 text-[#E2F6D5] hover:bg-white/20"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <p className="mt-1.5 truncate text-center text-[11px] font-semibold text-[#E2F6D5]/90">
            {activeCaption}
          </p>

          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/15">
            <div
              data-demo-progress
              className="h-full w-full origin-left scale-x-0 rounded-full bg-[#FFEB69]"
            />
          </div>
        </div>

        <div
          data-phone-shell
          className="relative flex min-h-0 w-full max-w-[344px] flex-1 flex-col rounded-t-[40px] bg-[#0E0F0C] p-2.5 pb-0 shadow-[0_28px_70px_rgba(0,0,0,0.45)] ring-1 ring-white/15"
        >
          <div className="relative flex h-full flex-col overflow-hidden rounded-t-[30px] bg-white">
            <AnimatePresence>
              {toastMsg && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none absolute top-3 right-3 left-3 z-30 flex items-center gap-2 rounded-full bg-[#163300] px-3.5 py-2 text-[11px] font-bold text-[#9FE870] shadow-lg"
                >
                  <CheckCircle size={14} weight="fill" className="shrink-0" aria-hidden="true" />
                  <span className="truncate">{toastMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex-1 overflow-y-auto overscroll-contain px-3.5 pt-3.5 pb-4">
              <AnimatePresence mode="wait" initial={false}>
                {showUnmatchedScreen ? (
                  <motion.div
                    key={`unmatched-${unmatchedCount}`}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setUserInteracted(true);
                            setShowUnmatchedScreen(false);
                          }}
                          aria-label="Back to Home"
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F1F3EE] text-[#0E0F0C] hover:bg-[#E2F6D5]"
                        >
                          <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                        </button>
                        <span className="text-[14px] font-extrabold text-[#0E0F0C]">
                          SortThatRent
                        </span>
                      </div>
                      <span className="rounded-full bg-[#FFEB69] px-2.5 py-1 text-[10.5px] font-extrabold text-[#3A2F00]">
                        {unmatchedCount} Pending
                      </span>
                    </div>

                    <h3 className="mt-4 text-[22px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0E0F0C]">
                      {unmatchedCount === 0
                        ? "All payments matched"
                        : `${unmatchedCount} payment${unmatchedCount === 1 ? "" : "s"} need a unit`}
                    </h3>
                    <p className="mt-1 text-[12px] text-[#454745]">
                      Match each one so your register stays right.
                    </p>

                    {unmatchedCount === 0 ? (
                      <div className="mt-4 rounded-2xl bg-[#E2F6D5] p-4 text-[#163300]">
                        <div className="flex items-center gap-2 text-[14px] font-extrabold">
                          <CheckCircle size={18} weight="fill" aria-hidden="true" />
                          <span>Everything is sorted</span>
                        </div>
                        <p className="mt-1 text-[12px] text-[#163300]/80">
                          All M-Pesa transactions have been assigned to units.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setUserInteracted(true);
                            setShowUnmatchedScreen(false);
                          }}
                          className="mt-3 flex h-9 w-full cursor-pointer items-center justify-center rounded-full bg-[#163300] text-[12px] font-bold text-[#9FE870]"
                        >
                          Back to Register
                        </button>
                      </div>
                    ) : (
                      <div className="mt-4 flex flex-col gap-3">
                        {unmatchedPayments.map((payment) => (
                          <div
                            key={payment.id}
                            className="rounded-[20px] border border-[#0E0F0C]/12 bg-white p-3.5 shadow-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="tabular-nums text-[18px] font-extrabold tracking-tight text-[#0E0F0C]">
                                KES {payment.amount.toLocaleString()}
                              </span>
                              <span className="font-mono text-[10.5px] font-bold text-[#454745]">
                                {payment.code}
                              </span>
                            </div>
                            <div className="mt-0.5 text-[11.5px] text-[#454745]">
                              From {payment.phone} · {payment.group} {payment.when}
                            </div>

                            <div className="mt-2.5 rounded-xl bg-[#E2F6D5] p-2.5 text-[#163300]">
                              <div className="font-display text-[10px] tracking-[0.04em] uppercase">
                                LIKELY MATCH
                              </div>
                              <div className="mt-0.5 text-[13px] font-extrabold">
                                {payment.likelyName} · {payment.likelyUnit}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => assignPayment(payment)}
                              className="mt-2.5 flex h-9 w-full cursor-pointer items-center justify-center rounded-full bg-[#9FE870] text-[12px] font-extrabold text-[#163300] transition-transform active:scale-[0.97]"
                            >
                              Assign to {payment.likelyUnit}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeTab}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <img
                        src="/assets/logo-on-light-h.png"
                        alt="SortThatRent"
                        className="h-5 w-auto object-contain"
                      />
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setUserInteracted(true);
                            if (unmatchedCount > 0) {
                              setShowUnmatchedScreen(true);
                            } else {
                              showToast("All caught up. No unread alerts.");
                            }
                          }}
                          aria-label="Notifications"
                          className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F4F6F1] text-[#163300]"
                        >
                          <Bell size={15} weight="bold" aria-hidden="true" />
                          {unmatchedCount > 0 && (
                            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#D03238]" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setUserInteracted(true);
                            setActiveTab("settings");
                          }}
                          aria-label="Profile and Settings"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F4F6F1] text-[#163300]"
                        >
                          <UserCircle size={17} weight="bold" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          setUserInteracted(true);
                          setSelectedMonth((m) =>
                            m === "December" ? "November" : "December"
                          );
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 py-0.5 font-display text-[17px] tracking-[-0.01em] uppercase text-[#163300]"
                      >
                        <span>{selectedMonth}</span>
                        <CaretDown size={14} weight="bold" aria-hidden="true" />
                      </button>

                      {(unmatchedCount < INITIAL_PAYMENTS.filter((p) => p.status === "unmatched").length ||
                        Object.values(nudgedIds).some(Boolean) ||
                        userInteracted) && (
                        <button
                          type="button"
                          onClick={resetDemo}
                          className="cursor-pointer text-[11px] font-bold text-[#163300] underline underline-offset-2"
                        >
                          Sync with scroll
                        </button>
                      )}
                    </div>

                    <div className="mt-2.5">
                      {activeTab === "home" && (
                        <div className="flex flex-col gap-3">
                          <div className="rounded-[20px] bg-[#142907] p-4 text-white shadow-[0_6px_16px_rgba(20,41,7,0.16)]">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11.5px] font-semibold tracking-[0.02em] text-[#8AEB5A]">
                                {homeFilter === "unpaid"
                                  ? "Overdue outstanding balance"
                                  : "Collected this month"}
                              </span>
                              {homeFilter !== "all" && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setUserInteracted(true);
                                    setHomeFilter("all");
                                  }}
                                  className="cursor-pointer rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white"
                                >
                                  Reset view
                                </button>
                              )}
                            </div>
                            <div className="tabular-nums mt-1.5 text-[26px] font-extrabold leading-none tracking-[-0.03em] text-white">
                              KES{" "}
                              {(homeFilter === "unpaid"
                                ? unpaidAmount
                                : totalCollected
                              ).toLocaleString()}
                            </div>

                            <div className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-white/15">
                              <div style={{ width: `${paidPct}%` }} className="h-full bg-[#9FE870]" />
                              <div style={{ width: `${partialPct}%` }} className="h-full bg-[#FFEB69]" />
                              <div style={{ width: `${unpaidPct}%` }} className="h-full bg-white/25" />
                            </div>

                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setUserInteracted(true);
                                  setHomeFilter((f) => (f === "paid" ? "all" : "paid"));
                                }}
                                className={`cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors ${
                                  homeFilter === "paid"
                                    ? "bg-[#9FE870] text-[#142907]"
                                    : "bg-white/12 text-[#E2F6D5]"
                                }`}
                              >
                                {paidRows.length} Paid
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setUserInteracted(true);
                                  setHomeFilter((f) =>
                                    f === "partial" ? "all" : "partial"
                                  );
                                }}
                                className={`cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors ${
                                  homeFilter === "partial"
                                    ? "bg-[#FFEB69] text-[#3A2F00]"
                                    : "bg-[#FFEB69]/20 text-[#FFEB69]"
                                }`}
                              >
                                {partialRows.length} Partial
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setUserInteracted(true);
                                  setHomeFilter((f) =>
                                    f === "unpaid" ? "all" : "unpaid"
                                  );
                                }}
                                className={`cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors ${
                                  homeFilter === "unpaid"
                                    ? "bg-white text-[#142907]"
                                    : "bg-white/12 text-white"
                                }`}
                              >
                                {unpaidRows.length} Unpaid
                              </button>
                            </div>
                          </div>

                          {unmatchedCount > 0 && (
                            <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#FFEAB0] bg-[#FFF6D4] px-3 py-2.5">
                              <div className="min-w-0">
                                <div className="text-[12.5px] font-extrabold tracking-[-0.02em] text-[#0E0F0C]">
                                  {unmatchedCount} unmatched payment
                                  {unmatchedCount === 1 ? "" : "s"}
                                </div>
                                <div className="text-[11px] text-[#525252]">
                                  Money in, no tenant yet
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setUserInteracted(true);
                                  setShowUnmatchedScreen(true);
                                }}
                                className="shrink-0 cursor-pointer rounded-full bg-[#163300] px-3 py-1.5 text-[11px] font-bold text-[#9FE870] active:scale-[0.97]"
                              >
                                Review
                              </button>
                            </div>
                          )}

                          {overdueRows.length > 0 && (
                            <div className="flex items-center justify-between gap-2.5 rounded-[18px] bg-[#142907] px-3 py-2.5 text-white">
                              <div className="flex min-w-0 items-center gap-2.5">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#9FE870] text-[#142907]">
                                  <Sparkle size={16} weight="bold" aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                  <div className="text-[12px] font-extrabold">
                                    Batch Gentle Nudge
                                  </div>
                                  <div className="truncate text-[10.5px] text-white/80">
                                    SMS + WhatsApp to {overdueRows.length} pending
                                  </div>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={nudgeAll}
                                className="shrink-0 cursor-pointer rounded-full bg-[#9FE870] px-2.5 py-1.5 text-[10.5px] font-extrabold text-[#142907] active:scale-[0.97]"
                              >
                                Nudge All
                              </button>
                            </div>
                          )}

                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-[14px] font-extrabold tracking-[-0.02em] text-[#0E0F0C]">
                                Tenants Register
                              </span>
                              <span className="text-[11px] font-semibold text-[#454745]">
                                {filteredRegister.length} units
                              </span>
                            </div>

                            <div className="mt-2 flex flex-col gap-2">
                              {filteredRegister.map((row) => {
                                const isNudged = Boolean(nudgedIds[row.id]);
                                return (
                                  <div
                                    key={row.id}
                                    className="flex items-center justify-between gap-2 rounded-2xl border border-[#E5EBE1] bg-white px-3 py-2.5"
                                  >
                                    <div className="flex min-w-0 items-center gap-2.5">
                                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E5F7D9] text-[11px] font-extrabold text-[#163300]">
                                        {row.unit}
                                      </span>
                                      <div className="min-w-0">
                                        <div className="truncate text-[12.5px] font-extrabold text-[#0E0F0C]">
                                          {row.name}
                                        </div>
                                        <div className="truncate text-[10.5px] text-[#454745]">
                                          {row.state === "paid"
                                            ? `KES ${row.paid.toLocaleString()} · Paid`
                                            : row.state === "partial"
                                            ? `KES ${row.paid.toLocaleString()} of ${row.rent.toLocaleString()}`
                                            : `KES ${row.rent.toLocaleString()} due`}
                                        </div>
                                      </div>
                                    </div>

                                    {row.state === "paid" ? (
                                      <span className="shrink-0 rounded-full bg-[#9FE870] px-2.5 py-1 text-[10px] font-extrabold text-[#163300]">
                                        Paid
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setUserInteracted(true);
                                          setNudgedIds((prev) => ({
                                            ...prev,
                                            [row.id]: true,
                                          }));
                                          showToast(`Reminder sent to ${row.name}`);
                                        }}
                                        className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold transition-colors active:scale-[0.97] ${
                                          isNudged
                                            ? "bg-[#163300] text-[#9FE870]"
                                            : "bg-[#FFEB69] text-[#3A2F00]"
                                        }`}
                                      >
                                        {isNudged ? (
                                          <>
                                            <CheckCircle size={11} weight="fill" aria-hidden="true" />
                                            <span>Sent</span>
                                          </>
                                        ) : (
                                          <>
                                            <ChatCircleText size={11} weight="bold" aria-hidden="true" />
                                            <span>
                                              {row.state === "partial"
                                                ? "Part"
                                                : `${row.daysLate ?? 3}d late`}
                                            </span>
                                          </>
                                        )}
                                      </button>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}

                      {activeTab === "payments" && (
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center gap-2 rounded-full border border-[#0E0F0C]/14 bg-[#F4F6F1] px-3 py-1.5">
                            <MagnifyingGlass size={14} className="text-[#454745]" aria-hidden="true" />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => {
                                setUserInteracted(true);
                                setSearchQuery(e.target.value);
                              }}
                              placeholder="Search unit, phone, or M-Pesa code"
                              aria-label="Search payments"
                              className="w-full bg-transparent text-[12px] text-[#0E0F0C] placeholder:text-[#6B6E6B] focus:outline-none"
                            />
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {(
                              [
                                { id: "all", label: `All (${payments.length})` },
                                {
                                  id: "matched",
                                  label: `Matched (${
                                    payments.filter((p) => p.status === "matched").length
                                  })`,
                                },
                                { id: "unmatched", label: `Unmatched (${unmatchedCount})` },
                              ] as const
                            ).map((tab) => (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => {
                                  setUserInteracted(true);
                                  setPaymentsFilter(tab.id);
                                }}
                                className={`cursor-pointer rounded-full px-2.5 py-1 text-[10.5px] font-bold ${
                                  paymentsFilter === tab.id
                                    ? "bg-[#163300] text-[#9FE870]"
                                    : "bg-[#F4F6F1] text-[#454745]"
                                }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>

                          <div className="flex flex-col gap-2">
                            {filteredPayments.map((tx) => (
                              <div
                                key={tx.id}
                                className="rounded-2xl border border-[#E5EBE1] bg-white p-3"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="tabular-nums text-[14px] font-extrabold text-[#0E0F0C]">
                                    KES {tx.amount.toLocaleString()}
                                  </span>
                                  {tx.status === "matched" ? (
                                    <span className="rounded-full bg-[#E2F6D5] px-2 py-0.5 text-[10px] font-bold text-[#163300]">
                                      {tx.unit} · Matched
                                    </span>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => assignPayment(tx)}
                                      className="cursor-pointer rounded-full bg-[#FFEB69] px-2.5 py-0.5 text-[10px] font-extrabold text-[#3A2F00] hover:brightness-95"
                                    >
                                      Assign to {tx.likelyUnit}
                                    </button>
                                  )}
                                </div>
                                <div className="mt-1 flex items-center justify-between text-[11px] text-[#454745]">
                                  <span>
                                    {tx.status === "matched"
                                      ? tx.tenantName
                                      : tx.phone}
                                  </span>
                                  <span className="font-mono text-[10px]">
                                    {tx.group} · {tx.code}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeTab === "tenants" && (
                        <div className="flex flex-col gap-3">
                          <div className="rounded-[20px] bg-[#142907] p-4 text-white">
                            <div className="flex items-center justify-between">
                              <span className="text-[11.5px] font-bold text-[#8AEB5A]">
                                Portfolio Summary
                              </span>
                              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-white">
                                {register.length} Active
                              </span>
                            </div>
                            <div className="tabular-nums mt-1.5 text-[24px] font-extrabold leading-none text-white">
                              KES {totalExpected.toLocaleString()}
                            </div>
                            <div className="mt-1 text-[11px] text-[#E2F6D5]/80">
                              Expected monthly rent across 5 units
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {(
                              [
                                { id: "all", label: "All (6)" },
                                { id: "active", label: "Active (5)" },
                                { id: "moved", label: "Moved out (1)" },
                              ] as const
                            ).map((pill) => (
                              <button
                                key={pill.id}
                                type="button"
                                onClick={() => {
                                  setUserInteracted(true);
                                  setTenantsFilter(pill.id);
                                }}
                                className={`cursor-pointer rounded-full px-2.5 py-1 text-[10.5px] font-bold ${
                                  tenantsFilter === pill.id
                                    ? "bg-[#163300] text-[#9FE870]"
                                    : "bg-[#F4F6F1] text-[#454745]"
                                }`}
                              >
                                {pill.label}
                              </button>
                            ))}
                          </div>

                          <div className="flex flex-col gap-2">
                            {filteredTenants.map((tenant) => (
                              <div
                                key={tenant.id}
                                className="flex items-center justify-between gap-2 rounded-2xl border border-[#E5EBE1] bg-white px-3 py-2.5"
                              >
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                                      tenant.active
                                        ? "bg-[#E5F7D9] text-[#163300]"
                                        : "bg-[#E8EBE6] text-[#454745]"
                                    }`}
                                  >
                                    {tenant.unit}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="truncate text-[12.5px] font-extrabold text-[#0E0F0C]">
                                      {tenant.name}
                                    </div>
                                    <div className="truncate text-[10.5px] text-[#454745]">
                                      {tenant.lastPaidNote}
                                    </div>
                                  </div>
                                </div>
                                {tenant.active ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setUserInteracted(true);
                                      showToast(`Pay link texted to ${tenant.name}`);
                                    }}
                                    className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#9FE870] text-[#163300]"
                                    aria-label={`Send pay link to ${tenant.name}`}
                                  >
                                    <PaperPlaneTilt size={13} weight="bold" aria-hidden="true" />
                                  </button>
                                ) : (
                                  <span className="shrink-0 rounded-full bg-[#E8EBE6] px-2 py-0.5 text-[10px] font-bold text-[#454745]">
                                    Moved
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeTab === "settings" && (
                        <div className="flex flex-col gap-3">
                          <div className="rounded-2xl bg-[#F4F6F1] p-3.5">
                            <div className="flex items-center gap-3">
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#163300] text-[13px] font-extrabold text-[#9FE870]">
                                AV
                              </span>
                              <div>
                                <div className="text-[13.5px] font-extrabold text-[#0E0F0C]">
                                  Arthur Vance
                                </div>
                                <div className="text-[11px] text-[#454745]">
                                  Kilimani Heights · 5 units
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="rounded-2xl border border-[#E5EBE1] bg-white p-3">
                            <div className="text-[11px] font-bold text-[#454745]">
                              Collection channel
                            </div>
                            <div className="mt-1 flex items-center justify-between">
                              <span className="text-[13px] font-extrabold text-[#163300]">
                                M-Pesa Paybill · 522522
                              </span>
                              <span className="rounded-full bg-[#E2F6D5] px-2 py-0.5 text-[10px] font-bold text-[#163300]">
                                Active
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-col gap-2 rounded-2xl border border-[#E5EBE1] bg-white p-3">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-[12.5px] font-bold text-[#0E0F0C]">
                                  Automatic rent reminders
                                </div>
                                <div className="text-[10.5px] text-[#454745]">
                                  3 days before and on due date
                                </div>
                              </div>
                              <button
                                type="button"
                                role="switch"
                                aria-checked={rentReminders}
                                aria-label="Toggle automatic rent reminders"
                                onClick={() => {
                                  setUserInteracted(true);
                                  setRentReminders((v) => !v);
                                }}
                                className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors ${
                                  rentReminders ? "bg-[#9FE870]" : "bg-[#D1D5DB]"
                                }`}
                              >
                                <span
                                  className={`block h-5 w-5 rounded-full bg-[#163300] transition-transform ${
                                    rentReminders ? "translate-x-5.5" : "translate-x-0.5"
                                  }`}
                                />
                              </button>
                            </div>

                            <div className="flex items-center justify-between border-t border-[#E5EBE1] pt-2">
                              <div>
                                <div className="text-[12.5px] font-bold text-[#0E0F0C]">
                                  Instant SMS receipts
                                </div>
                                <div className="text-[10.5px] text-[#454745]">
                                  Sent as soon as M-Pesa confirms
                                </div>
                              </div>
                              <button
                                type="button"
                                role="switch"
                                aria-checked={paymentAlerts}
                                aria-label="Toggle instant SMS receipts"
                                onClick={() => {
                                  setUserInteracted(true);
                                  setPaymentAlerts((v) => !v);
                                }}
                                className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors ${
                                  paymentAlerts ? "bg-[#9FE870]" : "bg-[#D1D5DB]"
                                }`}
                              >
                                <span
                                  className={`block h-5 w-5 rounded-full bg-[#163300] transition-transform ${
                                    paymentAlerts ? "translate-x-5.5" : "translate-x-0.5"
                                  }`}
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <nav
              aria-label="Landlord app navigation"
              className="grid grid-cols-4 border-t border-[#E5EBE1] bg-white px-2 py-2"
            >
              {(
                [
                  { id: "home", label: "Home", badge: 0 },
                  { id: "payments", label: "Payments", badge: unmatchedCount },
                  { id: "tenants", label: "Tenants", badge: 0 },
                  { id: "settings", label: "Settings", badge: 0 },
                ] as { id: ProdTab; label: string; badge: number }[]
              ).map((tab) => {
                const selected = !showUnmatchedScreen && activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setUserInteracted(true);
                      setShowUnmatchedScreen(false);
                      setActiveTab(tab.id);
                    }}
                    className="flex cursor-pointer items-center justify-center"
                  >
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] transition-colors ${
                        selected
                          ? "bg-[#E5F7D9] font-extrabold text-[#163300]"
                          : "font-bold text-[#1F2937] hover:text-[#163300]"
                      }`}
                    >
                      <span>{tab.label}</span>
                      {tab.badge > 0 && (
                        <span className="rounded-full bg-[#D9381E] px-1.5 py-0.5 text-[9px] font-extrabold leading-none text-white">
                          {tab.badge}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
