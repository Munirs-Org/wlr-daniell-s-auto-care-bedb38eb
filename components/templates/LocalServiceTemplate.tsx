import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { MapPin, ShieldCheck, Sparkles, ArrowRight, Phone } from "lucide-react";

export interface LocalServiceData {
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
  content?: Record<string, any>;
  hero?: Record<string, any>;
  sections?: LocalServiceSection[];
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  faqs?: Array<{ question?: string; answer?: string }>;
  cta?: Record<string, any>;
  [key: string]: any;
}

export interface LocalServiceSection {
  id?: string;
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: Array<{ value?: string; label?: string }>;
  table?: { headers?: string[]; rows?: string[][] };
  layoutHint?: string;
}

function isSafeImage(url?: string): boolean {
  if (!url || typeof url !== "string") return false;
  if (url.includes("/api/sites/")) return false;
  if (url.includes("localhost")) return false;
  return true;
}

function normalizeLinkObj(v: any): { label: string; href: string } | null {
  if (!v) return null;
  if (typeof v === "string") return { label: v, href: "#" };
  if (typeof v === "object" && typeof v.label === "string") {
    return { label: v.label, href: typeof v.href === "string" ? v.href : "#" };
  }
  return null;
}

export function LocalServiceTemplate({ data }: { data: LocalServiceData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero = data.hero ?? content.hero ?? {};
  const sections: LocalServiceSection[] =
    Array.isArray(data.sections) && data.sections.length > 0
      ? data.sections
      : Array.isArray(content.sections)
        ? content.sections
        : [];
  const overview: string[] = Array.isArray(data.overview)
    ? data.overview
    : Array.isArray(content.overview)
      ? content.overview
      : [];
  const features: Array<{ title?: string; description?: string }> = Array.isArray(data.features)
    ? data.features
    : Array.isArray(content.features)
      ? content.features
      : [];
  const processSteps: Array<{ stepNumber?: number; title?: string; description?: string }> =
    Array.isArray((data.process as any)?.steps)
      ? (data.process as any).steps
      : Array.isArray((content.process as any)?.steps)
        ? content.process.steps
        : [];
  const faqs: Array<{ question?: string; answer?: string }> = Array.isArray(data.faqs)
    ? data.faqs
    : Array.isArray(content.faqs)
      ? content.faqs
      : [];
  const cta = data.cta ?? content.cta ?? {};

  const title: string = typeof data.title === "string" ? data.title : "Local Service";
  const tags: string[] = Array.isArray(data.tags) ? data.tags : [];
  const heroHeadline: string = typeof hero.headline === "string" && hero.headline ? hero.headline : title;
  const heroSub: string = typeof hero.subheadline === "string" ? hero.subheadline : "";
  const heroCtaText: string = typeof hero.ctaText === "string" && hero.ctaText ? hero.ctaText : "Get a Free Quote";
  const heroCtaLink: string = typeof hero.ctaLink === "string" && hero.ctaLink ? hero.ctaLink : "/contact";
  const featuredImageOk = isSafeImage(data.featuredImageUrl);

  // Synthesize sections from overview/features/process when sections is empty
  let renderedSections: LocalServiceSection[] = sections;
  if (renderedSections.length === 0) {
    const synthesized: LocalServiceSection[] = [];
    if (overview.length > 0) {
      synthesized.push({ id: "overview", eyebrow: "Overview", heading: `About ${title}`, paragraphs: overview });
    }
    if (features.length > 0) {
      synthesized.push({
        id: "features",
        eyebrow: "Services",
        heading: "Detailing Services We Bring to Your Driveway",
        bullets: features.map((f) => [f.title, f.description].filter(Boolean).join(" — ")),
      });
    }
    if (processSteps.length > 0) {
      synthesized.push({
        id: "process",
        eyebrow: "Process",
        heading: "Our Mobile Detailing Process",
        bullets: processSteps.map(
          (s) => `${s.stepNumber ? `Step ${s.stepNumber}: ` : ""}${s.title ?? ""}${s.description ? ` — ${s.description}` : ""}`
        ),
      });
    }
    renderedSections = synthesized;
  }

  const relatedLinks = (Array.isArray(data.relatedLinks) ? data.relatedLinks : [])
    .map(normalizeLinkObj)
    .filter((l): l is { label: string; href: string } => l !== null);
  const availableServices = (Array.isArray(data.availableServices) ? data.availableServices : [])
    .map(normalizeLinkObj)
    .filter((l): l is { label: string; href: string } => l !== null);
  const parentService = normalizeLinkObj(data.parentService);
  const parentArea = normalizeLinkObj(data.parentArea);

  const ctaHeadline: string = typeof cta.headline === "string" && cta.headline ? cta.headline : "Book Your Detail Today";
  const ctaDescription: string = typeof cta.description === "string" ? cta.description : "";
  const ctaButtonText: string = typeof cta.buttonText === "string" && cta.buttonText ? cta.buttonText : "Request a Quote";
  const ctaButtonLink: string = typeof cta.buttonLink === "string" && cta.buttonLink ? cta.buttonLink : "/contact";

  const hasRail: boolean = relatedLinks.length > 0 || availableServices.length > 0 || tags.length > 0 || !!parentService || !!parentArea;

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Dossier header */}
      <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-6 pt-10 pb-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
            <Link href="/" className="hover:text-[var(--foreground)] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/local-services" className="hover:text-[var(--foreground)] transition-colors">Local Services</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--foreground)]">{title}</span>
          </nav>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Mobile Auto Detailing · Northern New Jersey
          </p>
          <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {heroHeadline}
          </h1>
          {heroSub ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">{heroSub}</p>
          ) : null}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={heroCtaLink}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
            >
              {heroCtaText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Talk to Daniell&apos;s Auto Care
            </Link>
          </div>
        </div>
      </section>

      {/* Full-bleed showcase media frame */}
      {featuredImageOk ? (
        <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
          <div className="mx-auto max-w-7xl px-6 py-8">
            <div className="overflow-hidden rounded-lg border border-[var(--border)]">
              <img
                src={data.featuredImageUrl as string}
                alt={`Mobile auto detailing showcase for ${title} by Daniell's Auto Care`}
                loading="eager"
                decoding="sync"
                className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[520px]"
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* Dossier body: rail + chapters */}
      <div className="mx-auto w-full max-w-7xl flex-1 px-6 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sticky quick-reference rail */}
          {hasRail ? (
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
                  <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--foreground)]">Quick Reference</h2>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-3">
                      <dt className="text-[var(--muted-foreground)]">Service Area</dt>
                      <dd className="text-right font-medium text-[var(--foreground)]">Northern NJ</dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-3">
                      <dt className="text-[var(--muted-foreground)]">Format</dt>
                      <dd className="text-right font-medium text-[var(--foreground)]">We come to you</dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-[var(--muted-foreground)]">Provider</dt>
                      <dd className="text-right font-medium text-[var(--foreground)]">Daniell&apos;s Auto Care</dd>
                    </div>
                  </dl>
                  <Link
                    href={ctaButtonLink}
                    data-open-quote={data.title}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    {ctaButtonText}
                  </Link>
                </div>

                {availableServices.length > 0 ? (
                  <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--foreground)]">Available Services</h2>
                    <ul className="mt-4 space-y-2 text-sm">
                      {availableServices.map((s) => (
                        <li key={s.label}>
                          <Link href={s.href} className="inline-flex items-center gap-2 text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)]">
                            <ShieldCheck className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {relatedLinks.length > 0 ? (
                  <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--foreground)]">Nearby Pages</h2>
                    <ul className="mt-4 space-y-2 text-sm">
                      {relatedLinks.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} className="text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)]">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {tags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span key={t} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--muted-foreground)]">
                        {t}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </aside>
          ) : null}

          {/* Editorial chapters */}
          <div className={hasRail ? "lg:col-span-8" : "lg:col-span-12"}>
            {renderedSections.map((section, i) => {
              const heading: string = typeof section.heading === "string" ? section.heading : "";
              const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
              const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
              const stats: Array<{ value?: string; label?: string }> = Array.isArray(section.stats) ? section.stats : [];
              const tableHeaders: string[] = Array.isArray(section.table?.headers) ? section.table!.headers! : [];
              const tableRows: string[][] = Array.isArray(section.table?.rows) ? section.table!.rows! : [];
              const bandAlt: boolean = i % 2 === 1;
              return (
                <section
                  key={section.id ?? `section-${i}`}
                  id={section.id}
                  className={`-mx-6 px-6 py-10 sm:py-12 ${bandAlt ? "bg-[var(--surface-alt)]" : "bg-transparent"} border-b border-[var(--border)] first:rounded-lg first:border`}
                >
                  {section.eyebrow ? (
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">{section.eyebrow}</p>
                  ) : null}
                  {heading ? (
                    <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">{heading}</h2>
                  ) : null}

                  {paragraphs.length > 0 ? (
                    <div className="mt-4 space-y-4">
                      {paragraphs.map((p, pi) => (
                        <p key={pi} className="text-base leading-relaxed text-[var(--muted-foreground)]">{p}</p>
                      ))}
                    </div>
                  ) : null}

                  {stats.length > 0 ? (
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {stats.map((s, si) => (
                        <div key={si} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
                          <p className="text-2xl font-bold text-[var(--primary)]">{typeof s.value === "string" ? s.value : ""}</p>
                          <p className="mt-1 text-sm text-[var(--muted-foreground)]">{typeof s.label === "string" ? s.label : ""}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {bullets.length > 0 ? (
                    <ul className="mt-6 space-y-3">
                      {bullets.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-3 text-base text-[var(--muted-foreground)]">
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {tableHeaders.length > 0 && tableRows.length > 0 ? (
                    <div className="mt-6 overflow-x-auto rounded-lg border border-[var(--border)]">
                      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="bg-[var(--surface)]">
                            {tableHeaders.map((h, hi) => (
                              <th key={hi} scope="col" className="border-b border-[var(--border)] px-4 py-3 font-semibold text-[var(--foreground)]">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row, ri) => (
                            <tr key={ri} className="border-b border-[var(--border)] last:border-b-0">
                              {row.map((cell, ci) => (
                                <td key={ci} className={`px-4 py-3 ${ci === 0 ? "font-medium text-[var(--foreground)]" : "text-[var(--muted-foreground)]"}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </section>
              );
            })}
          </div>
        </div>
      </div>

      {/* FAQ accordion */}
      {faqs.length > 0 ? (
        <section className="border-t border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="mx-auto max-w-4xl px-6 py-12">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">Frequently Asked Questions</h2>
            <div className="mt-6 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)]">
              {faqs.map((faq, i) => (
                <details key={i} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[var(--foreground)] marker:hidden">
                    {typeof faq.question === "string" ? faq.question : ""}
                    <span className="text-[var(--primary)] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {typeof faq.answer === "string" ? faq.answer : ""}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related local services feed */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">Related Local Services</h2>
          <p className="mt-2 max-w-2xl text-base text-[var(--muted-foreground)]">
            More towns and services covered by Daniell&apos;s Auto Care across Northern New Jersey.
          </p>
          <div className="mt-8">
            <DynamicPostFeed
              postTypeSlug="local-services"
              contextual={{ currentSlug: data.slug, tags }}
              limit={3}
            />
          </div>
        </div>
      </section>

      {/* Closing conversion band */}
      <section className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">{ctaHeadline}</h2>
          {ctaDescription ? (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-200">{ctaDescription}</p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ctaButtonLink}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
            >
              {ctaButtonText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface-alt)]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LocalServiceTemplate;
