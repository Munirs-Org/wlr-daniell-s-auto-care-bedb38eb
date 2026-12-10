"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const steps = [
  {
    title: "Share your vehicle and service details",
    body: "Tell us the year, make, and model, plus the detailing or protection work you have in mind.",
  },
  {
    title: "Confirm the service and on-site availability",
    body: "We review your ZIP code against our Northern NJ mobile routes and confirm what fits your vehicle.",
  },
  {
    title: "Arrange a time for the work",
    body: "Once the scope is agreed, we lock in a day and arrive fully equipped at your location.",
  },
];

const services = [
  "Car Detailing",
  "Interior Detailing",
  "Exterior Detailing",
  "Ceramic Coating",
  "Paint Correction",
  "Paint Protection Film",
  "Window Tinting",
  "Fleet Detailing",
];

export default function ServicesServiceQuoteForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [zip, setZip] = useState("");
  const [service, setService] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [prefilled, setPrefilled] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("service") || params.get("model") || params.get("order");
    const subject = params.get("subject");
    if (item && services.includes(item)) setService(item);
    if (subject) setNotes(subject);
    setPrefilled(true);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, zip, service, vehicle, notes }),
      });
      if (!res.ok) throw new Error("Submission failed");
      window.location.href = "/contact?submitted=1";
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <div>
            <h2 id="quote-heading" className="text-3xl font-bold text-white md:text-4xl">
              Request a Detailing Quote
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-border)]">
              Share your vehicle, ZIP code, and requested service so we can confirm options and availability.
            </p>
            <ol className="mt-8 space-y-6">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary)] text-sm font-bold tabular-nums text-[var(--color-primary-foreground)]"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-white">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-border)]">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" aria-busy={status === "submitting"}>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="sqf-name" className="text-xs font-medium text-white">
                  Name
                </Label>
                <Input
                  id="sqf-name"
                  name="name"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-10 rounded-[var(--radius-md)] border-white/10 bg-[var(--color-surface)] text-white"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sqf-phone" className="text-xs font-medium text-white">
                  Phone
                </Label>
                <Input
                  id="sqf-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-10 rounded-[var(--radius-md)] border-white/10 bg-[var(--color-surface)] text-white"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sqf-email" className="text-xs font-medium text-white">
                  Email
                </Label>
                <Input
                  id="sqf-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 rounded-[var(--radius-md)] border-white/10 bg-[var(--color-surface)] text-white"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sqf-zip" className="text-xs font-medium text-white">
                  ZIP Code
                </Label>
                <Input
                  id="sqf-zip"
                  name="zip"
                  required
                  inputMode="numeric"
                  autoComplete="postal-code"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="h-10 rounded-[var(--radius-md)] border-white/10 bg-[var(--color-surface)] text-white"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sqf-service" className="text-xs font-medium text-white">
                  Requested Service
                </Label>
                <Select value={service} onValueChange={setService}>
                  <SelectTrigger
                    id="sqf-service"
                    className="h-10 rounded-[var(--radius-md)] border-white/10 bg-[var(--color-surface)] text-white"
                  >
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent className="border-white/10 bg-[var(--color-surface)] text-white">
                    {services.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sqf-vehicle" className="text-xs font-medium text-white">
                  Vehicle (Year, Make, Model)
                </Label>
                <Input
                  id="sqf-vehicle"
                  name="vehicle"
                  required
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="h-10 rounded-[var(--radius-md)] border-white/10 bg-[var(--color-surface)] text-white"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sqf-notes" className="text-xs font-medium text-white">
                Notes
              </Label>
              <Textarea
                id="sqf-notes"
                name="notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Condition, concerns, preferred timing, or anything else we should know."
                className="rounded-[var(--radius-md)] border-white/10 bg-[var(--color-surface)] text-white"
              />
            </div>
            {status === "error" && (
              <p id="sqf-error" role="alert" className="text-sm text-[var(--color-primary)]">
                We could not submit your request. Please try again or reach us through the contact page.
              </p>
            )}
            <div className="flex flex-wrap items-center gap-4">
              <Button
                type="submit"
                disabled={status === "submitting"}
                className="h-10 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 font-medium whitespace-nowrap text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90"
              >
                {status === "submitting" ? "Sending..." : "Request a Quote"}
              </Button>
              <Link
                href="/contact"
                className="text-sm font-medium text-white underline-offset-4 hover:underline"
              >
                Prefer the contact page? Reach us there.
              </Link>
            </div>
            <p aria-live="polite" className="sr-only">
              {status === "submitting" ? "Submitting your quote request." : ""}
            </p>
            {prefilled ? null : null}
          </form>
        </div>
      </div>
    </section>
  );
}
