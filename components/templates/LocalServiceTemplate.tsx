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

function safeImage(url?: string): string | null {
  if (!url || typeof url !== "string") return null;
  if (url.includes("/api/sites/") || url.includes("localhost")) return null;
  return url;
}

function linkLabel(item: unknown): string | null {
  if (typeof item === "string") return item;
  if (item && typeof item === "object" && "label" in item) {
    const label = (item as { label?: unknown }).label;
    if (typeof label === "string" && label.length > 0) return label;
  }
  return null;
}

function linkHref(item: unknown): string {
  if (item && typeof item === "object" && "href" in item) {
    const href = (item as { href?: unknown }).href;
    if (typeof href === "string" && href.length > 0) return href;
  }
  return "/contact";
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
    content.process && Array.isArray(content.process.steps) ? content.process.steps : [];
  const faqs: Array<{ question?: string; answer?: string }> = Array.isArray(data.faqs)
    ? data.faqs
    : Array.isArray(content.faqs)
      ? content.faqs
      : [];
  const cta = data.cta ?? content.cta ?? {};

  const title = typeof data.title === "string" && data.title.length > 0 ? data.title : "Mobile Auto Detailing";
  const tags: string[] = Array.isArray(data.tags) ? data.tags : [];
  const featuredImage = safeImage(data.featuredImageUrl);

  const heroHeadline =
    typeof hero.headline === "string" && hero.headline.length > 0 ? hero.headline : title;
  const heroSub =
    typeof hero.subheadline === "string" && hero.subheadline.length > 0 ? hero.subheadline : "";
  const heroCtaText =
    typeof hero.ctaText === "string" && hero.ctaText.length > 0 ? hero.ctaText : "Get My Free Quote";
  const heroCtaLink =
    typeof hero.ctaLink === "string" && hero.ctaLink.length > 0 ? hero.ctaLink : "/contact";

  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];

  // Synthesize sections from legacy drafts if needed
  const renderedSections: LocalServiceSection[] =
    sections.length > 0
      ? sections
      : [
          ...(overview.length > 0
            ? [{ id: "overview", eyebrow: "Overview", heading: "Detailing in Your Neighborhood", paragraphs: overview }]
            : []),
          ...(features.length > 0
            ? [
                {
                  id: "services",
                  eyebrow: "Services",
                  heading: "Every Detail, Handled On-Site",
                  bullets: features
                    .map((f) => (f?.title ? `${f.title}${f?.description ? ` — ${f.description}` : ""}` : ""))
                    .filter((b): b is string => typeof b === "string" && b.length > 0),
                },
              ]
            : []),
          ...(processSteps.length > 0
            ? [
                {
                  id: "process",
                  eyebrow: "Process",
                  heading: "From First Rinse to Final Wipe-Down",
                  bullets: processSteps
                    .map((s) => `${s?.stepNumber ? `${s.stepNumber}. ` : ""}${s?.title ?? ""}${s?.description ? ` — ${s.description}` : ""}`)
                    .filter((b) => b.replace(/[.\s]/g, "").length > 0),
                },
              ]
            : []),
        ];

  const ctaHeadline = typeof cta.headline === "string" && cta.headline.length > 0 ? cta.headline : "Ready for a Showroom Finish at Your Driveway?";
  const ctaDescription =
    typeof cta.description === "string" && cta.description.length > 0
      ? cta.description
      : "Daniell's Auto Care brings professional mobile detailing, ceramic coating, and paint correction straight to your curb across Northern New Jersey.";
  const ctaButtonText =
    typeof cta.buttonText === "string" && cta.buttonText.length > 0 ? cta.buttonText : "Request a Free Quote";
  const ctaButtonLink =
    typeof cta.buttonLink === "string" && cta.buttonLink.length > 0 ? cta.buttonLink : "/contact";

  const parentServiceLabel = linkLabel(data.parentService);
  const parentAreaLabel = linkLabel(data.parentArea);

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* ── Dossier Header ─────────────────────────────────────────── */}
      <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-10 pt-10 md:pt-14 pb-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
            <Link href="/" className="hover:text-[var(--foreground)] transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/local-services" className="hover:text-[var(--foreground)] transition-colors">Local Services</Link>
            {parentAreaLabel ? (
              <>
                <span aria-hidden="true">/</span>
                <span>{parentAreaLabel}</span>
              </>
            ) : null}
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            {typeof data.category === "string" && data.category.length > 0 ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-neutral-200">
                <Sparkles className="h-3 w-3 text-[var(--primary)]" aria-hidden="true" />
                {data.category}
              </span>
            ) : null}
            {parentServiceLabel ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-neutral-200">
                <ShieldCheck className="h-3 w-3 text-[var(--primary)]" aria-hidden="true" />
                {parentServiceLabel}
              </span>
            ) : null}
          </div>

          <h1 className="max-w-4xl text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-white">
            {heroHeadline}
          </h1>
          {heroSub ? (
            <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-[var(--muted-foreground)]">
              {heroSub}
            </p>
          ) : null}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={heroCtaLink}
              data-open-quote={title}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {heroCtaText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+19085550134"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[var(--primary)]"
            >
              <Phone className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
              Call Daniell&apos;s Auto Care
            </a>
          </div>
        </div>

        {/* Full-bleed showcase media frame */}
        {featuredImage ? (
          <div className="w-full border-t border-[var(--border)]">
            <div className="relative h-[42svh] min-h-[280px] max-h-[560px] w-full overflow-hidden">
              <img
                src={featuredImage}
                alt={`${title} — mobile auto detailing by Daniell's Auto Care`}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" aria-hidden="true" />
            </div>
          </div>
        ) : null}
      </section>

      {/* ── Dossier Body: sticky rail + editorial chapters ─────────── */}
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 py-14">
          {/* Sticky quick-reference rail */}
          <aside className="lg:col-span-4 order-2 lg:order-1">
            <div className="lg:sticky lg:top-24 space-y-8">
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                  At a Glance
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-3">
                    <dt className="text-[var(--muted-foreground)]">Service Area</dt>
                    <dd className="text-right font-medium text-white flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[var(--primary)] shrink-0" aria-hidden="true" />
                      {parentAreaLabel ?? "Northern New Jersey"}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-3">
                    <dt className="text-[var(--muted-foreground)]">Service</dt>
                    <dd className="text-right font-medium text-white">{parentServiceLabel ?? "Mobile Auto Detailing"}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-3">
                    <dt className="text-[var(--muted-foreground)]">Format</dt>
                    <dd className="text-right font-medium text-white">We come to you</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[var(--muted-foreground)]">Guarantee</dt>
                    <dd className="text-right font-medium text-white">Satisfaction first</dd>
                  </div>
                </dl>
                <Link
                  href={ctaButtonLink}
                  data-open-quote={title}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  {ctaButtonText}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {availableServices.length > 0 ? (
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                    Also Available
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {availableServices.map((svc, i) => {
                      const label = linkLabel(svc);
                      if (!label) return null;
                      return (
                        <li key={`svc-${i}`}>
                          <Link
                            href={linkHref(svc)}
                            className="group flex items-center justify-between gap-3 text-sm text-neutral-200 hover:text-white transition-colors"
                          >
                            <span>{label}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-[var(--muted-foreground)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--primary)]" aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}

              {tags.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, i) => (
                    <span
                      key={`tag-${i}`}
                      className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted-foreground)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </aside>

          {/* Editorial chapters */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            {renderedSections.length === 0 ? (
              <p className="text-[var(--muted-foreground)]">Full service details coming shortly.</p>
            ) : null}
            <div className="space-y-0">
              {renderedSections.map((section, idx) => {
                const heading = typeof section?.heading === "string" ? section.heading : "";
                if (!heading) return null;
                const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
                const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
                const stats: Array<{ value?: string; label?: string }> = Array.isArray(section.stats) ? section.stats : [];
                const tableHeaders: string[] = section.table?.headers ?? [];
                const tableRows: string[][] = section.table?.rows ?? [];
                const sectionId = typeof section.id === "string" && section.id.length > 0 ? section.id : `section-${idx}`;
                const isAlt = idx % 2 === 1;

                return (
                  <article
                    key={sectionId}
                    id={sectionId}
                    className={`-mx-6 md:-mx-10 px-6 md:px-10 py-12 border-b border-[var(--border)] ${
                      isAlt ? "bg-[var(--surface-alt)]" : "bg-transparent"
                    }`}
                  >
                    {typeof section.eyebrow === "string" && section.eyebrow.length > 0 ? (
                      <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
                        <span className="inline-block h-px w-8 bg-[var(--primary)]" aria-hidden="true" />
                        {section.eyebrow}
                      </p>
                    ) : null}
                    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">{heading}</h2>

                    {paragraphs.length > 0 ? (
                      <div className="mt-5 space-y-4">
                        {paragraphs.map((p, pi) => (
                          <p key={`p-${pi}`} className="text-base leading-relaxed text-neutral-200">
                            {p}
                          </p>
                        ))}
                      </div>
                    ) : null}

                    {stats.length > 0 ? (
                      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {stats.map((stat, si) => (
                          <div
                            key={`stat-${si}`}
                            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
                          >
                            <p className="text-2xl md:text-3xl font-semibold text-white">
                              {typeof stat?.value === "string" ? stat.value : ""}
                            </p>
                            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                              {typeof stat?.label === "string" ? stat.label : ""}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {bullets.length > 0 ? (
                      <ul className="mt-6 space-y-3">
                        {bullets.map((b, bi) => (
                          <li key={`b-${bi}`} className="flex items-start gap-3 text-base text-neutral-200">
                            <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {tableHeaders.length > 0 || tableRows.length > 0 ? (
                      <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)]">
                        <table className="w-full min-w-[480px] border-collapse text-sm">
                          {tableHeaders.length > 0 ? (
                            <thead>
                              <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                                {tableHeaders.map((h, hi) => (
                                  <th
                                    key={`th-${hi}`}
                                    scope="col"
                                    className="px-4 py-3 text-left font-semibold text-white"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                          ) : null}
                          <tbody>
                            {tableRows.map((row, ri) => (
                              <tr key={`tr-${ri}`} className="border-b border-[var(--border)] last:border-b-0">
                                {row.map((cell, ci) => (
                                  <td
                                    key={`td-${ci}`}
                                    className={`px-4 py-3 align-top ${
                                      ci === 0 ? "font-medium text-white" : "text-neutral-200"
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── FAQ ────────────────────────────────────────────────────── */}
      {faqs.length > 0 ? (
        <section className="wlr-bg-editorial-rules border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10 py-16">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
              <span className="inline-block h-px w-8 bg-[var(--primary)]" aria-hidden="true" />
              Service Area FAQ
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Questions From Northern New Jersey Drivers
            </h2>
            <div className="mt-8 max-w-3xl divide-y divide-[var(--border)] border border-[var(--border)] rounded-lg bg-[var(--surface-alt)]">
              {faqs.map((faq, fi) => {
                const question = typeof faq?.question === "string" ? faq.question : "";
                const answer = typeof faq?.answer === "string" ? faq.answer : "";
                if (!question) return null;
                return (
                  <details key={`faq-${fi}`} className="group px-5 py-4">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-base font-medium text-white marker:content-['']">
                      <span>{question}</span>
                      <span
                        className="shrink-0 text-[var(--primary)] transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-200">{answer}</p>
                  </details>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* ── Related Local Services ─────────────────────────────────── */}
      <section className="border-t border-[var(--border)]">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-10 py-16">
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
            <span className="inline-block h-px w-8 bg-[var(--primary)]" aria-hidden="true" />
            Nearby Coverage
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">Related Local Services</h2>
          {relatedLinks.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-3">
              {relatedLinks.map((rl, i) => {
                const label = linkLabel(rl);
                if (!label) return null;
                return (
                  <li key={`rl-${i}`}>
                    <Link
                      href={linkHref(rl)}
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-neutral-200 transition-colors hover:border-[var(--primary)] hover:text-white"
                    >
                      {label}
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--muted-foreground)]" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : null}
          <div className="mt-10">
            <DynamicPostFeed
              postTypeSlug="local-services"
              contextual={{ currentSlug: data.slug ?? "", tags }}
              limit={3}
            />
          </div>
        </div>
      </section>

      {/* ── Closing conversion band ────────────────────────────────── */}
      <section className="wlr-bg-editorial-rules border-t border-[var(--border)] bg-[var(--surface-alt)]">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-10 py-16 text-center">
          <h2 className="mx-auto max-w-3xl text-3xl md:text-4xl font-semibold tracking-tight text-white">
            {ctaHeadline}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-200">{ctaDescription}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ctaButtonLink}
              data-open-quote={title}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-8 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {ctaButtonText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+19085550134"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[var(--primary)]"
            >
              <Phone className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
              Talk to Daniell Directly
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LocalServiceTemplate;
