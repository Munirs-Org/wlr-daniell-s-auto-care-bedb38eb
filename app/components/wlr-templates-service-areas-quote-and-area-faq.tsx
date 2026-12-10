"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const SERVICE_OPTIONS = [
  "Car Detailing",
  "Interior Detailing",
  "Exterior Detailing",
  "Ceramic Coating",
  "Paint Correction",
  "Paint Protection Film",
  "Window Tinting",
  "Fleet Detailing",
];

const FAQS = [
  {
    q: "Will you come to my location?",
    a: "Yes. Daniell's Auto Care is a fully mobile operation serving Northern New Jersey. We bring our own water, power and equipment to your home, office or garage, so you never need to drive anywhere.",
  },
  {
    q: "Which towns do you serve?",
    a: "We regularly detail vehicles in Basking Ridge, Belleville, Bernardsville, Bloomfield, Chatham, Clifton, Englewood Cliffs, Florham Park, Franklin Lakes and Kearny, and we travel throughout Northern NJ.",
  },
  {
    q: "What do you need on site?",
    a: "Just a place to park the vehicle. Our van carries water, a generator and all professional detailing equipment, so a driveway, street spot or covered lot works fine.",
  },
  {
    q: "How far in advance should I book?",
    a: "Most single-vehicle appointments can be scheduled within a few days. Fleet work and multi-stage services like paint correction or ceramic coating benefit from a week or more of lead time.",
  },
];

export default function WlrTemplatesServiceAreasQuoteAndAreaFaq() {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [values, setValues] = useState({
    name: "",
    phone: "",
    town: "",
    vehicle: "",
    service: "",
    message: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service") ?? params.get("item") ?? params.get("model") ?? "";
    const subject = params.get("subject") ?? params.get("order") ?? "";
    setValues((v) => ({
      ...v,
      service: SERVICE_OPTIONS.includes(service) ? service : v.service,
      message: subject ? `I'm interested in ${subject}.` : v.message,
    }));
  }, []);

  const set = (key: keyof typeof values) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "pending") return;
    const form = e.currentTarget;
    if (!form.reportValidity()) {
      setStatus("error");
      return;
    }
    setStatus("pending");
    window.setTimeout(() => setStatus("success"), 600);
  };

  const field =
    "h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-[var(--primary)]";

  return (
    <section
      id="area-quote-faq"
      aria-labelledby={`${uid}-heading`}
      className="w-full bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-6 md:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10 lg:px-10">
        {/* Quote form first */}
        <div className="min-w-0">
          <p className="text-sm font-medium text-[var(--primary)]">Free Quote</p>
          <h2 id={`${uid}-heading`} className="mt-2 text-balance text-3xl font-bold text-white">
            Request a Detailing Quote
          </h2>
          <p className="mt-3 max-w-[65ch] text-base text-muted-foreground">
            Share your town, vehicle and the service you need so we can confirm coverage and
            discuss your quote.
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-8 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor={`${uid}-name`} className="text-xs font-medium text-foreground">
                  Name
                </Label>
                <Input
                  id={`${uid}-name`}
                  name="name"
                  required
                  autoComplete="name"
                  value={values.name}
                  onChange={set("name")}
                  placeholder="Your name"
                  className={field}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={`${uid}-phone`} className="text-xs font-medium text-foreground">
                  Phone
                </Label>
                <Input
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={values.phone}
                  onChange={set("phone")}
                  placeholder="(973) 916-7868"
                  className={field}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor={`${uid}-town`} className="text-xs font-medium text-foreground">
                  Town
                </Label>
                <Input
                  id={`${uid}-town`}
                  name="town"
                  required
                  value={values.town}
                  onChange={set("town")}
                  placeholder="e.g. Basking Ridge, NJ"
                  className={field}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={`${uid}-vehicle`} className="text-xs font-medium text-foreground">
                  Vehicle
                </Label>
                <Input
                  id={`${uid}-vehicle`}
                  name="vehicle"
                  value={values.vehicle}
                  onChange={set("vehicle")}
                  placeholder="Year, make and model"
                  className={field}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`${uid}-service`} className="text-xs font-medium text-foreground">
                Service
              </Label>
              <select
                id={`${uid}-service`}
                name="service"
                value={values.service}
                onChange={set("service")}
                className={field}
              >
                <option value="">Select a service</option>
                {SERVICE_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`${uid}-message`} className="text-xs font-medium text-foreground">
                Details
              </Label>
              <Textarea
                id={`${uid}-message`}
                name="message"
                rows={4}
                value={values.message}
                onChange={set("message")}
                placeholder="Tell us about your vehicle and what you need"
                className="w-full rounded-[var(--radius-md)] border border-white/10 bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              />
            </div>
            <Button
              type="submit"
              disabled={status === "pending"}
              className="h-10 w-full whitespace-nowrap rounded-[var(--radius-md)] px-5 font-medium"
            >
              {status === "pending" ? "Sending..." : "Request My Quote"}
            </Button>
            <p aria-live="polite" className="min-h-[1.25rem] text-sm text-muted-foreground">
              {status === "success" && "Thanks. We received your request and will call you back shortly."}
              {status === "error" && "Please complete the highlighted fields so we can quote your job."}
            </p>
          </form>
        </div>

        {/* FAQ accordion */}
        <div className="min-w-0">
          <h3 className="text-balance text-2xl font-bold text-white">Will You Come to My Location?</h3>
          <p className="mt-3 max-w-[65ch] text-base text-muted-foreground">
            Answers to the questions we hear most from Northern NJ drivers about mobile detailing.
          </p>
          <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((faq, i) => {
              const expanded = open === i;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`${uid}-faq-${i}`}
                    onClick={() => setOpen(expanded ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-white transition-colors hover:text-[var(--primary)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${expanded ? "rotate-180" : ""}`}
                    />
                  </button>
                  {expanded && (
                    <div id={`${uid}-faq-${i}`} className="pb-4 text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
