import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { MapPin, Phone, CheckCircle2, ChevronDown, Sparkles, ShieldCheck, Droplets } from "lucide-react";

export interface ServiceAreaSection {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: Array<{ value: string; label: string }>;
  table?: { headers?: string[]; rows?: string[][] };
  layoutHint?: string;
}

export interface ServiceAreaData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  hero?: { headline?: string; subheadline?: string; ctaText?: string; ctaLink?: string };
  sections?: ServiceAreaSection[];
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  faqs?: Array<{ question?: string; answer?: string }>;
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: Array<{ label?: string; href?: string }>;
  parentService?: { label?: string; href?: string };
  parentArea?: { label?: string; href?: string };
  cta?: { headline?: string; description?: string; buttonText?: string; buttonLink?: string };
  content?: Record<string, any>;
}

function safeImage(url?: string): string | null {
  if (!url || typeof url !== "string") return null;
  if (url.includes("/api/sites/") || url.includes("localhost")) return null;
  return url;
}

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero = data.hero ?? content.hero ?? {};
  const rawSections = Array.isArray(data.sections) && data.sections.length > 0 ? data.sections : (Array.isArray(content.sections) ? content.sections : []);
  const overview = Array.isArray(data.overview) ? data.overview : (Array.isArray(content.overview) ? content.overview : []);
  const features = Array.isArray(data.features) ? data.features : (Array.isArray(content.features) ? content.features : []);
  const processSteps = Array.isArray(content.process?.steps) ? content.process.steps : (Array.isArray((data as any).process?.steps) ? (data as any).process.steps : []);
  const faqs = Array.isArray(data.faqs) ? data.faqs : (Array.isArray(content.faqs) ? content.faqs : []);
  const cta = data.cta ?? content.cta ?? {};

  // Backward-compatible synthesis from overview + features + process
  const sections: ServiceAreaSection[] = rawSections.length > 0
    ? rawSections
    : [
        ...(overview.length > 0
          ? [{ id: "overview", eyebrow: "Local Coverage", heading: `Detailing Coverage Across ${data.title ?? "Northern New Jersey"}`, paragraphs: overview }]
          : []),
        ...(features.length > 0
          ? [{
              id: "services",
              eyebrow: "On-Site Services",
              heading: `Mobile Detailing Services Available in ${data.title ?? "Your Area"}`,
              bullets: features.map((f) => [f.title, f.description].filter(Boolean).join(" — ")),
            }]
          : []),
        ...(processSteps.length > 0
          ? [{
              id: "process",
              eyebrow: "How We Work",
              heading: "Booking to Buff-Out, Without Leaving Your Driveway",
              bullets: processSteps.map((s: any) => `${s.stepNumber ? `Step ${s.stepNumber}: ` : ""}${s.title ?? ""}${s.description ? ` — ${s.description}` : ""}`),
            }]
          : []),
      ];

  const heroHeadline: string = hero.headline ?? data.title ?? "Mobile Auto Detailing";
  const heroSub: string = hero.subheadline ?? "";
  const heroCtaText: string = hero.ctaText ?? "Get My Free Quote";
  const heroCtaLink: string = hero.ctaLink ?? "/contact";
  const imageUrl = safeImage(data.featuredImageUrl);
  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const faqList = faqs.filter((f) => f && f.question && f.answer);
  const ctaHeadline: string = cta.headline ?? `Book Mobile Detailing in ${data.title ?? "Your Town"}`;
  const ctaDescription: string = cta.description ?? "Tell us about your vehicle and we'll bring the full detail to your driveway, office, or garage.";
  const ctaButtonText: string = cta.buttonText ?? "Request a Quote";
  const ctaButtonLink: string = cta.buttonLink ?? "/contact";

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Typographic dossier header */}
      <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
        <div className="mx-auto w-full max-w-6xl px-6 lg:px-8 pt-14 pb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.2em] uppercase text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-1.5 text-[var(--primary)]">
              <MapPin size={14} aria-hidden="true" /> Service Area
            </span>
            {data.category ? <span className="border border-[var(--border)] rounded-full px-3 py-1">{data.category}</span> : null}
            {data.parentService?.href ? (
              <Link href={data.parentService.href} className="underline decoration-[var(--border)] underline-offset-4 hover:text-[var(--foreground)] transition-colors">
                {data.parentService.label ?? "Parent Service"}
              </Link>
            ) : null}
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight max-w-3xl">
            {heroHeadline}
          </h1>
          {heroSub ? (
            <p className="mt-5 max-w-2xl text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">{heroSub}</p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={heroCtaLink || "/contact"}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] text-white px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Sparkles size={16} aria-hidden="true" /> {heroCtaText}
            </Link>
            <a
              href="tel:+19085550142"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] hover:border-[var(--primary)] transition-colors"
            >
              <Phone size={16} aria-hidden="true" /> Call Daniell's Auto Care
            </a>
          </div>
        </div>
      </section>

      {/* Full-bleed showcase media frame */}
      {imageUrl ? (
        <section className="wlr-bg-editorial-rules border-b border-[var(--border)]">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 py-10">
            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              <img
                src={imageUrl}
                alt={`Freshly detailed vehicle by Daniell's Auto Care serving ${data.title ?? "Northern New Jersey"}`}
                loading="eager"
                decoding="sync"
                className="w-full h-[280px] sm:h-[420px] lg:h-[520px] object-cover"
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* Sticky metrics rail + editorial chapters */}
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <aside className="lg:col-span-4 order-first">
            <div className="lg:sticky lg:top-24 border border-[var(--border)] rounded-xl bg-[var(--surface)] p-6 text-white">
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">Quick Reference</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                  <dt className="text-[var(--muted-foreground)]">Town Served</dt>
                  <dd className="font-medium text-right">{data.title ?? "Northern NJ"}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                  <dt className="text-[var(--muted-foreground)]">Service Model</dt>
                  <dd className="font-medium text-right">Fully Mobile — We Come to You</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                  <dt className="text-[var(--muted-foreground)]">Coverage</dt>
                  <dd className="font-medium text-right">Northern New Jersey</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--muted-foreground)]">Booking</dt>
                  <dd className="font-medium text-right">By Appointment</dd>
                </div>
              </dl>

              {availableServices.length > 0 ? (
                <div className="mt-6 pt-6 border-t border-[var(--border)]">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">Available On-Site</h3>
                  <ul className="mt-4 space-y-2.5">
                    {availableServices.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-neutral-200">
                        <CheckCircle2 size={15} className="mt-0.5 text-[var(--primary)] shrink-0" aria-hidden="true" />
                        {s.href ? (
                          <Link href={s.href} className="hover:text-white underline-offset-4 hover:underline">{s.label}</Link>
                        ) : (
                          <span>{s.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {relatedLinks.length > 0 ? (
                <div className="mt-6 pt-6 border-t border-[var(--border)]">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">Nearby Areas</h3>
                  <ul className="mt-4 space-y-2.5">
                    {relatedLinks.map((l, i) => (
                      <li key={i} className="text-sm">
                        {l.href ? (
                          <Link href={l.href} className="text-neutral-200 hover:text-white underline-offset-4 hover:underline inline-flex items-center gap-1.5">
                            <MapPin size={13} className="text-[var(--primary)]" aria-hidden="true" /> {l.label}
                          </Link>
                        ) : (
                          <span className="text-neutral-200">{l.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>

          <div className="lg:col-span-8">
            {sections.map((section, idx) => {
              const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
              const bullets = Array.isArray(section.bullets) ? section.bullets : [];
              const stats = Array.isArray(section.stats) ? section.stats : [];
              const tableHeaders = section.table?.headers ?? [];
              const tableRows = section.table?.rows ?? [];
              const bandAlt = idx % 2 === 1;
              return (
                <section
                  key={section.id ?? idx}
                  id={section.id}
                  className={`rounded-xl border border-[var(--border)] p-7 sm:p-10 ${bandAlt ? "bg-[var(--surface-alt)] text-white" : "bg-[var(--surface)] text-white"} ${idx > 0 ? "mt-8" : ""}`}
                >
                  {section.eyebrow ? (
                    <p className="text-xs uppercase tracking-[0.22em] text-[var(--primary)] font-semibold">{section.eyebrow}</p>
                  ) : null}
                  <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight leading-snug">{section.heading}</h2>
                  {paragraphs.length > 0 ? (
                    <div className="mt-5 space-y-4 text-[var(--muted-foreground)] leading-relaxed">
                      {paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  ) : null}

                  {stats.length > 0 ? (
                    <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {stats.map((s, i) => (
                        <div key={i} className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-5">
                          <p className="text-2xl font-semibold text-[var(--primary)]">{s.value}</p>
                          <p className="mt-1 text-sm text-[var(--muted-foreground)]">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {bullets.length > 0 ? (
                    <ul className="mt-7 space-y-3">
                      {bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-3 text-neutral-200 leading-relaxed">
                          <CheckCircle2 size={17} className="mt-0.5 text-[var(--primary)] shrink-0" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {tableHeaders.length > 0 && tableRows.length > 0 ? (
                    <div className="mt-7 overflow-x-auto rounded-lg border border-[var(--border)]">
                      <table className="w-full text-left text-sm min-w-[480px]">
                        <thead>
                          <tr className="bg-[var(--background)] text-white">
                            {tableHeaders.map((h, i) => (
                              <th key={i} scope="col" className="px-4 py-3 font-semibold border-b border-[var(--border)]">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row, r) => (
                            <tr key={r} className={r % 2 === 1 ? "bg-[var(--surface-alt)]" : ""}>
                              {row.map((cell, c) => (
                                <td key={c} className={`px-4 py-3 border-b border-[var(--border)] ${c === 0 ? "text-white font-medium" : "text-neutral-200"}`}>{cell}</td>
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
      {faqList.length > 0 ? (
        <section className="wlr-bg-editorial-rules border-t border-[var(--border)]">
          <div className="mx-auto w-full max-w-6xl px-6 lg:px-8 py-16">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--primary)] font-semibold">Straight Answers</p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight">
              {data.seoMetadata?.firstH2 ?? `Mobile Detailing in ${data.title ?? "Your Area"} — FAQs`}
            </h2>
            <div className="mt-8 divide-y divide-[var(--border)] border border-[var(--border)] rounded-xl bg-[var(--surface)]">
              {faqList.map((faq, i) => (
                <details key={i} className="group px-6 py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-white font-medium list-none">
                    <span className="text-base sm:text-lg">{faq.question}</span>
                    <ChevronDown size={18} className="shrink-0 text-[var(--primary)] transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 text-[var(--muted-foreground)] leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related service areas feed */}
      <section className="border-t border-[var(--border)] bg-[var(--surface-alt)] text-white">
        <div className="mx-auto w-full max-w-6xl px-6 lg:px-8 py-16">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--primary)] font-semibold">Also Serving</p>
          <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight">Related Service Areas</h2>
          <div className="mt-8">
            <DynamicPostFeed postTypeSlug="service-areas" contextual={{ currentSlug: data.slug, tags }} limit={3} />
          </div>
        </div>
      </section>

      {/* Closing conversion band */}
      <section className="border-t border-[var(--border)] bg-[var(--primary)] text-white">
        <div className="mx-auto w-full max-w-6xl px-6 lg:px-8 py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight flex items-center gap-3">
              <Droplets size={26} aria-hidden="true" /> {ctaHeadline}
            </h2>
            <p className="mt-3 text-white/85 leading-relaxed">{ctaDescription}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={ctaButtonLink || "/contact"}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 rounded-md bg-black text-white px-7 py-3.5 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <ShieldCheck size={16} aria-hidden="true" /> {ctaButtonText}
            </Link>
            <a
              href="tel:+19085550142"
              className="inline-flex items-center gap-2 rounded-md border border-white/40 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <Phone size={16} aria-hidden="true" /> Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceAreaTemplate;
