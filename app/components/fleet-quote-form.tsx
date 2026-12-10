"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 text-sm text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]";

export default function FleetQuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service") ?? params.get("item") ?? "";
    const subject = params.get("subject") ?? "";
    const notes = params.get("order") ?? params.get("model") ?? "";
    const form = formRef.current;
    if (!form) return;
    const serviceField = form.elements.namedItem("service") as HTMLInputElement | null;
    const subjectField = form.elements.namedItem("subject") as HTMLInputElement | null;
    const notesField = form.elements.namedItem("notes") as HTMLTextAreaElement | null;
    if (serviceField && service) serviceField.value = service;
    if (subjectField && subject) subjectField.value = subject;
    if (notesField && notes) notesField.value = notes;
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("submitting");
    setMessage("");
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          zip: data.get("zip"),
          service: data.get("service"),
          subject: data.get("subject"),
          notes: data.get("notes"),
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      setMessage("Thank you. We received your fleet quote request and will be in touch shortly.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("We could not submit your request right now. Please call us or use the contact page to reach us directly.");
    }
  }

  return (
    <section
      id="fleet-quote"
      aria-labelledby="fleet-quote-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr]">
          <div className="min-w-0">
            <p className="text-sm font-medium text-white/70">Fleet Quote</p>
            <h2
              id="fleet-quote-heading"
              className="mt-2 text-balance text-[clamp(1.625rem,3vw,2.5rem)] font-bold leading-tight text-white"
            >
              Get a Free Fleet Quote
            </h2>
            <p className="mt-4 max-w-[45ch] text-base font-normal text-white/85">
              Tell us about your vehicles and work site. We&rsquo;ll confirm scope and on-site feasibility before scheduling.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex h-10 items-center rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)] p-6 md:p-8"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="fleet-name" className="text-xs font-medium text-white">
                  Full Name
                </label>
                <input id="fleet-name" name="name" type="text" autoComplete="name" required className={inputClasses} />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="fleet-email" className="text-xs font-medium text-white">
                  Email
                </label>
                <input id="fleet-email" name="email" type="email" autoComplete="email" required className={inputClasses} />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="fleet-phone" className="text-xs font-medium text-white">
                  Phone
                </label>
                <input id="fleet-phone" name="phone" type="tel" autoComplete="tel" className={inputClasses} />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="fleet-zip" className="text-xs font-medium text-white">
                  ZIP Code
                </label>
                <input
                  id="fleet-zip"
                  name="zip"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  autoComplete="postal-code"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="fleet-service" className="text-xs font-medium text-white">
                  Service Needed
                </label>
                <input id="fleet-service" name="service" type="text" placeholder="Fleet detailing" className={inputClasses} />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="fleet-subject" className="text-xs font-medium text-white">
                  Subject
                </label>
                <input id="fleet-subject" name="subject" type="text" placeholder="Fleet quote request" className={inputClasses} />
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <label htmlFor="fleet-notes" className="text-xs font-medium text-white">
                  Vehicle and Site Notes
                </label>
                <textarea
                  id="fleet-notes"
                  name="notes"
                  rows={4}
                  placeholder="Number of vehicles, vehicle types, and where we would service them."
                  className="w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--background)] px-3 py-2 text-sm text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p aria-live="polite" className="min-h-5 text-sm text-white/85">
                {message}
              </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                aria-busy={status === "submitting"}
                className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-60"
              >
                {status === "submitting" ? "Sending..." : "Request Fleet Quote"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
