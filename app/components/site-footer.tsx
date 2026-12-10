import Link from "next/link";
import { siteConfig } from "../../site-config";

const columns = [
  { title: "Services", links: [["All Services", "/services"], ["Fleet", "/fleet"], ["Gallery", "/gallery"]] },
  { title: "Service Areas", links: [["All Service Areas", "/service-areas"], ["Northern NJ", "/contact?area=northern-nj"]] },
  { title: "Company", links: [["Home", "/"], ["About", "/about"], ["Blog", "/blog"], ["Contact", "/contact"]] },
];

const linkStyle = "hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4";
const headingStyle = "mb-4 text-base font-semibold text-[var(--color-foreground)]";

export default function SiteFooter({ className = "" }: { className?: string; theme?: string; variant?: string } = {}) {
  const contact = siteConfig.footer?.contact;
  const phone = contact?.phone || "+19739167868";
  const areas = contact?.serviceAreas;
  const areaText = Array.isArray(areas) ? areas.join(", ") : areas;
  const legal = siteConfig.footer?.legal;

  return (
    <footer className={`w-full border-t border-[color-mix(in_srgb,var(--color-border)_24%,transparent)] bg-[var(--color-surface)] text-[var(--color-foreground)] ${className}`}>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 py-14 md:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-8">
        <div className="min-w-0 lg:max-w-60">
          <Link href="/" aria-label="Daniell's Auto Care home" className={`inline-flex ${linkStyle}`}>
            <img src="/assets/brand/logo.png" alt="Daniell's Auto Care" loading="eager" decoding="sync" className="h-9 sm:h-10 w-auto max-w-[200px] object-contain" />
            <span className="sr-only">Daniell&apos;s Auto Care</span>
          </Link>
          <p className="mt-4 max-w-[28ch] text-sm leading-relaxed text-[var(--color-border)]">Mobile auto detailing and paint protection in Northern NJ.</p>
        </div>
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title} className="min-w-0">
            <h2 className={headingStyle}>{title}</h2>
            <ul className="space-y-3 text-sm text-[var(--color-border)]">
              {links.map(([label, href]) => <li key={href}><Link href={href} className={linkStyle}>{label}</Link></li>)}
            </ul>
          </nav>
        ))}
        <div className="min-w-0">
          <h2 className={headingStyle}>Contact</h2>
          <address className="flex min-w-0 flex-col items-start gap-3 text-sm not-italic text-[var(--color-border)]">
            <a href={`tel:${phone}`} className={`whitespace-nowrap ${linkStyle}`}>{phone}</a>
            {contact?.email && <a href={`mailto:${contact.email}`} className={`max-w-full break-all ${linkStyle}`}>{contact.email}</a>}
            {contact?.address && <p>{contact.address}</p>}
            {contact?.hours && <p>{contact.hours}</p>}
            <p>{areaText || "Northern NJ"}</p>
          </address>
        </div>
      </div>
      <div className="border-t border-[color-mix(in_srgb,var(--color-border)_24%,transparent)]">
        <p className="mx-auto w-full max-w-7xl px-6 py-5 text-sm text-[var(--color-border)]">{typeof legal === "string" && legal.trim() ? legal : "© 2026 Daniell's Auto Care. All rights reserved."}</p>
      </div>
    </footer>
  );
}
