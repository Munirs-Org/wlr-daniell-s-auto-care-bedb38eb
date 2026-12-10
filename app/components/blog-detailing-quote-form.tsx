"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

export default function BlogDetailingQuoteForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("service") || params.get("model");
    const subject = params.get("subject") || params.get("order");
    if (item && SERVICES.includes(item)) setService(item);
    if (subject) setDetails(subject);
  }, []);

  function validate() {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!phone.trim()) next.phone = "Please enter a phone number.";
    if (!service) next.service = "Please choose a service.";
    if (!location.trim()) next.location = "Please enter your location.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    if (!validate()) {
      nameRef.current?.focus();
      return;
    }
    setStatus("sending");
    try {
      await new Promise((r) => setTimeout(r, 600));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const fieldClass =
    "h-10 border-white/10 bg-background text-foreground rounded-[var(--radius-md)]";

  return (
    <section
      id="quote-request"
      aria-labelledby="quote-request-heading"
      className="wlr-bg-editorial-rules bg-background py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl rounded-[var(--radius-lg)] border border-white/10 bg-card p-6 md:p-10">
          <h2 id="quote-request-heading" className="text-3xl font-bold text-white">
            Request a Detailing Quote
          </h2>
          <p className="mt-2 text-base font-normal leading-relaxed text-muted-foreground">
            Tell us about your vehicle, service location, and the work you need.
          </p>

          {status === "sent" ? (
            <p role="status" aria-live="polite" className="mt-6 text-base text-white">
              Thank you. Your quote request has been received and we will follow up shortly.
            </p>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4" aria-busy={status === "sending"}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="blog-quote-name" className="text-xs font-medium text-foreground">
                    Name
                  </Label>
                  <Input
                    id="blog-quote-name"
                    ref={nameRef}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={fieldClass}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "blog-quote-name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="blog-quote-name-error" className="text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="blog-quote-phone" className="text-xs font-medium text-foreground">
                    Phone
                  </Label>
                  <Input
                    id="blog-quote-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={fieldClass}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "blog-quote-phone-error" : undefined}
                  />
                  {errors.phone && (
                    <p id="blog-quote-phone-error" className="text-xs text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="blog-quote-service" className="text-xs font-medium text-foreground">
                    Service
                  </Label>
                  <Select value={service} onValueChange={setService}>
                    <SelectTrigger
                      id="blog-quote-service"
                      className={fieldClass + " w-full"}
                      aria-invalid={!!errors.service}
                    >
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.service && (
                    <p className="text-xs text-red-400">{errors.service}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="blog-quote-location" className="text-xs font-medium text-foreground">
                    Location
                  </Label>
                  <Input
                    id="blog-quote-location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Town or ZIP code"
                    className={fieldClass}
                    aria-invalid={!!errors.location}
                    aria-describedby={errors.location ? "blog-quote-location-error" : undefined}
                  />
                  {errors.location && (
                    <p id="blog-quote-location-error" className="text-xs text-red-400">
                      {errors.location}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="blog-quote-details" className="text-xs font-medium text-foreground">
                  Service Details
                </Label>
                <Textarea
                  id="blog-quote-details"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={4}
                  className="border-white/10 bg-background text-foreground rounded-[var(--radius-md)]"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-[var(--radius-md)] px-5 h-10 font-medium whitespace-nowrap shrink-0"
                >
                  {status === "sending" ? "Sending..." : "Request a Quote"}
                </Button>
                <Link
                  href="/contact"
                  className="inline-flex h-10 items-center rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-foreground whitespace-nowrap shrink-0 transition-colors hover:bg-muted"
                >
                  Contact Us
                </Link>
              </div>
              {status === "error" && (
                <p role="alert" className="text-sm text-red-400">
                  Something went wrong. Please try again or call us directly.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
