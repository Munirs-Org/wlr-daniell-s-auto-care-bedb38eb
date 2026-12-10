import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Droplets, ShieldCheck, Sparkles, Gauge, ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";

export interface ServiceStat {
  value: string;
  label: string;
}

export interface ServiceTable {
  headers?: string[];
  rows?: string[][];
}

export interface ServiceSection {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: ServiceStat[];
  table?: ServiceTable;
  layoutHint?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceHero {
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface ServiceCta {
  headline?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

export interface ServiceFeature {
  title?: string;
  description?: string;
}

export interface ProcessStep {
  stepNumber?: number;
  title?: string;
  description?: string;
}

export interface ServiceData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  hero?: ServiceHero;
  sections?: ServiceSection[];
  overview?: string[];
  features?: ServiceFeature[];
  process?: { steps?: ProcessStep[] };
  faqs?: ServiceFaq[];
  cta?: ServiceCta;
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: string[];
  parentService?: { title?: string; href?: string } | string;
  parentArea?: { title?: string; href?: string } | string;
  content?: Record<string, unknown>;
}

function safeImage(url: string | undefined): string | null {
  if (!url) return null;
  if (url.includes("/api/sites/")) return null;
  if (url.includes("localhost")) return null;
  return url;
}

function normalizeParentLink(parent: { title?: string; href?: string } | string | undefined): { label: string; href: string } | null {
  if (!parent) return null;
  if (typeof parent === "string") {
    if (!parent.trim()) return null;
    return { label: parent, href: "/services" };
  }
  const label = parent.title ?? "";
  if (!label.trim()) return null;
  return { label, href: parent.href && parent.href.trim() ? parent.href : "/services" };
}

export function ServiceTemplate({ data }: { data: ServiceData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero = data.hero ?? content.hero ?? {};
  const sections = Array.isArray(data.sections) && data.sections.length > 0 ? data.sections : (Array.isArray(content.sections) ? content.sections : []);
  const overview = Array.isArray(data.overview) ? data.overview : (Array.isArray(content.overview) ? content.overview : []);
  const features = Array.isArray(data.features) ? data.features : (Array.isArray(content.features) ? content.features : []);
  const faqs = Array.isArray(data.faqs) ? data.faqs : (Array.isArray(content.faqs) ? content.faqs : []);
  const cta = data.cta ?? content.cta ?? {};

  const heroHeadline: string = typeof hero.headline === "string" && hero.headline.trim() ? hero.headline : (data.title ?? "Mobile Auto Detailing");
  const heroSub: string = typeof hero.subheadline === "string" ? hero.subheadline : "";
  const heroCtaText: string = typeof hero.ctaText === "string" && hero.ctaText.trim() ? hero.ctaText : "Get My Free Quote";
  const heroCtaLink: string = typeof hero.ctaLink === "string" && hero.ctaLink.trim() ? hero.ctaLink : "/contact";
  const heroImage: string | null = safeImage(data.featuredImageUrl);

  const tags: string[] = Array.isArray(data.tags) ? data.tags : [];
  const seoMeta = data.seoMetadata ?? {};

  // Backward-compatible synthesis from overview + features + process steps
  const typedSections: ServiceSection[] = Array.isArray(sections) && sections.length > 0
    ? (sections as ServiceSection[])
    : (() => {
        const synthesized: ServiceSection[] = [];
        if (overview.length > 0) {
          synthesized.push({
            id: "overview",
            eyebrow: "Overview",
            heading: seoMeta.firstH2 ?? `Why ${data.title ?? "This Service"} Matters`,
            paragraphs: overview.filter((p): p is string => typeof p === "string"),
          });
        }
        if (features.length > 0) {
          synthesized.push({
            id: "capabilities",
            eyebrow: "Capabilities",
            heading: "What We Deliver, Panel by Panel",
            bullets: features
              .map((f: ServiceFeature) => (f?.title ? `${f.title}${f.description ? ` — ${f.description}` : ""}` : ""))
              .filter((b: string) => b.length > 0),
          });
        }
        const steps: ProcessStep[] = Array.isArray(data.process?.steps) ? (data.process?.steps as ProcessStep[]) : [];
        if (steps.length > 0) {
          synthesized.push({
            id: "process",
            eyebrow: "The Method",
            heading: "Our Shop-Quality Method, Brought to Your Driveway",
            bullets: steps.map((s: ProcessStep) => `${s.stepNumber ?? ""}${s.title ? `. ${s.title}` : ""}${s.description ? ` — ${s.description}` : ""}`),
          });
        }
        return synthesized;
      })();

  const typedFaqs: ServiceFaq[] = faqs
    .filter((f): f is ServiceFaq => Boolean(f && typeof f.question === "string" && typeof f.answer === "string"))
    .slice(0, 12);

  const ctaHeadline: string = typeof cta.headline === "string" && cta.headline.trim() ? cta.headline : "Ready to Book Your Detail?";
  const ctaDescription: string = typeof cta.description === "string" ? cta.description : "Tell us about your vehicle and we'll bring the full Daniell's Auto Care treatment to your driveway anywhere in Northern New Jersey.";
  const ctaButtonText: string = typeof cta.buttonText === "string" && cta.buttonText.trim() ? cta.buttonText : "Request a Free Quote";
  const ctaButtonLink: string = typeof cta.buttonLink === "string" && cta.buttonLink.trim() ? cta.buttonLink : "/contact";

  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];
  const parentServiceLink = normalizeParentLink(data.parentService);
  const parentAreaLink = normalizeParentLink(data.parentArea);

  const heroStats: ServiceStat[] = [
    { value: "100%", label: "Mobile — we come to you" },
    { value: "5-Star", label: "Rated across Northern NJ" },
    { value: "Pro-Grade", label: "Ceramics, PPF & correction" },
  ];

  const capabilityIcons = [Droplets, ShieldCheck, Sparkles, Gauge];

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* ============ SPLIT HERO ============ */}
      <section className="wlr-bg-editorial-rules relative border-b border-[var(--border)]">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10 pt-10 md:pt-14 pb-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              {data.category ? (
                <p className="mb-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                  {data.category}
                </p>
              ) : null}
              <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-white">
                {heroHeadline}
              </h1>
              {heroSub ? (
                <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-[var(--muted-foreground)]">
                  {heroSub}
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={heroCtaLink || "/contact"}
                  data-open-quote={data.title}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  {heroCtaText}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  data-open-quote={data.title}
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[var(--primary)]"
                >
                  <Phone className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  Quick Inquiry
                </Link>
              </div>
              {tags.length > 0 ? (
                <div className="mt-6 flex flex-wrap gap-2">
                  {tags.slice(0, 5).map((tag: string, i: number) => (
                    <span key={`${tag}-${i}`} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--muted-foreground)]">
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="relative">
              {heroImage ? (
                <img
                  src={heroImage}
                  alt={`${heroHeadline} — Daniell's Auto Care mobile detailing in Northern New Jersey`}
                  loading="eager"
                  decoding="sync"
                  className="h-64 md:h-80 lg:h-[26rem] w-full rounded-lg border border-[var(--border)] object-cover"
                />
              ) : (
                <div className="flex h-64 md:h-80 lg:h-[26rem] w-full items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                  <Droplets className="h-16 w-16 text-[var(--primary)]" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>

          {/* Outcome stats row */}
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3">
            {heroStats.map((stat: ServiceStat, i: number) => (
              <div key={`hero-stat-${i}`} className="bg-[var(--surface)] px-6 py-5">
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CAPABILITY BENTO GRID ============ */}
      {features.length > 0 && typedSections.length > 0 ? (
        <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-16">
            <div className="grid gap-6 md:grid-cols-2">
              {features.slice(0, 4).map((feature: ServiceFeature, i: number) => {
                const Icon = capabilityIcons[i % capabilityIcons.length];
                const fTitle: string = typeof feature?.title === "string" ? feature.title : "";
                const fDesc: string = typeof feature?.description === "string" ? feature.description : "";
                if (!fTitle && !fDesc) return null;
                return (
                  <div
                    key={`bento-${i}`}
                    className={`rounded-lg border border-[var(--border)] bg-[var(--surface)] p-7 ${i === 0 ? "md:col-span-2 bg-[var(--surface-alt)]" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[var(--primary)] text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h2 className="text-lg font-semibold text-white">{fTitle}</h2>
                    </div>
                    {fDesc ? (
                      <p className="mt-4 text-sm leading-relaxed text-[var(--muted-foreground)]">{fDesc}</p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* ============ LONG-FORM SEO CHAPTERS ============ */}
      {typedSections.map((section: ServiceSection, sIndex: number) => {
        const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
        const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
        const stats: ServiceStat[] = Array.isArray(section.stats) ? section.stats : [];
        const tableHeaders: string[] = Array.isArray(section.table?.headers) ? (section.table?.headers as string[]) : [];
        const tableRows: string[][] = Array.isArray(section.table?.rows) ? (section.table?.rows as string[][]) : [];
        const hasTable = tableHeaders.length > 0 || tableRows.length > 0;
        const heading: string = typeof section.heading === "string" ? section.heading : "";

        return (
          <section
            key={section.id ?? `section-${sIndex}`}
            id={section.id}
            className="wlr-bg-editorial-rules border-b border-[var(--border)]"
          >
            <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-16">
              <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
                <div>
                  {section.eyebrow ? (
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
                      {section.eyebrow}
                    </p>
                  ) : null}
                  <h2 className="text-2xl md:text-3xl font-semibold leading-tight tracking-tight text-white">
                    {heading}
                  </h2>
                  {stats.length > 0 ? (
                    <div className="mt-8 space-y-4">
                      {stats.map((stat: ServiceStat, i: number) => (
                        <div key={`stat-${sIndex}-${i}`} className="border-l-2 border-[var(--primary)] pl-4">
                          <p className="text-xl font-semibold text-white">{stat.value}</p>
                          <p className="text-sm text-[var(--muted-foreground)]">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div>
                  {paragraphs.map((para: string, pIndex: number) => (
                    <p key={`para-${sIndex}-${pIndex}`} className="mb-4 text-base leading-relaxed text-[var(--muted-foreground)]">
                      {para}
                    </p>
                  ))}
                  {bullets.length > 0 ? (
                    <ul className="mt-6 space-y-3">
                      {bullets.map((bullet: string, bIndex: number) => (
                        <li key={`bullet-${sIndex}-${bIndex}`} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                          <span className="text-sm leading-relaxed text-neutral-200">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {hasTable ? (
                    <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)]">
                      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                        {tableHeaders.length > 0 ? (
                          <thead>
                            <tr className="bg-[var(--surface-alt)]">
                              {tableHeaders.map((header: string, hIndex: number) => (
                                <th key={`th-${sIndex}-${hIndex}`} className="border-b border-[var(--border)] px-4 py-3 font-semibold text-white">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                        ) : null}
                        {tableRows.length > 0 ? (
                          <tbody>
                            {tableRows.map((row: string[], rIndex: number) => (
                              <tr key={`tr-${sIndex}-${rIndex}`} className="border-b border-[var(--border)] last:border-b-0">
                                {row.map((cell: string, cIndex: number) => (
                                  <td key={`td-${sIndex}-${rIndex}-${cIndex}`} className="px-4 py-3 text-[var(--muted-foreground)]">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        ) : null}
                      </table>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ============ CONTEXTUAL LINKS ============ */}
      {(parentServiceLink || parentAreaLink || relatedLinks.length > 0 || availableServices.length > 0) ? (
        <section className="border-b border-[var(--border)]">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-10">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <span className="inline-flex items-center gap-2 text-[var(--muted-foreground)]">
                <MapPin className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                Serving all of Northern New Jersey
              </span>
              {parentServiceLink ? (
                <Link href={parentServiceLink.href} className="text-white underline decoration-[var(--primary)] underline-offset-4 hover:text-[var(--primary)]">
                  {parentServiceLink.label}
                </Link>
              ) : null}
              {parentAreaLink ? (
                <Link href={parentAreaLink.href} className="text-white underline decoration-[var(--primary)] underline-offset-4 hover:text-[var(--primary)]">
                  {parentAreaLink.label}
                </Link>
              ) : null}
              {relatedLinks.map((link: { label?: string; href?: string }, i: number) => {
                const label: string = typeof link?.label === "string" ? link.label : "";
                const href: string = typeof link?.href === "string" && link.href.trim() ? link.href : "/services";
                if (!label) return null;
                return (
                  <Link key={`related-${i}`} href={href} className="text-white underline decoration-[var(--primary)] underline-offset-4 hover:text-[var(--primary)]">
                    {label}
                  </Link>
                );
              })}
              {availableServices.map((svc: string, i: number) => (
                <span key={`avail-${i}`} className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted-foreground)]">
                  {svc}
                </span>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ============ FAQ ACCORDIONS ============ */}
      {typedFaqs.length > 0 ? (
        <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
          <div className="mx-auto w-full max-w-4xl px-6 md:px-10 py-16">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Buyer Questions, Answered Straight
            </h2>
            <p className="mt-3 text-base text-[var(--muted-foreground)]">
              Everything Northern NJ drivers ask before booking with Daniell&apos;s Auto Care.
            </p>
            <div className="mt-8 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)]">
              {typedFaqs.map((faq: ServiceFaq, fIndex: number) => (
                <details key={`faq-${fIndex}`} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-white marker:hidden [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span className="shrink-0 text-[var(--primary)] transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ============ RELATED SERVICES FEED ============ */}
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-16">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">Related Services</h2>
          <p className="mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
            Pair your detail with protection, correction, or fleet care from the same crew.
          </p>
          <div className="mt-8">
            <DynamicPostFeed postTypeSlug="services" contextual={{ currentSlug: data.slug, tags }} limit={3} />
          </div>
        </div>
      </section>

      {/* ============ CONVERSION BAND ============ */}
      <section className="bg-[var(--primary)]">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-16 text-center">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-white">
            {ctaHeadline}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90">
            {ctaDescription}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={ctaButtonLink || "/contact"}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 rounded-md bg-black px-7 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85"
            >
              {ctaButtonText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 rounded-md border border-white/40 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Talk to Daniell&apos;s Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceTemplate;
