"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const SERVICE_OPTIONS = [
  "Interior Detailing",
  "Exterior Detailing",
  "Ceramic Coating",
  "Paint Correction",
  "Paint Protection Film",
  "Window Tinting",
  "Fleet Detailing",
];

type Status = "idle" | "sending" | "sent" | "error";

export default function HomeQuoteRequestForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState({
    name: "",
    phone: "",
    vehicle: "",
    service: "",
    location: "",
    message: "",
  });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service") ?? params.get("item") ?? params.get("model") ?? "";
    const subject = params.get("subject") ?? "";
    const message = params.get("message") ?? params.get("order") ?? "";
    setValues((prev) => ({
      ...prev,
      service: service || prev.service,
      message: message || subject || prev.message,
    }));
  }, []);

  function update(field: keyof typeof values, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const fieldClass =
    "h-10 w-full rounded-[var(--radius-md)] border border-white/10 bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="wlr-bg-editorial-rules bg-[var(--surface)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.25fr)]">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--primary)]">Free Quote</p>
            <h2 id="quote-heading" className="mt-2 text-3xl font-semibold text-white">
              Get a Free Quote
            </h2>
            <p className="mt-3 max-w-[45ch] text-base text-muted-foreground">
              Share your vehicle, service, and location so we can confirm what can be done on site.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Prefer to talk it through? Call{" "}
              <a
                href="tel:+19739167868"
                className="font-medium text-white underline-offset-4 hover:underline"
              >
                (973) 916-7868
              </a>{" "}
              or use the{" "}
              <Link href="/contact" className="font-medium text-white underline-offset-4 hover:underline">
                contact page
              </Link>
              .
            </p>
          </div>

          <div className="min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-card p-6 md:p-8">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              aria-busy={status === "sending"}
              noValidate
              className="space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="quote-name" className="text-xs font-medium text-foreground">
                    Name
                  </Label>
                  <Input
                    id="quote-name"
                    name="name"
                    autoComplete="name"
                    className="h-10 rounded-[var(--radius-md)] border-white/10 bg-background text-foreground"
                    value={values.name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => update("name", e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="quote-phone" className="text-xs font-medium text-foreground">
                    Phone
                  </Label>
                  <Input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="h-10 rounded-[var(--radius-md)] border-white/10 bg-background text-foreground"
                    value={values.phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => update("phone", e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="quote-vehicle" className="text-xs font-medium text-foreground">
                    Vehicle
                  </Label>
                  <Input
                    id="quote-vehicle"
                    name="vehicle"
                    placeholder="Year, make, and model"
                    className="h-10 rounded-[var(--radius-md)] border-white/10 bg-background text-foreground"
                    value={values.vehicle}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => update("vehicle", e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="quote-service" className="text-xs font-medium text-foreground">
                    Service
                  </Label>
                  <select
                    id="quote-service"
                    name="service"
                    className={fieldClass}
                    value={values.service}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => update("service", e.target.value)}
                  >
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <Label htmlFor="quote-location" className="text-xs font-medium text-foreground">
                    Location
                  </Label>
                  <Input
                    id="quote-location"
                    name="location"
                    placeholder="Town or ZIP code in Northern NJ"
                    className="h-10 rounded-[var(--radius-md)] border-white/10 bg-background text-foreground"
                    value={values.location}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => update("location", e.target.value)}
                  />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <Label htmlFor="quote-message" className="text-xs font-medium text-foreground">
                    Message
                  </Label>
                  <Textarea
                    id="quote-message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about the condition of the vehicle and what you would like done."
                    className="rounded-[var(--radius-md)] border-white/10 bg-background text-foreground"
                    value={values.message}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => update("message", e.target.value)}
                  />
                </div>
                <p
                  aria-live="polite"
                  className="text-sm text-muted-foreground md:col-span-2"
                  role="status"
                >
                  {status === "sent" && "Your quote request was sent."}
                  {status === "error" &&
                    "We couldn't send your request. Try again, or use the contact page."}
                </p>
              </div>
              <Button
                type="submit"
                variant="default"
                disabled={status === "sending"}
                className="h-10 w-full rounded-[var(--radius-md)] px-5 font-medium whitespace-nowrap md:w-auto"
              >
                {status === "sending" ? "Sending…" : "Request a Quote"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
