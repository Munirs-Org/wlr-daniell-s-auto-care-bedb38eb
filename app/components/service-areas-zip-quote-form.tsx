"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function ServiceAreasZipQuoteForm() {
  const [zip, setZip] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefill = params.get("zip") ?? params.get("item") ?? params.get("service");
    if (prefill) setZip(prefill);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = zip.trim();
    if (!/^[0-9]{5}$/.test(trimmed)) {
      setError("Please enter a valid 5-digit ZIP code.");
      setSubmitted(false);
      inputRef.current?.focus();
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <section
      id="location-quote"
      aria-labelledby="location-quote-heading"
      className="wlr-bg-editorial-rules bg-[var(--surface)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[var(--radius-lg)] border border-white/10 bg-card p-8 md:p-12">
          <div className="grid items-start gap-8 md:grid-cols-[1fr_1.5fr] max-md:grid-cols-1 max-md:gap-6">
            <div>
              <p className="text-sm font-semibold text-[var(--primary)]">Service Areas</p>
              <h2
                id="location-quote-heading"
                className="mt-2 text-3xl font-bold text-white"
              >
                Request a Quote for Your ZIP
              </h2>
              <p className="mt-4 max-w-[65ch] text-base text-[var(--muted-foreground)]">
                Enter your ZIP code to start a quote. We&apos;ll confirm whether we
                can provide your requested service on-site.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-2">
                <Label
                  htmlFor="quote-zip"
                  className="text-xs font-medium text-foreground"
                >
                  ZIP Code
                </Label>
                <Input
                  ref={inputRef}
                  id="quote-zip"
                  name="zip"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  placeholder="e.g. 07920"
                  value={zip}
                  onChange={(event) => {
                    setZip(event.target.value);
                    if (error) setError("");
                    if (submitted) setSubmitted(false);
                  }}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "quote-zip-error" : undefined}
                  className="h-10 rounded-[var(--radius-md)] border-white/10 bg-background text-foreground focus-visible:ring-2"
                />
                <p aria-live="polite" className="min-h-[1.25rem] text-sm">
                  {error ? (
                    <span id="quote-zip-error" className="text-red-400">
                      {error}
                    </span>
                  ) : submitted ? (
                    <span className="text-emerald-400">
                      Thanks! Your ZIP ({zip.trim()}) is saved. Our team will
                      confirm on-site availability and follow up with your quote.
                    </span>
                  ) : null}
                </p>
              </div>
              <Button
                type="submit"
                className="h-10 w-full whitespace-nowrap rounded-[var(--radius-md)] px-5 font-medium focus-visible:ring-2 md:w-auto"
              >
                Request a Quote
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
