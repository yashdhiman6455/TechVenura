"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
<<<<<<< Updated upstream
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
=======
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Loader2, Send } from "lucide-react";
>>>>>>> Stashed changes
import {
  contactSchema,
  budgetCurrencies,
  budgetCurrencyLabels,
  budgetRangesByCurrency,
  projectTypes,
  timelines,
  type BudgetCurrency,
  type ContactInput,
} from "@/lib/contact-schema";
import { cn } from "@/lib/utils";
import { serviceDropTypes } from "@/data/service-drop";
import { submitContactAction, type ContactResult } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SentDroplet } from "@/components/scenes/sent-droplet";
import { Magnetic } from "@/components/shared/magnetic";
import { EASE_FLUID, SPRING_SNAPPY } from "@/components/shared/motion-primitives";

function FieldError({ message }: { message?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="text-xs font-medium text-red-600 dark:text-red-400"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function ContactForm() {
  const [result, setResult] = React.useState<ContactResult | null>(null);
  const [pending, setPending] = React.useState(false);
  const [currency, setCurrency] = React.useState<BudgetCurrency>("INR");
  const reduceMotion = useReducedMotion();

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      projectType: undefined,
      currency: "INR",
      budgetRange: "",
      timeline: undefined,
      subject: "",
      message: "",
      website: "",
    },
  });

  const onCurrencyChange = (next: BudgetCurrency) => {
    if (next === currency) return;
    setCurrency(next);
    setValue("currency", next, { shouldDirty: true });
    setValue("budgetRange", "", { shouldDirty: true, shouldValidate: false });
    clearErrors("budgetRange");
  };

  React.useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    if (!type) return;
    const projectType = serviceDropTypes[type];
    if (projectType) setValue("projectType", projectType);
  }, [setValue]);

  const onSubmit = async (values: ContactInput) => {
    setPending(true);
    setResult(null);
    try {
      const response = await submitContactAction(values);
      setResult(response);
      if (response.ok) {
        reset();
        setCurrency("INR");
      }
    } catch {
      setResult({ ok: false, message: "We could not send your message. Please try again." });
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Name *</Label>
          <Input id="contact-name" autoComplete="name" placeholder="Your full name" {...register("name")} />
          <FieldError message={errors.name?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email">Email *</Label>
          <Input id="contact-email" type="email" autoComplete="email" placeholder="name@company.com" {...register("email")} />
          <FieldError message={errors.email?.message} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-company">Company</Label>
        <Input id="contact-company" autoComplete="organization" placeholder="Your company name (optional)" {...register("company")} />
        <FieldError message={errors.company?.message} />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="contact-project-type">Project type *</Label>
          <Controller
            control={control}
            name="projectType"
            render={({ field }) => (
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger id="contact-project-type" aria-label="Project type">
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  {projectTypes.map((item) => (
                    <SelectItem key={item} value={item}>{item}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError message={errors.projectType?.message} />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor="contact-budget">Budget range *</Label>
            <LayoutGroup id="currency-switch">
              <div
                role="group"
                aria-label="Budget currency"
                className="relative inline-flex rounded-full border border-border/80 bg-background/50 p-0.5"
              >
                {budgetCurrencies.map((item) => {
                  const active = currency === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onCurrencyChange(item)}
                      className={cn(
                        "relative z-10 rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors focus-visible:outline-none",
                        active
                          ? "text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="currency-pill"
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 rounded-full bg-primary"
                        />
                      )}
                      {budgetCurrencyLabels[item]}
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>
          <Controller
            control={control}
            name="budgetRange"
            render={({ field }) => (
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger id="contact-budget" aria-label="Budget range">
                  <SelectValue placeholder="Choose a budget" />
                </SelectTrigger>
                <SelectContent>
                  {budgetRangesByCurrency[currency].map((item) => (
                    <SelectItem key={item} value={item}>{item}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError message={errors.budgetRange?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-timeline">Timeline *</Label>
          <Controller
            control={control}
            name="timeline"
            render={({ field }) => (
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger id="contact-timeline" aria-label="Timeline">
                  <SelectValue placeholder="Choose a timeline" />
                </SelectTrigger>
                <SelectContent>
                  {timelines.map((item) => (
                    <SelectItem key={item} value={item}>{item}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError message={errors.timeline?.message} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-subject">Subject *</Label>
        <Input id="contact-subject" placeholder="Short summary of your project" {...register("subject")} />
        <FieldError message={errors.subject?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">Message *</Label>
        <Textarea
          id="contact-message"
          rows={6}
          placeholder="Share your goals, key users and ideal launch window."
          {...register("message")}
        />
        <FieldError message={errors.message?.message} />
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <AnimatePresence mode="wait">
        {result && (
          <motion.p
            key={result.message}
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_FLUID }}
            role={result.ok ? "status" : "alert"}
<<<<<<< Updated upstream
            className={`flex items-start gap-2 rounded-2xl border p-4 text-sm ${
              result.ok
                ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-700 dark:text-emerald-300"
                : "border-red-400/40 bg-red-400/10 text-red-700 dark:text-red-300"
            }`}
          >
            {result.ok && <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />}
            {result.message}
=======
            className={`flex rounded-2xl border ${
              result.ok
                ? "items-center gap-6 border-border bg-muted p-6 text-lg font-semibold text-foreground"
                : "items-start gap-2 p-4 text-sm border-red-400/40 bg-red-400/10 text-red-700 dark:text-red-300"
            }`}
          >
            {result.ok && <SentDroplet still={reduceMotion} />}
            <span>{result.message}</span>
>>>>>>> Stashed changes
          </motion.p>
        )}
      </AnimatePresence>

      <Magnetic>
        <Button
          type="submit"
          size="lg"
          disabled={pending}
          className="w-full sm:w-auto"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          <span>{pending ? "Sending..." : "Send Message"}</span>
        </Button>
      </Magnetic>
    </form>
  );
}
