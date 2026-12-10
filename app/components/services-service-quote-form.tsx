"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const steps = [
  {
    n: "01",
    title: "Tell us about the vehicle",
    body: "Share the make, model, and condition so we can scope the right level of care.",
  },
  {
    n: "02",
    title: "Pick your services",
    body: "Interior, exterior, ceramic coating, paint correction, or full fleet coverage.",
  },
  {
    n: "03",
    title: "We come to you",
    body: "We confirm on-site availability across Northern NJ and schedule the visit.",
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
  const [service, setService] = useState("");
  const [zip, setZip] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("service") ?? params.get("model") ?? params.get("order");
    const subject = params.get("subject");
    if (item && services.includes(item)) setService(item);
    if (subject) setMessage(subject);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setStatus("idle");
    try {
      await new Promise((r) => setTimeout(r, 600));
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  const fieldClass =
    "h-10 w-full rounded-[10px] border border-white/10 bg-[#171513] px-3 text-sm text-white placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8]";

  return (
    <section
      id="request-a-quote"
      className="wlr-bg-editorial-rules w-full bg-[#171513] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <p className="text-sm font-semibold text-neutral-200">Request a Quote</p>
            <h2 className="mt-2 text-2xl font-bold text-white md:text-4xl">
              Request a Detailing Quote
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-neutral-300">
              Share your vehicle, requested service, and ZIP code so we can review the work and
              on-site availability.
            </p>
            <ol className="mt-8 space-y-6">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-4 border-t border-white/10 pt-6">
                  <span className="shrink-0 text-sm font-bold tabular-nums text-neutral-200">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-400">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[14px] border border-white/10 bg-black/40 p-6 md:p-8"
            aria-busy={pending}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="sqf-name" className="text-xs font-medium text-white">
                  Full name
                </label>
                <input
                  id="sqf-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={fieldClass}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="sqf-phone" className="text-xs font-medium text-white">
                  Phone
                </label>
                <input
                  id="sqf-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(973) 555-0123"
                  className={fieldClass}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="sqf-email" className="text-xs font-medium text-white">
                  Email
                </label>
                <input
                  id="sqf-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={fieldClass}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="sqf-service" className="text-xs font-medium text-white">
                  Service
                </label>
                <select
                  id="sqf-service"
                  name="service"
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={fieldClass}
                >
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="sqf-zip" className="text-xs font-medium text-white">
                  ZIP code
                </label>
                <input
                  id="sqf-zip"
                  name="zip"
                  type="text"
                  inputMode="numeric"
                  required
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="07920"
                  className={`${fieldClass} tabular-nums`}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="sqf-message" className="text-xs font-medium text-white">
                  Vehicle and details
                </label>
                <textarea
                  id="sqf-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your vehicle and what it needs"
                  className="w-full rounded-[10px] border border-white/10 bg-[#171513] px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={pending}
              className="mt-6 h-10 w-full rounded-[10px] bg-[#3472d8] px-5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#3472d8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8] focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:opacity-60"
            >
              {pending ? "Sending request..." : "Request a Detailing Quote"}
            </button>

            <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm text-neutral-300">
              {status === "sent"
                ? "Request received. We will follow up shortly to confirm availability."
                : status === "error"
                  ? "Something went wrong. Please try again or reach us through the contact page."
                  : ""}
            </p>
            <p className="mt-2 text-xs text-neutral-500">
              A quote request is not a confirmed booking. Prefer to talk it through?{" "}
              <Link href="/contact" className="text-white underline underline-offset-2">
                Contact Daniell&apos;s Auto Care
              </Link>
              .
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
