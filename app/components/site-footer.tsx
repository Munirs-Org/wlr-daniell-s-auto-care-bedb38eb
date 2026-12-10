import Link from "next/link";
import { siteConfig } from "../../site-config";

const columns = [
  { title: "Services", links: [{ label: "All Services", href: "/services" }, { label: "Fleet", href: "/fleet" }, { label: "Gallery", href: "/gallery" }] },
  { title: "Service Areas", links: [{ label: "All Service Areas", href: "/service-areas" }, { label: "Northern NJ", href: "/contact?area=northern-nj" }] },
  { title: "Company", links: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Blog", href: "/blog" }, { label: "Contact", href: "/contact" }] },
] as const;

const linkStyle = "rounded-sm hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

type SiteFooterProps = { theme?: string; variant?: string; className?: string };

export default function SiteFooter({ className = "" }: SiteFooterProps = {}) {
  const { contact, legal } = siteConfig.footer;
  const phone = contact?.phone || "+19739167868";
  const areas = contact?.serviceAreas?.length ? contact.serviceAreas : ["Northern NJ"];
  const copyright = typeof legal === "string" && legal.startsWith("©") ? legal : "© 2026 Daniell's Auto Care. All rights reserved.";

  return (
    <footer className={`w-full border-t border-[color:var(--color-border,#d6d3cb)]/20 bg-[var(--color-surface,#171513)] text-[var(--color-foreground,#fff)] ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-8">
          <div className="min-w-0 max-w-[13rem]">
            <Link href="/" aria-label="Daniell's Auto Care" className={`inline-flex ${linkStyle}`}>
              <img src="/assets/brand/logo.png" alt="Daniell's Auto Care" loading="eager" decoding="sync" className="h-9 sm:h-10 w-auto max-w-[200px] object-contain" />
              <span className="sr-only">Daniell's Auto Care</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-border,#d6d3cb)]">Mobile detailing and paint protection in Northern NJ.</p>
          </div>
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={`Footer ${title}`} className="min-w-0">
              <h2 className="mb-4 text-sm font-semibold">{title}</h2>
              <ul className="space-y-2 text-sm leading-relaxed text-[var(--color-border,#d6d3cb)]">
                {links.map(({ label, href }) => (
                  <li key={href}><Link href={href} className={linkStyle}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="min-w-0">
            <h2 className="mb-4 text-sm font-semibold">Contact</h2>
            <address className="flex min-w-0 flex-col gap-2 text-sm not-italic leading-relaxed text-[var(--color-border,#d6d3cb)]">
              <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className={`self-start whitespace-nowrap ${linkStyle}`}>{phone}</a>
              {contact?.email && <a href={`mailto:${contact.email}`} className={`self-start break-all ${linkStyle}`}>{contact.email}</a>}
              {contact?.address && <span>{contact.address}</span>}
              {contact?.hours && <span>{contact.hours}</span>}
              <span>Serving {Array.isArray(areas) ? areas.join(", ") : areas}</span>
            </address>
          </div>
        </div>
        <div className="mt-10 border-t border-[color:var(--color-border,#d6d3cb)]/20 pt-6 text-sm text-[var(--color-border,#d6d3cb)]">
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
