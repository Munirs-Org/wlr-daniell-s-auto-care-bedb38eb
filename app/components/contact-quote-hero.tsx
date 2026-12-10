"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Phone, Upload, Check } from "lucide-react";

const inputClasses =
  "w-full rounded-[var(--radius-md)] border border-white/15 bg-[#171513] px-4 py-3 text-base text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:border-[var(--primary)]";

export default function ContactQuoteHero() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [vehicle, setVehicle] = useState("");
  const [zip, setZip] = useState("");
  const [work, setWork] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("model") ?? params.get("subject");
    if (item) setWork(item);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const invalid = Array.from(form.querySelectorAll<HTMLElement>("[aria-invalid='true']"));
    if (invalid.length > 0) {
      invalid[0].focus();
      return;
    }
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 600);
  }

  return (
    <section
      id="contact-quote"
      aria-labelledby="contact-quote-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
          {/* Left rail */}
          <div className="min-w-0">
            <h1
              id="contact-quote-heading"
              className="max-w-[16ch] text-[clamp(1.75rem,4vw,3.25rem)] font-bold leading-tight tracking-tight text-white"
            >
              Contact Daniell&apos;s Auto Care
            </h1>
            <div aria-hidden="true" className="mt-5 h-1 w-16 rounded-full bg-[var(--primary)]" />
            <p className="mt-6 max-w-[46ch] text-base font-normal leading-relaxed text-white/85">
              Tell us about your vehicle, ZIP code and requested work. We&apos;ll confirm whether
              mobile service is available at your location.
            </p>
            <a
              href="tel:+19739167868"
              className="mt-6 inline-flex items-center gap-2 text-base font-medium underline-offset-4 hover:text-[var(--primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-[var(--radius-sm)] text-white"
            >
              <Phone className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
              <span className="tabular-nums">Call (973) 916-7868</span>
            </a>

            <div className="mt-10 border-t border-white/10 pt-8">
              <h2 className="text-lg font-bold text-white">Contact Daniell&apos;s Auto Care Directly</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Prefer to reach out another way? Use the options below.
              </p>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link
                    href="/fleet"
                    className="text-base font-medium text-[var(--primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-[var(--radius-sm)]"
                  >
                    Fleet inquiries
                  </Link>
                </li>
                <li>
                  <Link
                    href="/service-areas"
                    className="text-base font-medium text-[var(--primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-[var(--radius-sm)]"
                  >
                    Verified service-area directory
                  </Link>
                </li>
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                Serving Northern New Jersey with fully mobile detailing.
              </p>
            </div>
          </div>

          {/* Right rail: quote form panel */}
          <div className="min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-[#171513] p-6 md:p-8">
            <h2 className="text-xl font-bold text-white">Request a Free Detailing Quote</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Your quote starts with the details you submit. We confirm on-site suitability before
              scheduling.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              aria-busy={status === "sending"}
              className="mt-6 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="quote-vehicle" className="mb-1.5 block text-sm font-medium text-white">
                    Vehicle
                  </label>
                  <input
                    id="quote-vehicle"
                    name="vehicle"
                    type="text"
                    autoComplete="off"
                    required
                    aria-describedby="quote-vehicle-help"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    aria-invalid={vehicle.trim().length === 0 && status === "sent" ? true : undefined}
                    placeholder="e.g. 2021 Honda Accord"
                    className={inputClasses}
                  />
                  <p id="quote-vehicle-help" className="mt-1 text-xs text-white/50">
                    Year, make and model
                  </p>
                </div>
                <div className="min-w-0">
                  <label htmlFor="quote-zip" className="mb-1.5 block text-sm font-medium text-white">
                    ZIP code
                  </label>
                  <input
                    id="quote-zip"
                    name="zip"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    required
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="07920"
                    className={`${inputClasses} tabular-nums`}
                  />
                </div>
              </div>

              <div className="min-w-0">
                <label htmlFor="quote-work" className="mb-1.5 block text-sm font-medium text-white">
                  Requested work
                </label>
                <select
                  id="quote-work"
                  name="work"
                  value={work}
                  onChange={(e) => setWork(e.target.value)}
                  className={inputClasses}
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

              <div className="min-w-0">
                <label htmlFor="quote-name" className="mb-1.5 block text-sm font-medium text-white">
                  Name
                </label>
                <input
                  id="quote-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className={inputClasses}
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="quote-email" className="mb-1.5 block text-sm font-medium text-white">
                  Email
                </label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className={inputClasses}
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="quote-phone" className="mb-1.5 block text-sm font-medium text-white">
                  Phone
                </label>
                <input
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="(973) 555-0123"
                  className={`${inputClasses} tabular-nums`}
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="quote-photos" className="mb-1.5 block text-sm font-medium text-white">
                  Photo upload
                </label>
                <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-dashed border-white/20 bg-[var(--background)] px-4 py-4">
                  <Upload className="h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <input
                    id="quote-photos"
                    name="photos"
                    type="file"
                    multiple
                    accept="image/*"
                    className="min-w-0 text-sm text-white/70 file:mr-3 file:rounded-[var(--radius-sm)] file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-[var(--radius-md)] bg-[var(--primary)] px-5 py-3 text-base font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171513] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "sending" ? "Sending..." : "Get a Free Quote"}
              </button>

              <p aria-live="polite" className="text-sm">
                {status === "sent" ? (
                  <span className="inline-flex items-center gap-2 text-white">
                    <Check className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                    Thanks, your request was received. We&apos;ll confirm availability at your ZIP
                    code shortly.
                  </span>
                ) : status === "sending" ? (
                  <span className="text-white/70">Sending your request...</span>
                ) : (
                  <span className="text-white/50">
                    We confirm on-site suitability before scheduling.
                  </span>
                )}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
