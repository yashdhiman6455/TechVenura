import { z } from "zod";

export const projectTypes = [
  "Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "AI & Automation",
  "Cloud & DevOps",
  "Something Else",
] as const;

export const budgetCurrencies = ["INR", "USD"] as const;
export type BudgetCurrency = (typeof budgetCurrencies)[number];

export const budgetCurrencyLabels: Record<BudgetCurrency, string> = {
  INR: "₹ INR",
  USD: "$ USD",
};

export const budgetCurrencySymbols: Record<BudgetCurrency, string> = {
  INR: "₹",
  USD: "$",
};

export const budgetRangesByCurrency = {
  INR: [
    "₹10,000 – ₹25,000",
    "₹25,000 – ₹50,000",
    "₹50,000 – ₹1,00,000",
    "₹1,00,000 – ₹3,00,000",
    "₹3,00,000+",
    "Not sure yet",
  ],
  USD: [
    "$500 – $1,000",
    "$1,000 – $2,500",
    "$2,500 – $5,000",
    "$5,000 – $15,000",
    "$15,000+",
    "Not sure yet",
  ],
} as const satisfies Record<BudgetCurrency, readonly string[]>;

export const budgetRanges = [
  ...budgetRangesByCurrency.INR,
  ...budgetRangesByCurrency.USD,
] as const;

export const timelines = [
  "As soon as possible",
  "1 – 3 months",
  "3 – 6 months",
  "Flexible",
] as const;

export const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name.").max(100),
    email: z.string().trim().email("Enter a valid email address.").max(160),
    company: z.string().trim().max(120).optional().default(""),
    projectType: z.enum(projectTypes, { error: "Select a service type." }),
    currency: z.enum(budgetCurrencies).default("INR"),
    budgetRange: z.string().trim().min(1, "Select a budget range.").max(60),
    timeline: z.enum(timelines, { error: "Select a timeline." }),
    subject: z.string().trim().min(3, "Add a short project subject.").max(160),
    message: z.string().trim().min(10, "Tell us a bit more about your project (at least 10 characters).").max(4000),
    website: z.string().max(200).optional().default(""),
  })
  .superRefine((data, ctx) => {
    const ranges: readonly string[] = budgetRangesByCurrency[data.currency];
    if (!ranges.includes(data.budgetRange)) {
      ctx.addIssue({
        code: "custom",
        path: ["budgetRange"],
        message: "Choose a budget range for the selected currency.",
      });
    }
  });

export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;
