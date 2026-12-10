"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const links = [
  ["Services", "/services"], ["Blog", "/blog"], ["About", "/about"],
  ["Fleet", "/fleet"], ["Gallery", "/gallery"], ["Contact", "/contact"],
] as const;
const brand = "Daniell's Auto Care";
const quoteLabel = "Get a Free Quote";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]";

type Props = { theme?: string; variant?: string; className?: string };

export default function SiteHeader({ theme, variant, className = "" }: Props = {}) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const pathname = usePathname();

  function requestQuote() {
    setOpen(false);
    window.dispatchEvent(new CustomEvent("wlr:open-quote", {
      detail: { mode: "quote", ctaLabel: quoteLabel },
    }));
  }

  return (
    <header data-theme={theme} data-variant={variant} className={`sticky top-0 z-50 isolate [transform:translateZ(0)] bg-[var(--color-background,#000)] text-[var(--color-foreground,#fff)] [font-family:var(--font-body,Montserrat),sans-serif] ${className}`}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex h-20 items-center justify-between gap-4 border-b border-[color:var(--color-border,#d6d3cb)]/20">
          <Link href="/" aria-label={brand} onClick={() => setOpen(false)} className={`shrink-0 ${focus}`}>
            <img src={siteConfig.header.logoImageSrc || "/assets/brand/logo.png"} alt={brand} loading="eager" decoding="sync" className="h-9 sm:h-10 w-auto max-w-[200px] object-contain" />
            <span className="sr-only">{brand}</span>
          </Link>
          <nav aria-label="Primary navigation" className="hidden min-w-0 flex-1 items-center justify-center md:flex">
            <ul className="flex min-w-0 flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
              {links.map(([label, href]) => (
                <li key={href}><Link href={href} aria-current={pathname === href ? "page" : undefined} className={`whitespace-nowrap text-sm font-medium underline-offset-4 hover:underline aria-[current=page]:underline ${focus}`}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <button type="button" onClick={requestQuote} className={`min-h-11 shrink-0 whitespace-nowrap rounded-full bg-[var(--primary)] px-3 text-xs font-semibold text-[var(--primary-foreground)] hover:brightness-110 sm:px-5 sm:text-sm ${focus}`}>
              {quoteLabel}
            </button>
            <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(!open)} className={`grid size-11 place-items-center md:hidden ${focus}`}>
              {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            </button>
          </div>
        </div>
        <nav id={menuId} aria-label="Mobile navigation" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] overflow-y-auto border-b border-[color:var(--color-border,#d6d3cb)]/20 bg-[var(--color-background,#000)] px-6 py-4 md:hidden" onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
            document.querySelector<HTMLButtonElement>(`button[aria-controls="${menuId}"]`)?.focus();
          }
        }}>
          <ul className="grid gap-1">
            {links.map(([label, href]) => (
              <li key={href}><Link href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined} className={`block whitespace-nowrap px-2 py-3 text-base font-medium underline-offset-4 hover:underline aria-[current=page]:underline ${focus}`}>{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
