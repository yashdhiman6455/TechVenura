import { describe, expect, it } from "vitest";
import {
  budgetRangesByCurrency,
  contactSchema,
} from "@/lib/contact-schema";
import { siteConfig } from "@/data/site";
import { footerData } from "@/data/footer";

const validInput = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "Analytical Engines",
  projectType: "Web Development",
  currency: "INR",
  budgetRange: "₹50,000 – ₹1,00,000",
  timeline: "1 – 3 months",
  subject: "New platform",
  message: "We would like to build a modern web platform for our team.",
  website: "",
};

describe("contactSchema", () => {
  it("accepts a valid INR enquiry", () => {
    expect(contactSchema.safeParse(validInput).success).toBe(true);
  });

  it("accepts a valid USD enquiry", () => {
    const result = contactSchema.safeParse({
      ...validInput,
      currency: "USD",
      budgetRange: "$5,000 – $15,000",
    });
    expect(result.success).toBe(true);
  });

  it("defaults currency to INR", () => {
    const result = contactSchema.safeParse({ ...validInput, currency: undefined });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.currency).toBe("INR");
  });

  it("rejects a budget range from the other currency", () => {
    const result = contactSchema.safeParse({
      ...validInput,
      currency: "INR",
      budgetRange: "$5,000 – $15,000",
    });
    expect(result.success).toBe(false);
  });

  it("accepts every configured currency range", () => {
    for (const currency of ["INR", "USD"] as const) {
      for (const budgetRange of budgetRangesByCurrency[currency]) {
        expect(
          contactSchema.safeParse({ ...validInput, currency, budgetRange }).success,
        ).toBe(true);
      }
    }
  });

  it("rejects an invalid email", () => {
    const result = contactSchema.safeParse({ ...validInput, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("requires a meaningful message", () => {
    const result = contactSchema.safeParse({ ...validInput, message: "Hi" });
    expect(result.success).toBe(false);
  });

  it("requires known enum values", () => {
    const result = contactSchema.safeParse({ ...validInput, projectType: "Unknown" });
    expect(result.success).toBe(false);
  });
});

describe("contact details", () => {
  it("uses the current phone, WhatsApp number and link everywhere", () => {
    const whatsappUrl = new URL(siteConfig.whatsappHref);

    expect(siteConfig.phone).toBe("+91 8569885563");
    expect(siteConfig.whatsapp).toBe("+91 8569885563");
    expect(whatsappUrl.origin).toBe("https://wa.me");
    expect(whatsappUrl.pathname).toBe("/918569885563");
    expect(whatsappUrl.searchParams.get("text")).toBe(siteConfig.whatsappMessage);
    expect(siteConfig.whatsappMessage.length).toBeGreaterThan(0);
    expect(footerData.whatsapp).toBe(siteConfig.whatsapp);
    expect(footerData.whatsappHref).toBe(siteConfig.whatsappHref);
    expect(footerData.socials.find((item) => item.label === "WhatsApp")?.href).toBe(
      siteConfig.whatsappHref,
    );
  });

  it("keeps the address hidden until provided", () => {
    expect(siteConfig.address.trim()).toBe("");
  });
});
