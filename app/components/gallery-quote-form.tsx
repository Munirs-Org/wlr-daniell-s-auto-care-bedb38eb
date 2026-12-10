"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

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

export default function GalleryQuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [prefill, setPrefill] = useState({ service: "", details: "" });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service") || params.get("item") || params.get("model") || "";
    const details = params.get("subject") || params.get("order") || "";
    setPrefill({ service, details });
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 600);
  }

  const fieldClass = "h-10 border-white/10 bg-background text-foreground rounded-[var(--radius-md)]";

  return (
    <section
      id="quote-form"
      aria-labelledby="gallery-quote-form-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-sm font-medium text-[var(--primary)]">Free Estimate</p>
            <h2 id="gallery-quote-form-heading" className="mt-2 text-3xl font-bold text-white">
              Get a Free Quote
            </h2>
            <p className="mt-3 max-w-[45ch] text-base font-normal text-muted-foreground">
              Tell us what you drive, which service you need, and where the vehicle is located.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              Other Ways to Contact Us
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-white/10 bg-card p-6 md:p-8">
            {status === "sent" ? (
              <div aria-live="polite" className="py-8 text-center">
                <p className="text-lg font-bold text-white">Request received</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Thank you. We will review your vehicle details and follow up shortly. For anything
                  urgent, use our{" "}
                  <Link href="/contact" className="text-[var(--primary)] underline-offset-4 hover:underline">
                    contact page
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="gallery-quote-name" className="text-xs font-medium text-foreground">
                      Name
                    </Label>
                    <Input id="gallery-quote-name" name="name" required autoComplete="name" className={fieldClass} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="gallery-quote-email" className="text-xs font-medium text-foreground">
                      Email
                    </Label>
                    <Input
                      id="gallery-quote-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="gallery-quote-phone" className="text-xs font-medium text-foreground">
                      Phone <span className="text-muted-foreground">(optional)</span>
                    </Label>
                    <Input
                      id="gallery-quote-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className={fieldClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="gallery-quote-vehicle" className="text-xs font-medium text-foreground">
                      Vehicle
                    </Label>
                    <Input
                      id="gallery-quote-vehicle"
                      name="vehicle"
                      required
                      placeholder="Year, make, and model"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="gallery-quote-service" className="text-xs font-medium text-foreground">
                      Service
                    </Label>
                    <select
                      id="gallery-quote-service"
                      name="service"
                      required
                      defaultValue={prefill.service}
                      key={prefill.service}
                      className={`${fieldClass} w-full px-3`}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="gallery-quote-location" className="text-xs font-medium text-foreground">
                      Town or ZIP code
                    </Label>
                    <Input
                      id="gallery-quote-location"
                      name="location"
                      required
                      placeholder="Northern New Jersey"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="gallery-quote-details" className="text-xs font-medium text-foreground">
                    Details <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Textarea
                    id="gallery-quote-details"
                    name="details"
                    rows={4}
                    defaultValue={prefill.details}
                    key={prefill.details}
                    className="min-h-24 border-white/10 bg-background text-foreground rounded-[var(--radius-md)]"
                  />
                </div>

                <div aria-live="polite" className="text-sm text-muted-foreground">
                  {status === "sending" ? "Sending your request..." : ""}
                </div>

                <Button
                  type="submit"
                  disabled={status === "sending"}
                  className="h-10 w-full rounded-[var(--radius-md)] px-5 font-medium whitespace-nowrap shrink-0 transition-colors sm:w-auto"
                >
                  {status === "sending" ? "Sending..." : "Request My Free Quote"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
