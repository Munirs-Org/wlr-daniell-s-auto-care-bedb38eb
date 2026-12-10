"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { siteConfig } from "../../site-config";

const links = [
  ["Services", "/services"], ["Blog", "/blog"], ["About", "/about"],
  ["Fleet", "/fleet"], ["Gallery", "/gallery"], ["Contact", "/contact"],
] as const;
const quoteLabel = "Get a Free Quote";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-foreground)]";

type Props = { theme?: string; variant?: string; className?: string };

export default function SiteHeader({ className = "" }: Props = {}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className={`sticky top-0 z-50 isolate w-full [transform:translateZ(0)] bg-[var(--color-background)] text-[var(--color-foreground)] [font-family:var(--font-body)] ${className}`} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="mx-auto max-w-[1600px] px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4 border-b border-[color:var(--color-border)]/20">
          <Link href="/" aria-label={siteConfig.header.siteName || "Daniell's Auto Care"} onClick={() => setOpen(false)} className={`shrink-0 ${focus}`}>
            <img src="/assets/brand/logo.png" alt="Daniell's Auto Care" loading="eager" decoding="sync" className="h-9 sm:h-10 w-auto max-w-[200px] object-contain" />
            <span className="sr-only">Daniell's Auto Care</span>
          </Link>
          <nav aria-label="Primary navigation" className="hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-x-5 gap-y-1.5 md:flex">
            {links.map(([label, href]) => (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={`whitespace-nowrap rounded-sm py-2 text-sm font-medium hover:underline hover:underline-offset-4 aria-[current=page]:underline aria-[current=page]:underline-offset-4 ${focus}`}>{label}</Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" className={`min-h-11 shrink-0 whitespace-nowrap rounded-full bg-[var(--primary)] px-3 text-xs font-semibold text-[var(--primary-foreground)] hover:brightness-110 sm:px-5 sm:text-sm ${focus}`} onClick={() => {
              setOpen(false);
              window.dispatchEvent(new CustomEvent("wlr:open-quote", { detail: { mode: "quote", ctaLabel: quoteLabel } }));
            }}>{quoteLabel}</button>
            <button ref={toggle} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-mobile-navigation" onClick={() => setOpen(!open)} className={`grid size-11 place-items-center rounded-md md:hidden ${focus}`}>
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
      <nav id="site-mobile-navigation" aria-label="Mobile navigation" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] overflow-y-auto border-b border-[color:var(--color-border)]/20 bg-[var(--color-background)] px-6 py-3 md:hidden">
        {links.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined} className={`block whitespace-nowrap rounded-sm px-2 py-3 text-sm font-medium hover:underline aria-[current=page]:underline ${focus}`}>{label}</Link>
        ))}
      </nav>
    </header>
  );
}
