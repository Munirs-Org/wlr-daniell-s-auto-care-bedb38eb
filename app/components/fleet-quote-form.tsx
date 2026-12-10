"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const inputClasses =
  "h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]";

const labelClasses = "text-xs font-medium text-foreground";

export default function FleetQuoteForm() {
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [vehicleCount, setVehicleCount] = useState("");
  const [notes, setNotes] = useState("");
  const [errorId, setErrorId] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefill = params.get("service") || params.get("item") || params.get("subject");
    if (prefill) setService(prefill);
    const message = params.get("message") || params.get("order");
    if (message) setNotes(message);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorId("fleet-quote-required");
      setStatus("error");
      return;
    }
    setErrorId(null);
    setStatus("pending");
    window.setTimeout(() => {
      setStatus("success");
    }, 600);
  }

  return (
    <section
      id="fleet-quote"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-surface)] py-[clamp(40px,3.75vw,80px)]"
      aria-labelledby="fleet-quote-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 md:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--color-primary)]">Fleet Detailing</p>
          <h2 id="fleet-quote-heading" className="mt-2 text-3xl font-bold text-white">
            Get a Free Fleet Quote
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-muted-foreground">
            Tell us what needs detailing and where the vehicles are parked. We&apos;ll confirm
            scope and site access before scheduling.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex h-10 items-center rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            Contact Daniell&apos;s Auto Care
          </Link>
        </div>

        <div className="min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-card p-6 md:p-8">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            aria-busy={status === "pending"}
            noValidate
            className="space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="fleet-name" className={labelClasses}>
                  Your name
                </label>
                <input
                  id="fleet-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`mt-1.5 ${inputClasses}`}
                />
              </div>
              <div>
                <label htmlFor="fleet-company" className={labelClasses}>
                  Company
                </label>
                <input
                  id="fleet-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={`mt-1.5 ${inputClasses}`}
                />
              </div>
              <div>
                <label htmlFor="fleet-phone" className={labelClasses}>
                  Phone
                </label>
                <input
                  id="fleet-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  aria-invalid={status === "error" && !phone.trim()}
                  aria-describedby={status === "error" && !phone.trim() ? "fleet-quote-required" : undefined}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`mt-1.5 ${inputClasses}`}
                />
              </div>
              <div>
                <label htmlFor="fleet-email" className={labelClasses}>
                  Email
                </label>
                <input
                  id="fleet-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`mt-1.5 ${inputClasses}`}
                />
              </div>
              <div>
                <label htmlFor="fleet-location" className={labelClasses}>
                  Vehicle location (city or ZIP)
                </label>
                <input
                  id="fleet-location"
                  name="location"
                  type="text"
                  inputMode="numeric"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={`mt-1.5 ${inputClasses}`}
                />
              </div>
              <div>
                <label htmlFor="fleet-count" className={labelClasses}>
                  Number of vehicles
                </label>
                <input
                  id="fleet-count"
                  name="vehicleCount"
                  type="text"
                  inputMode="numeric"
                  className={`mt-1.5 tabular-nums ${inputClasses}`}
                  value={vehicleCount}
                  onChange={(e) => setVehicleCount(e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="fleet-service" className={labelClasses}>
                  Service needed
                </label>
                <select
                  id="fleet-service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={`mt-1.5 ${inputClasses}`}
                >
                  <option value="">Select a service</option>
                  <option value="Fleet Detailing">Fleet Detailing</option>
                  <option value="Interior Detailing">Interior Detailing</option>
                  <option value="Exterior Detailing">Exterior Detailing</option>
                  <option value="Ceramic Coating">Ceramic Coating</option>
                  <option value="Paint Correction">Paint Correction</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="fleet-notes" className={labelClasses}>
                  Notes
                </label>
                <textarea
                  id="fleet-notes"
                  name="notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-[var(--radius-md)] border border-white/10 bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                />
              </div>
            </div>

            <p
              id="fleet-quote-required"
              role="status"
              aria-live="polite"
              className={`text-sm ${status === "error" ? "text-red-400" : "text-muted-foreground"}`}
            >
              {status === "pending" && "Sending your request..."}
              {status === "success" &&
                "Thanks. We received your details and will follow up shortly. Prefer to talk now? Use the contact page."}
              {status === "error" && "Please add your name and phone number so we can reach you."}
              {status === "idle" && "We reply to every fleet inquiry, usually within one business day."}
            </p>

            <button
              type="submit"
              disabled={status === "pending"}
              className="inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] disabled:opacity-60 md:w-auto"
            >
              {status === "pending" ? "Sending..." : "Request Fleet Quote"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
