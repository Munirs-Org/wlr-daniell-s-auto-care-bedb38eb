"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const SERVICES = [
  "Car Detailing",
  "Ceramic Coating",
  "Exterior Detailing",
  "Fleet Detailing",
  "Interior Detailing",
  "Paint Correction",
  "Paint Protection Film",
  "Window Tinting",
  "Not sure yet",
];

export default function ServiceAreasServiceAreaQuoteForm() {
  const [zip, setZip] = useState("");
  const [service, setService] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefill =
      params.get("service") || params.get("item") || params.get("subject");
    if (prefill) setService(prefill);
  }, []);

  function validate() {
    const next: Record<string, string> = {};
    if (!/^\d{5}$/.test(zip)) next.zip = "Enter a five-digit ZIP code.";
    if (!service) next.service = "Choose a requested service.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setPending(true);
    setStatus("idle");
    try {
      await new Promise((r) => setTimeout(r, 600));
      setStatus("sent");
      setZip("");
      setService("");
      setEmail("");
      setNotes("");
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  const fieldClass =
    "h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[#171513] px-3 text-sm text-white placeholder:text-neutral-400 focus-visible:ring-2 focus-visible:ring-[#3472d8] focus-visible:ring-offset-2 focus-visible:ring-offset-black";

  return (
    <section
      className="wlr-bg-editorial-rules w-full bg-[#171513] py-[clamp(40px,3.75vw,72px)]"
      aria-labelledby="location-quote-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 rounded-[var(--radius-lg)] border border-white/10 p-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8 md:p-10">
          <div className="min-w-0">
            <p className="text-sm font-medium text-neutral-200">Free Quote</p>
            <h2
              id="location-quote-heading"
              className="mt-2 text-3xl font-semibold text-white"
            >
              Request a Quote for Your ZIP Code
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-neutral-300">
              Tell us where your vehicle is and what it needs. We&apos;ll review
              your request to confirm whether we can work on-site.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              A valid ZIP code does not confirm coverage, pricing or booking.
              Prefer to talk it through?{" "}
              <Link
                href="/contact"
                className="font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#3472d8] text-white"
              >
                Contact Us
              </Link>
              .
            </p>
          </div>

          <form
            onSubmit={onSubmit}
            noValidate
            aria-busy={pending}
            className="min-w-0 space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="quote-zip"
                  className="mb-1.5 block text-xs font-medium text-white"
                >
                  ZIP code *
                </label>
                <input
                  id="quote-zip"
                  name="zip"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  value={zip}
                  onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
                  aria-invalid={Boolean(errors.zip)}
                  aria-describedby={errors.zip ? "quote-zip-error" : undefined}
                  placeholder="07920"
                  className={fieldClass}
                />
                {errors.zip && (
                  <p id="quote-zip-error" className="mt-1 text-xs text-red-400">
                    {errors.zip}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="quote-email"
                  className="mb-1.5 block text-xs font-medium text-white"
                >
                  Email *
                </label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "quote-email-error" : undefined
                  }
                  placeholder="you@example.com"
                  className={fieldClass}
                />
                {errors.email && (
                  <p
                    id="quote-email-error"
                    className="mt-1 text-xs text-red-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="quote-service"
                className="mb-1.5 block text-xs font-medium text-white"
              >
                Requested service *
              </label>
              <select
                id="quote-service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={
                  errors.service ? "quote-service-error" : undefined
                }
                className={fieldClass}
              >
                <option value="">Select a service</option>
                {SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p
                  id="quote-service-error"
                  className="mt-1 text-xs text-red-400"
                >
                  {errors.service}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-notes"
                className="mb-1.5 block text-xs font-medium text-white"
              >
                Vehicle or site notes (optional)
              </label>
              <textarea
                id="quote-notes"
                name="notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Vehicle make and model, condition, parking situation, preferred timing."
                className="w-full rounded-[var(--radius-md)] border border-white/10 bg-[#171513] px-3 py-2 text-sm text-white placeholder:text-neutral-400 focus-visible:ring-2 focus-visible:ring-[#3472d8] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={pending}
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#3472d8] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#3472d8]/90 disabled:opacity-60"
              >
                {pending ? "Sending…" : "Get a Free Quote"}
              </button>
              <p aria-live="polite" className="text-sm text-neutral-300">
                {status === "sent" && "Thanks. Your request has been received."}
                {status === "error" &&
                  "Something went wrong. Please try again or use our contact page."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
