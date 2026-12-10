"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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

export default function GalleryQuoteRequest() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("service") ?? params.get("model") ?? params.get("order");
    const subject = params.get("subject");
    if (item) {
      const match = SERVICES.find((s) => s.toLowerCase() === item.toLowerCase());
      setService(match ?? item);
    }
    if (subject) setMessage(subject);
  }, []);

  return (
    <section
      id="request-quote"
      aria-labelledby="gallery-quote-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-surface)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
              Request a Quote
            </p>
            <h2 id="gallery-quote-heading" className="mt-3 text-3xl font-bold text-white">
              Get a Quote
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-white/85">
              Tell us about your vehicle, your location and the work you&apos;re considering.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              We come to you across Northern New Jersey with full mobile detailing, ceramic
              coating and paint protection. Prefer to talk it through? Call{" "}
              <a
                href="tel:+19739167868"
                className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-[var(--color-primary)]"
              >
                (973) 916-7868
              </a>
              .
            </p>
          </div>

          <div className="min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-background)] p-6 md:p-8">
            <form
              className="space-y-4"
              aria-busy="false"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="gqr-name" className="text-xs font-medium text-white">
                    Name
                  </label>
                  <input
                    id="gqr-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--color-surface)] px-3 text-sm text-white placeholder:text-white/40 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="gqr-phone" className="text-xs font-medium text-white">
                    Phone
                  </label>
                  <input
                    id="gqr-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--color-surface)] px-3 text-sm text-white placeholder:text-white/40 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    placeholder="(555) 555-5555"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="gqr-email" className="text-xs font-medium text-white">
                    Email
                  </label>
                  <input
                    id="gqr-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--color-surface)] px-3 text-sm text-white placeholder:text-white/40 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="gqr-service" className="text-xs font-medium text-white">
                    Service
                  </label>
                  <select
                    id="gqr-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--color-surface)] px-3 text-sm text-white focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gqr-message" className="text-xs font-medium text-white">
                  Vehicle and location details
                </label>
                <textarea
                  id="gqr-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-[var(--radius-md)] border border-white/10 bg-[var(--color-surface)] px-3 py-2 text-sm text-white placeholder:text-white/40 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  placeholder="Vehicle make and model, your town, and the work you have in mind"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
                >
                  Send My Quote Request
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="text-xs leading-relaxed text-white/60">
                  We&apos;ll confirm your request on the contact page and follow up by phone.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
