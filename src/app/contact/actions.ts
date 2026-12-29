"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { budgetCurrencySymbols, contactSchema, type ContactInput } from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";

export type ContactResult = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
};

const FRIENDLY_FAILURE =
  "We could not send your message right now. Please try again or reach us on WhatsApp.";

export async function submitContactAction(input: ContactInput): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Check the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const data = parsed.data;

  if (data.website.trim().length > 0) {
    return { ok: true, message: "Message sent. We will reply within one business day." };
  }

  const headerList = await headers();
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "unknown";
  const limit = checkRateLimit(`${ip}:contact`);
  if (!limit.allowed) {
    return {
      ok: false,
      message: `Too many requests. Please try again in ${Math.ceil(limit.retryAfterSeconds / 60)} minutes.`,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error("[contact] Email delivery is not configured: missing required server environment variables.");
    return { ok: false, message: FRIENDLY_FAILURE };
  }

  const text = [
    "New project enquiry from TechVenura",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "Not provided"}`,
    `Project type: ${data.projectType}`,
    `Budget currency: ${data.currency} (${budgetCurrencySymbols[data.currency]})`,
    `Budget range: ${data.budgetRange}`,
    `Timeline: ${data.timeline}`,
    `Subject: ${data.subject}`,
    "",
    data.message,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `[TechVenura] ${data.subject}`,
      text,
    });

    if (error) {
      console.error("[contact] Resend rejected the enquiry:", error);
      return { ok: false, message: FRIENDLY_FAILURE };
    }

    return { ok: true, message: "Message sent. We will reply within one business day." };
  } catch (error) {
    console.error("[contact] Failed to send enquiry:", error);
    return { ok: false, message: FRIENDLY_FAILURE };
  }
}
