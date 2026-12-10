// components/templates/ServiceAreaTemplate.tsx
// Dedicated layout component for Service Area geo-location landing pages.
import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export interface ServiceAreaServiceOfferItem {
  title: string;
  slug: string;
  href: string;
  excerpt?: string;
  featuredImageUrl?: string | null;
}

export interface ServiceAreaData {
  id?: string;
  title: string;
  slug: string;
  category?: string | null;
  tags?: string[];
  featuredImageUrl?: string | null;
  content?: Record<string, unknown>;
  overview?: string[];
  features?: Array<{ title: string; description: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  phone?: string;
  availableServices?: ServiceAreaServiceOfferItem[];
  relatedLinks?: Array<{ label: string; href: string; kind?: string }>;
  hero?: { headline?: string; subheadline?: string; ctaText?: string; ctaLink?: string };
  cta?: { headline?: string; description?: string; buttonText?: string; buttonLink?: string };
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  [key: string]: unknown;
}

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const content = (data.content && typeof data.content === "object" ? data.content : {}) as Record<string, unknown>;
  const rawHero = (data.hero ?? content.hero ?? {}) as { headline?: string; subheadline?: string; ctaText?: string; ctaLink?: string };
  const hero = {
    headline: rawHero.headline || `Services in ${data.title}`,
    subheadline: rawHero.subheadline || (typeof content.excerpt === "string" ? content.excerpt : "") || data.seoMetadata?.metaDescription || "",
    ctaText: rawHero.ctaText || "Request a Quote",
    ctaLink: rawHero.ctaLink || "/contact",
  };
  const availableServices = (
    Array.isArray(data.availableServices)
      ? data.availableServices
      : Array.isArray(content.availableServices)
        ? content.availableServices
        : []
  ) as ServiceAreaServiceOfferItem[];
  const overview = (
    Array.isArray(data.overview) ? data.overview : Array.isArray(content.overview) ? content.overview : []
  ).filter((p): p is string => typeof p === "string" && p.trim().length > 0);
  const features = (
    Array.isArray(data.features) ? data.features : Array.isArray(content.features) ? content.features : []
  ) as Array<{ title: string; description: string }>;
  const faqs = (
    Array.isArray(data.faqs) ? data.faqs : Array.isArray(content.faqs) ? content.faqs : []
  ) as Array<{ question: string; answer: string }>;
  const cta = (data.cta ?? content.cta) as { headline?: string; description?: string; buttonText?: string; buttonLink?: string } | undefined;
  const phone =
    typeof data.phone === "string" && data.phone.trim()
      ? data.phone.trim()
      : typeof content.phone === "string" && content.phone.trim()
        ? content.phone.trim()
        : "";
  const safeImg =
    data.featuredImageUrl && !data.featuredImageUrl.startsWith("/api/sites/")
      ? data.featuredImageUrl
      : typeof content.featuredImageUrl === "string" && !content.featuredImageUrl.startsWith("/api/sites/")
        ? content.featuredImageUrl
        : null;
  const firstH2 = data.seoMetadata?.firstH2 || `Why Choose Us in ${data.title}`;
  const snapshotHtml = "";

  return (
    <div className="flex-1 min-h-screen bg-background text-foreground flex flex-col">
      {/* 1. Local Area Hero */}
      <section className="relative py-16 sm:py-20 px-6 sm:px-12 bg-card/50 border-b border-border">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
              <span>/</span>
              <Link href="/service-areas" className="hover:text-foreground transition-colors">Service Areas</Link>
              <span>/</span>
              <span className="text-primary font-semibold">{data.title}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance leading-[1.1]">
              {hero.headline}
            </h1>
            {hero.subheadline ? (
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                {hero.subheadline}
              </p>
            ) : null}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote={data.title}
                data-quote-mode="quote"
                className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-opacity bg-primary text-primary-foreground hover:opacity-90 h-11 px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {hero.ctaText || "Request a Quote"}
              </button>
              {phone ? (
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border border-border bg-background text-foreground hover:border-primary h-11 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Call {phone}
                </a>
              ) : (
                <Link
                  href={hero.ctaLink || "/contact"}
                  className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border border-border bg-background text-foreground hover:border-primary h-11 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Contact Studio
                </Link>
              )}
            </div>
          </div>
          {safeImg ? (
            <div className="lg:col-span-5 w-full aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-xl bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={safeImg} alt={data.title} loading="eager" decoding="sync" className="w-full h-full object-cover" />
            </div>
          ) : null}
        </div>
      </section>

      {/* 2. Services Offered Specifically in This Area */}
      {availableServices.length > 0 ? (
        <section className="py-16 sm:py-20 px-6 sm:px-12 border-b border-border/60">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">Local Coverage Matrix</span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                  Services We Offer in {data.title}
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Select any service below to explore localized specifications for {data.title} or request a quote.
                </p>
              </div>
              <Link href="/services" className="text-sm font-semibold text-primary hover:underline whitespace-nowrap shrink-0">
                View All Services →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableServices.map((svc) => (
                <article
                  key={svc.slug}
                  className="relative group rounded-xl border border-border bg-card overflow-hidden hover:border-primary transition-colors flex flex-col"
                >
                  {svc.featuredImageUrl ? (
                    <div className="aspect-video overflow-hidden bg-muted">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={svc.featuredImageUrl}
                        alt={svc.title}
                        loading="eager"
                        decoding="sync"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ) : null}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-foreground text-balance group-hover:text-primary transition-colors">
                        <Link href={svc.href} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm">
                          {svc.title}
                        </Link>
                      </h3>
                      {svc.excerpt ? (
                        <p className="text-sm text-muted-foreground line-clamp-2">{svc.excerpt}</p>
                      ) : null}
                    </div>
                    <div className="relative z-10 pt-3 border-t border-border/60 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-primary">Explore in {data.title.split(",")[0]} →</span>
                      <button
                        type="button"
                        data-open-quote={`${svc.title} (${data.title})`}
                        data-quote-mode="quote"
                        className="inline-flex h-8 items-center justify-center rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground whitespace-nowrap shrink-0 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        Request Quote
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 3. Local Standards & Overview 2-Column Split */}
      {overview.length > 0 || features.length > 0 ? (
        <section className="py-16 sm:py-20 px-6 sm:px-12 bg-card/30 border-b border-border/60">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">{firstH2}</h2>
              <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
                {overview.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
            {features.length > 0 ? (
              <div className="lg:col-span-5 rounded-xl border border-border bg-card p-6 space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Local Coverage Highlights</h3>
                <ul className="space-y-3.5">
                  {features.slice(0, 4).map((f, idx) => (
                    <li key={idx} className="space-y-1 border-b border-border/50 last:border-b-0 pb-3 last:pb-0">
                      <p className="text-sm font-semibold text-foreground">{f.title}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {snapshotHtml ? <div className="sr-only" aria-hidden="true" data-snapshot-loaded="true" /> : null}

      {/* 4. Local FAQs */}
      {faqs.length > 0 ? (
        <section className="py-16 sm:py-20 px-6 sm:px-12 border-b border-border/60">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                {data.title} Frequently Asked Questions
              </h2>
              <p className="text-sm text-muted-foreground">Scheduling, preparation, and service expectations in {data.title}.</p>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {faqs.map((faq, idx) => (
                <details key={idx} className="group py-5" open={idx === 0}>
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-base font-semibold text-foreground text-balance">
                    <span>{faq.question}</span>
                    <span className="text-primary text-lg leading-none shrink-0">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 5. Other Service Areas */}
      <section className="py-16 px-6 sm:px-12 bg-card/30 border-b border-border/60">
        <div className="max-w-6xl mx-auto space-y-8">
          <h2 className="text-2xl font-bold tracking-tight">Nearby Service Areas</h2>
          <DynamicPostFeed postTypeSlug="service-areas" contextual={{ currentSlug: data.slug, tags: data.tags ?? [] }} limit={3} />
        </div>
      </section>

      {/* 6. High-Contrast Closing CTA */}
      <section className="py-16 sm:py-20 px-6 sm:px-12 bg-primary text-primary-foreground text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-balance">
            {cta?.headline || `Book Service in ${data.title}`}
          </h2>
          {cta?.description ? <p className="opacity-85 max-w-xl mx-auto text-base">{cta.description}</p> : null}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote={data.title}
              data-quote-mode="quote"
              className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-opacity bg-background text-foreground hover:opacity-90 h-11 px-7 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
            >
              {cta?.buttonText || "Request a Quote"}
            </button>
            <Link
              href={cta?.buttonLink || "/contact"}
              className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border border-current/40 hover:bg-black/10 h-11 px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
