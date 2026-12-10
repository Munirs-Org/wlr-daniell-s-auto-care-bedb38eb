import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Droplets, ShieldCheck, Sparkles, ArrowRight, MapPin, CheckCircle2, Phone } from "lucide-react";

export interface ServiceData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: Array<{ label?: string; href?: string }>;
  parentService?: { label?: string; href?: string } | string;
  parentArea?: { label?: string; href?: string } | string;
  content?: Record<string, unknown>;
  hero?: Record<string, unknown>;
  sections?: ServiceSection[];
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  faqs?: Array<{ question?: string; answer?: string }>;
  cta?: Record<string, unknown>;
  [key: string]: unknown;
}

interface ServiceSection {
  id?: string;
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: Array<{ value?: string; label?: string }>;
  table?: { headers?: string[]; rows?: string[][] };
  layoutHint?: string;
}

interface StatItem {
  value?: string;
  label?: string;
}

function safeImage(src?: string): string | null {
  if (!src || typeof src !== "string") return null;
  if (src.includes("/api/sites/") || src.includes("localhost")) return null;
  return src;
}

function linkHref(v: unknown): string | null {
  if (typeof v === "string" && v.startsWith("/")) return v;
  if (v && typeof v === "object" && typeof (v as { href?: unknown }).href === "string") {
    return (v as { href: string }).href;
  }
  return null;
}

function linkLabel(v: unknown): string | null {
  if (typeof v === "string") return v;
  if (v && typeof v === "object" && typeof (v as { label?: unknown }).label === "string") {
    return (v as { label: string }).label;
  }
  return null;
}

export function ServiceTemplate({ data }: { data: ServiceData }) {
  const content = ((data as unknown as { content?: Record<string, unknown> }).content || {}) as Record<string, unknown>;
  const hero = (data.hero ?? content.hero ?? {}) as Record<string, unknown>;
  const rawSections = Array.isArray(data.sections) && data.sections.length > 0 ? data.sections : (Array.isArray(content.sections) ? content.sections : []);
  const overview = Array.isArray(data.overview) ? data.overview : (Array.isArray(content.overview) ? content.overview : []);
  const features = Array.isArray(data.features) ? data.features : (Array.isArray(content.features) ? content.features : []);
  const processSteps = Array.isArray((data.process as { steps?: unknown[] })?.steps)
    ? ((data.process as { steps: unknown[] }).steps)
    : (Array.isArray((content.process as { steps?: unknown[] })?.steps) ? ((content.process as { steps: unknown[] }).steps) : []);
  const faqs = Array.isArray(data.faqs) ? data.faqs : (Array.isArray(content.faqs) ? content.faqs : []);
  const cta = (data.cta ?? content.cta ?? {}) as Record<string, unknown>;

  // Synthesize sections from legacy drafts
  const sections: ServiceSection[] =
    rawSections.length > 0
      ? (rawSections as ServiceSection[])
      : [
          ...(overview.length > 0
            ? [{ id: "overview", eyebrow: "The Service", heading: "Overview", paragraphs: overview.filter((p): p is string => typeof p === "string") }]
            : []),
          ...(features.length > 0
            ? [
                {
                  id: "capabilities",
                  eyebrow: "Capabilities",
                  heading: "What This Service Delivers",
                  bullets: features
                    .map((f) => (f && typeof f.title === "string" ? `${f.title}${f.description ? " — " + f.description : ""}` : ""))
                    .filter((b): b is string => b.length > 0),
                },
              ]
            : []),
          ...(processSteps.length > 0
            ? [
                {
                  id: "process",
                  eyebrow: "Method",
                  heading: "Step by Step",
                  bullets: processSteps
                    .map((s) => {
                      const step = s as { stepNumber?: number; title?: string; description?: string };
                      return typeof step.title === "string" ? `${step.stepNumber ?? ""}. ${step.title}${step.description ? " — " + step.description : ""}` : "";
                    })
                    .filter((b): b is string => b.length > 0),
                },
              ]
            : []),
        ];

  const heroHeadline = typeof hero.headline === "string" ? hero.headline : (data.title ?? "Service");
  const heroSub = typeof hero.subheadline === "string" ? hero.subheadline : "";
  const heroCtaText = typeof hero.ctaText === "string" ? hero.ctaText : "Get a Free Quote";
  const heroCtaLink = typeof hero.ctaLink === "string" && hero.ctaLink.startsWith("/") ? hero.ctaLink : "/contact";
  const heroImage = safeImage(data.featuredImageUrl);

  const ctaHeadline = typeof cta.headline === "string" ? cta.headline : "Ready to Book Your Detail?";
  const ctaDescription = typeof cta.description === "string" ? cta.description : "";
  const ctaButtonText = typeof cta.buttonText === "string" ? cta.buttonText : "Request a Quote";
  const ctaButtonLink = typeof cta.buttonLink === "string" && cta.buttonLink.startsWith("/") ? cta.buttonLink : "/contact";

  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];
  const tags = Array.isArray(data.tags) ? data.tags.filter((t): t is string => typeof t === "string") : [];

  const heroStats: StatItem[] = [
    { value: "100%", label: "Mobile — we come to you" },
    { value: "5-Star", label: "Rated across Northern NJ" },
    { value: "Pro-Grade", label: "Products & certified methods" },
  ];

  const parentServiceHref = linkHref(data.parentService);
  const parentServiceLabel = linkLabel(data.parentService);
  const parentAreaHref = linkHref(data.parentArea);
  const parentAreaLabel = linkLabel(data.parentArea);

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* ============ SPLIT HERO ============ */}
      <section className="wlr-bg-editorial-rules relative w-full border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6 pt-12 pb-10 md:pt-16">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              {(data.category || tags.length > 0) && (
                <p className="mb-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                  {data.category ?? tags[0]}
                </p>
              )}
              <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">{heroHeadline}</h1>
              {heroSub && <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)] md:text-lg">{heroSub}</p>}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={heroCtaLink}
                  className="inline-flex items-center gap-2 bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
                >
                  {heroCtaText}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  data-open-quote={data.title ?? ""}
                  className="inline-flex items-center gap-2 border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Quick Inquiry
                </button>
              </div>
            </div>
            <div className="relative">
              {heroImage ? (
                <img
                  src={heroImage}
                  alt={`${heroHeadline} — Daniell's Auto Care mobile detailing in Northern New Jersey`}
                  loading="eager"
                  decoding="sync"
                  className="h-64 w-full border border-[var(--border)] object-cover md:h-80"
                />
              ) : (
                <div className="flex h-64 w-full items-center justify-center border border-[var(--border)] bg-[var(--surface)] md:h-80">
                  <Droplets className="h-12 w-12 text-[var(--primary)]" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>

          {/* Outcome stats row */}
          <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3">
            {heroStats.map((stat, i) => (
              <div key={i} className="bg-[var(--surface)] px-6 py-5">
                <p className="text-2xl font-bold text-[var(--primary)]">{typeof stat.value === "string" ? stat.value : ""}</p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">{typeof stat.label === "string" ? stat.label : ""}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LONG-FORM SECTIONS ============ */}
      {sections.length > 0 && (
        <section className="w-full border-b border-[var(--border)]">
          <div className="mx-auto max-w-6xl space-y-16 px-6 py-16">
            {sections.map((section, sIdx) => {
              const heading = typeof section.heading === "string" ? section.heading : "";
              const eyebrow = typeof section.eyebrow === "string" ? section.eyebrow : "";
              const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
              const bullets = Array.isArray(section.bullets) ? section.bullets : [];
              const stats = Array.isArray(section.stats) ? section.stats : [];
              const tableHeaders = section.table?.headers ?? [];
              const tableRows = section.table?.rows ?? [];
              const isBento = section.layoutHint === "bento" || section.layoutHint === "grid";

              return (
                <article key={section.id ?? sIdx} id={section.id} className="scroll-mt-24">
                  {eyebrow && (
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">{eyebrow}</p>
                  )}
                  <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{heading}</h2>

                  {paragraphs.length > 0 && (
                    <div className="mt-5 max-w-3xl space-y-4">
                      {paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="leading-relaxed text-[var(--muted-foreground)]">
                          {p}
                        </p>
                      ))}
                    </div>
                  )}

                  {stats.length > 0 && (
                    <div className="mt-8 grid gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
                      {stats.map((stat, stIdx) => (
                        <div key={stIdx} className="bg-[var(--surface)] px-6 py-5">
                          <p className="text-xl font-bold text-[var(--primary)]">{typeof stat.value === "string" ? stat.value : ""}</p>
                          <p className="mt-1 text-sm text-[var(--muted-foreground)]">{typeof stat.label === "string" ? stat.label : ""}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {bullets.length > 0 && isBento && (
                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {bullets.map((b, bIdx) => (
                        <div key={bIdx} className="border border-[var(--border)] bg-[var(--surface)] p-5">
                          <CheckCircle2 className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                          <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]">{b}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {bullets.length > 0 && !isBento && (
                    <ul className="mt-6 max-w-3xl space-y-3">
                      {bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {tableHeaders.length > 0 && tableRows.length > 0 && (
                    <div className="mt-8 overflow-x-auto border border-[var(--border)]">
                      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="bg-[var(--surface-alt)]">
                            {tableHeaders.map((h, hIdx) => (
                              <th key={hIdx} scope="col" className="border-b border-[var(--border)] px-4 py-3 font-semibold text-[var(--foreground)]">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row, rIdx) => (
                            <tr key={rIdx} className="border-b border-[var(--border)] last:border-b-0">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-3 text-[var(--muted-foreground)]">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ============ FAQ ============ */}
      {faqs.length > 0 && (
        <section className="w-full border-b border-[var(--border)]">
          <div className="mx-auto max-w-4xl px-6 py-16">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Buyer Questions, Answered</h2>
            <p className="mt-3 max-w-2xl text-[var(--muted-foreground)]">
              Straight answers from Daniell&apos;s Auto Care before you book your mobile detail.
            </p>
            <div className="mt-8 divide-y divide-[var(--border)] border border-[var(--border)]">
              {faqs.map((faq, fIdx) => (
                <details key={fIdx} className="group bg-[var(--surface)]">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--primary)]">
                    {typeof faq.question === "string" ? faq.question : ""}
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--primary)] transition-transform group-open:rotate-90" aria-hidden="true" />
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {typeof faq.answer === "string" ? faq.answer : ""}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ CONTEXTUAL LINKS ============ */}
      {(relatedLinks.length > 0 || availableServices.length > 0 || parentServiceHref || parentAreaHref) && (
        <section className="w-full border-b border-[var(--border)]">
          <div className="mx-auto max-w-6xl space-y-8 px-6 py-12">
            {parentServiceHref && parentServiceLabel && (
              <p className="text-sm text-[var(--muted-foreground)]">
                Part of{" "}
                <Link href={parentServiceHref} className="font-semibold text-[var(--primary)] hover:underline">
                  {parentServiceLabel}
                </Link>
              </p>
            )}
            {parentAreaHref && parentAreaLabel && (
              <p className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
                <MapPin className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                Serving{" "}
                <Link href={parentAreaHref} className="font-semibold text-[var(--primary)] hover:underline">
                  {parentAreaLabel}
                </Link>
              </p>
            )}
            {relatedLinks.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">Keep Exploring</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {relatedLinks.map((l, lIdx) => {
                    const href = linkHref(l);
                    const label = linkLabel(l);
                    if (!href || !label) return null;
                    return (
                      <Link
                        key={lIdx}
                        href={href}
                        className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                      >
                        {label}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
            {availableServices.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">Also Available</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {availableServices.map((s, sIdx) => {
                    const href = linkHref(s);
                    const label = linkLabel(s);
                    if (!href || !label) return null;
                    return (
                      <Link
                        key={sIdx}
                        href={href}
                        className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                        {label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ============ RELATED SERVICES FEED ============ */}
      <section className="w-full border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Related Services</h2>
          <p className="mt-3 max-w-2xl text-[var(--muted-foreground)]">
            Pair this service with other detailing work from Daniell&apos;s Auto Care.
          </p>
          <div className="mt-8">
            <DynamicPostFeed postTypeSlug="services" contextual={{ currentSlug: data.slug, tags }} limit={3} />
          </div>
        </div>
      </section>

      {/* ============ CONVERSION BAND ============ */}
      <section className="w-full bg-[var(--surface-alt)] text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{ctaHeadline}</h2>
          {ctaDescription && <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-neutral-200">{ctaDescription}</p>}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={ctaButtonLink}
              className="inline-flex items-center gap-2 bg-[var(--primary)] px-8 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
            >
              {ctaButtonText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              data-open-quote={data.title ?? ""}
              className="inline-flex items-center gap-2 border border-neutral-500 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Quick Inquiry
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceTemplate;
