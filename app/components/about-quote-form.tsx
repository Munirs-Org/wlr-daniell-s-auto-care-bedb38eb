"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const inputClasses =
  "h-10 w-full min-w-0 rounded-[var(--radius-md)] border border-white/10 bg-[var(--color-surface)] px-3 text-sm text-[var(--color-foreground)] placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]";
const labelClasses = "text-xs font-medium text-[var(--color-foreground)]";

export default function AboutQuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [prefill, setPrefill] = useState({ service: "", message: "" });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service") || params.get("item") || "";
    const message = params.get("message") || params.get("subject") || "";
    setPrefill({ service, message });
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (status === "sending") return;
    setStatus("sending");
    try {
      const data = new FormData(form);
      const res = await fetch("/api/quote", { method: "POST", body: data });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="quote"
      aria-labelledby="about-quote-heading"
      className="w-full bg-[var(--color-background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-[var(--section-gap,64px)] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <p className="text-sm font-medium text-[var(--color-primary)]">Free Quote</p>
            <h2 id="about-quote-heading" className="mt-2 text-3xl font-bold text-white md:text-4xl">
              Request a Detailing Quote
            </h2>
            <p className="mt-4 max-w-[65ch] text-base text-white/70">
              Share your vehicle, service, and location so we can review your request.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex h-10 items-center rounded-[var(--radius-md)] border border-white/10 px-5 text-sm font-medium text-[var(--color-foreground)] transition-colors hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="aq-name" className={labelClasses}>
                  Name
                </label>
                <input id="aq-name" name="name" type="text" required autoComplete="name" className={`mt-1.5 ${inputClasses}`} />
              </div>
              <div>
                <label htmlFor="aq-phone" className={labelClasses}>
                  Phone
                </label>
                <input id="aq-phone" name="phone" type="tel" autoComplete="tel" className={`mt-1.5 ${inputClasses}`} />
              </div>
            </div>
            <div>
              <label htmlFor="aq-email" className={labelClasses}>
                Email
              </label>
              <input id="aq-email" name="email" type="email" required autoComplete="email" className={`mt-1.5 ${inputClasses}`} />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="aq-service" className={labelClasses}>
                  Service
                </label>
                <select
                  id="aq-service"
                  name="service"
                  defaultValue={prefill.service}
                  key={prefill.service}
                  className={`mt-1.5 ${inputClasses}`}
                >
                  <option value="">Select a service</option>
                  <option value="Car Detailing">Car Detailing</option>
                  <option value="Interior Detailing">Interior Detailing</option>
                  <option value="Exterior Detailing">Exterior Detailing</option>
                  <option value="Ceramic Coating">Ceramic Coating</option>
                  <option value="Paint Correction">Paint Correction</option>
                  <option value="Paint Protection Film">Paint Protection Film</option>
                  <option value="Window Tinting">Window Tinting</option>
                  <option value="Fleet Detailing">Fleet Detailing</option>
                </select>
              </div>
              <div>
                <label htmlFor="aq-zip" className={labelClasses}>
                  ZIP Code
                </label>
                <input
                  id="aq-zip"
                  name="zip"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{5}"
                  className={`mt-1.5 tabular-nums ${inputClasses}`}
                />
              </div>
            </div>
            <div>
              <label htmlFor="aq-message" className={labelClasses}>
                Vehicle and Details
              </label>
              <textarea
                id="aq-message"
                name="message"
                rows={4}
                defaultValue={prefill.message}
                key={prefill.message}
                className={`mt-1.5 min-h-[120px] w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-foreground)] placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]`}
              />
            </div>
            <Button
              type="submit"
              variant="default"
              disabled={status === "sending"}
              aria-busy={status === "sending"}
              className="h-10 w-full rounded-[var(--radius-md)] px-5 font-medium whitespace-nowrap sm:w-auto"
            >
              {status === "sending" ? "Sending…" : "Request a Detailing Quote"}
            </Button>
            <p aria-live="polite" className="text-sm text-white/70">
              {status === "sent" && "Thank you. Your request has been received and we will be in touch shortly."}
              {status === "error" &&
                "We could not submit your request right now. Please call us or use the contact page instead."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
