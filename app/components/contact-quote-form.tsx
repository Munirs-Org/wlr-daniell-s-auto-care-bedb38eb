"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, Upload, X } from "lucide-react";

const inputClasses =
  "h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 text-sm text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]";

export default function ContactQuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [photos, setPhotos] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const form = formRef.current;
    if (!form) return;
    const service = params.get("service") || params.get("item") || params.get("order");
    const subject = params.get("subject");
    if (service) {
      const select = form.elements.namedItem("service") as HTMLSelectElement | null;
      if (select) {
        const match = Array.from(select.options).find(
          (o) => o.value.toLowerCase() === service.toLowerCase()
        );
        if (match) select.value = match.value;
      }
    }
    if (subject) {
      const msg = form.elements.namedItem("message") as HTMLTextAreaElement | null;
      if (msg && !msg.value) msg.value = subject;
    }
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
    }, 600);
  }

  return (
    <section
      id="quote-form"
      aria-labelledby="quote-form-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          {/* Narrow contact column */}
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--primary)]">Get a Free Quote</p>
            <h2
              id="quote-form-heading"
              className="mt-2 text-3xl font-semibold leading-tight text-white"
            >
              Contact Daniell&apos;s Auto Care Directly
            </h2>
            <p className="mt-4 max-w-[65ch] text-base font-normal leading-relaxed text-white/70">
              Tell us about your vehicle and location. We&apos;ll confirm whether the requested
              work can be done on-site before scheduling.
            </p>
            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="text-sm font-medium text-white/70">Prefer to talk it through?</p>
              <a
                href="tel:+19739167868"
                className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                <Phone className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                <span className="tabular-nums">(973) 916-7868</span>
              </a>
              <p className="mt-3 text-sm font-normal leading-relaxed text-white/60">
                Mobile detailing across Northern New Jersey. We come to your home or workplace.
              </p>
            </div>
          </div>

          {/* Wide bordered form panel */}
          <div className="min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)] p-6 md:p-8">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cqf-name" className="mb-1.5 block text-xs font-medium text-white">
                    Name
                  </label>
                  <input id="cqf-name" name="name" type="text" required autoComplete="name" className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="cqf-phone" className="mb-1.5 block text-xs font-medium text-white">
                    Phone
                  </label>
                  <input id="cqf-phone" name="phone" type="tel" required autoComplete="tel" className={inputClasses} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cqf-vehicle" className="mb-1.5 block text-xs font-medium text-white">
                    Vehicle (Year, Make, Model)
                  </label>
                  <input id="cqf-vehicle" name="vehicle" type="text" required className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="cqf-zip" className="mb-1.5 block text-xs font-medium text-white">
                    ZIP Code
                  </label>
                  <input
                    id="cqf-zip"
                    name="zip"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    required
                    aria-describedby="cqf-zip-hint"
                    className={inputClasses}
                  />
                  <p id="cqf-zip-hint" className="mt-1 text-xs text-white/50">
                    We confirm coverage by location, not ZIP alone.
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="cqf-service" className="mb-1.5 block text-xs font-medium text-white">
                  Service Requested
                </label>
                <select id="cqf-service" name="service" className={inputClasses} defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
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
                <label htmlFor="cqf-message" className="mb-1.5 block text-xs font-medium text-white">
                  Details
                </label>
                <textarea
                  id="cqf-message"
                  name="message"
                  rows={4}
                  className="w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 py-2 text-sm text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  placeholder="Condition of the vehicle, preferred days, anything we should know."
                />
              </div>

              {/* Compact upload area */}
              <div>
                <span className="mb-1.5 block text-xs font-medium text-white">Photos (optional)</span>
                <label
                  htmlFor="cqf-photos"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-white/10 bg-transparent px-4 h-10 text-sm font-medium text-white hover:bg-white/5 focus-within:ring-2 focus-within:ring-[var(--primary)]"
                >
                  <Upload className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  Add photos
                </label>
                <input
                  id="cqf-photos"
                  name="photos"
                  type="file"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  onChange={(e) => {
                    const files = Array.from(e.target.files ?? []).map((f) => f.name);
                    setPhotos(files);
                  }}
                />
                {photos.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {photos.map((name) => (
                      <li
                        key={name}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs text-white/70"
                      >
                        <span className="max-w-[160px] truncate">{name}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${name}`}
                          onClick={() => setPhotos((p) => p.filter((n) => n !== name))}
                          className="text-white/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                aria-busy={status === "sending"}
                className="h-10 w-full rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {status === "sending" ? "Sending request" : "Request My Free Quote"}
              </button>

              <p aria-live="polite" className="min-h-[1.25rem] text-sm text-white/70">
                {status === "sent"
                  ? "Request received. We'll follow up shortly to confirm scheduling."
                  : status === "error"
                    ? "Something went wrong. Please call us instead."
                    : ""}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
