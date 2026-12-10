"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";

const SERVICES = [
  "Car Detailing",
  "Interior Detailing",
  "Exterior Detailing",
  "Ceramic Coating",
  "Paint Correction",
  "Paint Protection Film",
  "Window Tinting",
  "Fleet Detailing",
];

const inputClass =
  "h-10 w-full min-w-0 rounded-[10px] border border-white/10 bg-black/40 px-3 text-sm text-white placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8]";
const labelClass = "text-xs font-medium text-white";

export default function HomeQuoteForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    zip: "",
    vehicle: "",
    message: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service") ?? params.get("item") ?? params.get("model") ?? "";
    const subject = params.get("subject") ?? "";
    if (service || subject) {
      setValues((v) => ({
        ...v,
        service: service || v.service,
        message: subject ? `I'm interested in ${subject}.` : v.message,
      }));
    }
  }, []);

  function update(field: keyof typeof values, val: string) {
    setValues((v) => ({ ...v, [field]: val }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    // No delivery integration is configured; route the request to the contact page instead of faking success.
    window.setTimeout(() => setStatus("error"), 400);
  }

  return (
    <section
      id="quote"
      aria-labelledby="home-quote-heading"
      className="w-full bg-[#171513] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          {/* Copy column */}
          <div className="min-w-0">
            <p className="text-sm font-semibold text-neutral-200">Free Estimates</p>
            <h2 id="home-quote-heading" className="mt-2 text-balance text-3xl font-bold text-white">
              Get a Free Quote
            </h2>
            <p className="mt-4 max-w-[45ch] text-base font-normal text-neutral-300">
              Share your vehicle, location, and the work you need so we can confirm what&rsquo;s
              available.
            </p>
            <p className="mt-6 text-sm text-neutral-400">
              Prefer to talk it through? Call{" "}
              <a
                href="tel:+19739167868"
                className="inline-flex items-center gap-1.5 font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8]"
              >
                <Phone className="h-4 w-4 text-[#3472d8]" aria-hidden="true" />
                (973) 916-7868
              </a>
            </p>
          </div>

          {/* Form panel */}
          <div className="min-w-0 rounded-[14px] border border-white/10 bg-black/30 p-6 md:p-8">
            <form
              onSubmit={onSubmit}
              aria-busy={status === "submitting"}
              className="space-y-4"
              noValidate={false}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0 space-y-1.5">
                  <label htmlFor="home-quote-name" className={labelClass}>
                    Name
                  </label>
                  <input
                    id="home-quote-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div className="min-w-0 space-y-1.5">
                  <label htmlFor="home-quote-phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="home-quote-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={values.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="(555) 000-0000"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0 space-y-1.5">
                  <label htmlFor="home-quote-email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="home-quote-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
                <div className="min-w-0 space-y-1.5">
                  <label htmlFor="home-quote-zip" className={labelClass}>
                    ZIP Code
                  </label>
                  <input
                    id="home-quote-zip"
                    name="zip"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    required
                    value={values.zip}
                    onChange={(e) => update("zip", e.target.value)}
                    placeholder="07920"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0 space-y-1.5">
                  <label htmlFor="home-quote-service" className={labelClass}>
                    Service Needed
                  </label>
                  <select
                    id="home-quote-service"
                    name="service"
                    required
                    value={values.service}
                    onChange={(e) => update("service", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="min-w-0 space-y-1.5">
                  <label htmlFor="home-quote-vehicle" className={labelClass}>
                    Vehicle
                  </label>
                  <input
                    id="home-quote-vehicle"
                    name="vehicle"
                    type="text"
                    value={values.vehicle}
                    onChange={(e) => update("vehicle", e.target.value)}
                    placeholder="Year, make, and model"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="min-w-0 space-y-1.5">
                <label htmlFor="home-quote-message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="home-quote-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Tell us about the condition of your vehicle and what you'd like done."
                  className="w-full min-w-0 rounded-[10px] border border-white/10 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8]"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] bg-[#3472d8] px-5 text-sm font-medium text-white transition-colors hover:bg-[#3472d8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171513] disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending..." : "Request My Free Quote"}
                </button>
                <p aria-live="polite" className="text-sm text-neutral-400">
                  {status === "error"
                    ? "We could not send this automatically. Please use the "
                    : "We reply with availability and pricing, usually the same day."}
                  {status === "error" && (
                    <Link
                      href="/contact"
                      className="font-semibold text-white underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8]"
                    >
                      contact page
                    </Link>
                  )}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
