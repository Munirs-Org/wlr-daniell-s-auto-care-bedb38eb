"use client";

import { useEffect, useRef, useState } from "react";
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
];

const FIELD_BASE =
  "h-10 w-full rounded-[10px] border border-white/10 bg-[#171513] px-3 text-sm text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8]";

export default function WlrTemplatesServicesServiceQuoteForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [town, setTown] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("service") || params.get("model") || params.get("order");
    const subject = params.get("subject");
    if (item && SERVICES.includes(item)) setService(item);
    if (subject) setMessage((m) => m || subject);
  }, []);

  function validate() {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!phone.trim()) next.phone = "Please enter a phone number.";
    if (!town.trim()) next.town = "Please enter your town.";
    if (!service) next.service = "Please choose a service.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("idle");
    if (!validate()) {
      const first = formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    setPending(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setTown("");
      setService("");
      setMessage("");
      setErrors({});
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      id="service-quote"
      aria-labelledby="service-quote-heading"
      className="w-full bg-black py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-neutral-200">Free Estimates</p>
            <h2 id="service-quote-heading" className="mt-2 text-balance text-3xl font-semibold text-white">
              Request a Detailing Quote
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-white/70">
              Share your vehicle, town and what you&rsquo;d like us to work on. We come to you across Northern New
              Jersey and reply with a clear, no-pressure estimate.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex h-10 items-center rounded-[10px] border border-white/10 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8]"
            >
              Contact Us
            </Link>
          </div>

          <div className="min-w-0 rounded-[14px] border border-white/10 bg-[#171513] p-6 md:p-8">
            <form
              ref={formRef}
              onSubmit={onSubmit}
              noValidate
              aria-busy={pending}
              className="space-y-4"
            >
              <p aria-live="polite" className="sr-only">
                {status === "success"
                  ? "Thank you. Your quote request has been received and we will be in touch shortly."
                  : ""}
              </p>
              {status === "error" && (
                <p role="alert" className="rounded-[10px] border border-white/10 bg-black px-3 py-2 text-sm text-white">
                  Something went wrong. Please try again or call us directly.
                </p>
              )}
              {status === "success" && (
                <p
                  aria-live="polite"
                  className="rounded-[10px] border border-white/10 bg-black px-3 py-2 text-sm text-white"
                >
                  Thank you. Your quote request has been received and we will be in touch shortly.
                </p>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="inline-quote-name" className="mb-1 block text-xs font-medium text-white">
                    Name
                  </label>
                  <input
                    id="inline-quote-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "inline-quote-name-error" : undefined}
                    className={FIELD_BASE}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p id="inline-quote-name-error" className="mt-1 text-xs text-white/70">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="min-w-0">
                  <label htmlFor="inline-quote-phone" className="mb-1 block text-xs font-medium text-white">
                    Phone
                  </label>
                  <input
                    id="inline-quote-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "inline-quote-phone-error" : undefined}
                    className={FIELD_BASE}
                    placeholder="(555) 000-0000"
                  />
                  {errors.phone && (
                    <p id="inline-quote-phone-error" className="mt-1 text-xs text-white/70">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="inline-quote-email" className="mb-1 block text-xs font-medium text-white">
                    Email <span className="text-white/50">(optional)</span>
                  </label>
                  <input
                    id="inline-quote-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={FIELD_BASE}
                    placeholder="you@example.com"
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor="inline-quote-town" className="mb-1 block text-xs font-medium text-white">
                    Town
                  </label>
                  <input
                    id="inline-quote-town"
                    name="town"
                    type="text"
                    value={town}
                    onChange={(e) => setTown(e.target.value)}
                    aria-invalid={Boolean(errors.town)}
                    aria-describedby={errors.town ? "inline-quote-town-error" : undefined}
                    className={FIELD_BASE}
                    placeholder="e.g. Basking Ridge, NJ"
                  />
                  {errors.town && (
                    <p id="inline-quote-town-error" className="mt-1 text-xs text-white/70">
                      {errors.town}
                    </p>
                  )}
                </div>
              </div>

              <div className="min-w-0">
                <label htmlFor="inline-quote-service" className="mb-1 block text-xs font-medium text-white">
                  Service
                </label>
                <select
                  id="inline-quote-service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? "inline-quote-service-error" : undefined}
                  className={FIELD_BASE}
                >
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p id="inline-quote-service-error" className="mt-1 text-xs text-white/70">
                    {errors.service}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label htmlFor="inline-quote-message" className="mb-1 block text-xs font-medium text-white">
                  Vehicle and details
                </label>
                <textarea
                  id="inline-quote-message"
                  name="message"
                  rows={4}
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-[10px] border border-white/10 bg-black px-3 py-2 text-sm text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8]"
                  placeholder="Tell us about your vehicle and what you need"
                />
              </div>

              <button
                type="submit"
                disabled={pending}
                className="inline-flex h-10 w-full items-center justify-center rounded-[10px] bg-[#3472d8] px-5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#3472d8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {pending ? "Sending…" : "Request a Quote"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
