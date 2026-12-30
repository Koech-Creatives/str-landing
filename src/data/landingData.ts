export interface SetupStep {
  number: string;
  title: string;
  body: string;
  variant: "tint" | "subtle" | "forest";
}

export interface FeatureItem {
  id: string;
  title: string;
  body: string;
  tone: "subtle" | "tint";
  iconName: "receipt" | "cash" | "part" | "history";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReminderStage {
  id: string;
  label: string;
  timing: string;
  channel: string;
  summary: string;
}

export const NAV_LINKS = [
  { label: "How it works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "For tenants", href: "#tenants" },
  { label: "FAQ", href: "#faq" },
] as const;

export const PAYMENT_METHODS = [
  "M-Pesa Paybill",
  "M-Pesa Till",
  "Send money",
  "Bank transfer",
  "Cash",
] as const;

export const SETUP_STEPS: SetupStep[] = [
  {
    number: "01",
    title: "Add your units",
    body: "Pick a unit type, set the rent and due day, and we create every unit. Or import a spreadsheet you already have.",
    variant: "tint",
  },
  {
    number: "02",
    title: "Add your tenants",
    body: "A name and a phone number is all it takes. Each tenant gets a welcome text with their pay link.",
    variant: "subtle",
  },
  {
    number: "03",
    title: "Get paid, see it",
    body: "Prompts go out on the due date. Payments are matched to tenants and receipts are sent for you.",
    variant: "forest",
  },
];

export const REMINDER_STAGES: ReminderStage[] = [
  {
    id: "before",
    label: "-3 days",
    timing: "3 days before due date",
    channel: "SMS & WhatsApp",
    summary: "A calm reminder goes out with their unit balance and a one-tap pay link.",
  },
  {
    id: "due",
    label: "Due date",
    timing: "On the due date",
    channel: "M-Pesa STK prompt",
    summary: "An M-Pesa prompt pops up directly on the tenant's phone. No Paybill typing needed.",
  },
  {
    id: "after",
    label: "+3 days",
    timing: "If prompt didn't reach",
    channel: "Pay link fallback",
    summary: "If the prompt expired or went unanswered, a fresh browser pay link goes out by SMS.",
  },
];

export const FEATURE_TILES: FeatureItem[] = [
  {
    id: "receipts",
    title: "Receipts without asking",
    body: "Every payment gets a receipt by SMS, and a PDF tenants can download or share.",
    tone: "subtle",
    iconName: "receipt",
  },
  {
    id: "cash",
    title: "Cash, handled",
    body: "Tenants tell you when they paid cash. You confirm or decline, and the record stays clean.",
    tone: "tint",
    iconName: "cash",
  },
  {
    id: "part",
    title: "Part payments",
    body: "Tenants can pay some now. The balance is tracked and shown to both of you.",
    tone: "subtle",
    iconName: "part",
  },
  {
    id: "history",
    title: "Clear tenant history",
    body: "See every payment, how often they pay on time, and move-outs kept on file. Reactivate any time.",
    tone: "tint",
    iconName: "history",
  },
];

export const TENANT_POINTS = [
  "A pay link that opens in the browser",
  "Their M-Pesa number is already filled in",
  "Pay in full, pay part, or pay another amount",
  "An instant receipt, and a record of every payment",
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do my tenants need to download an app?",
    answer:
      "No. Tenants get a pay link by text. It opens in their browser, shows what they owe and sends an M-Pesa prompt to their phone.",
  },
  {
    question: "How do payments get matched to tenants?",
    answer:
      "Each tenant pays with their unit code. When a payment arrives without one, we group it by phone number and suggest the likely tenant. Assign it once and we remember the number. You can undo an assignment for 24 hours.",
  },
  {
    question: "What if the M-Pesa prompt doesn't go through?",
    answer:
      "The tenant can send the prompt again, or pay from their M-Pesa menu using the Paybill and account number, which they can copy in one tap. You can also send a pay link by SMS.",
  },
  {
    question: "Can tenants pay cash or part of the rent?",
    answer:
      "Yes. A tenant can tell you they paid cash, with a photo of the receipt, and you confirm or decline it. Part payments are recorded and the balance stays visible to both of you.",
  },
];

export const APP_LOGIN_URL = "https://sort-that-rent.web.app";
