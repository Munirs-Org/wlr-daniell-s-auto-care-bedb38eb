/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Daniell's Auto Care",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Services","href":"/services"},{"label":"Blog","href":"/blog"},{"label":"About","href":"/about"},{"label":"Fleet","href":"/fleet"},{"label":"Gallery","href":"/gallery"},{"label":"Contact","href":"/contact"}] },
    cta: {"label":"Get a Free Quote","href":"/contact","action":"open_modal","target":"popup-get-a-quote","variant":"pill"},
    topBar: {"background":"#3871b0","phone":"+19739167868","promoText":"Basking Ridge, NJ · Belleville, NJ · Bernardsville, NJ · Bloomfield, NJ · Chatham, NJ · Clifton, NJ · Englewood Cliffs, NJ · Florham Park, NJ · Franklin Lakes, NJ · Kearny, NJ"},
    headerBackground: "#000000",
    navAlignment: "center",
  },
  footer: {
    siteName: "Daniell's Auto Care",
    columns: [{"title":"Services","links":[{"label":"All Services","href":"/services"},{"label":"Fleet","href":"/fleet"},{"label":"Gallery","href":"/gallery"}]},{"title":"Service Areas","links":[{"label":"All Service Areas","href":"/service-areas"},{"label":"Northern NJ","href":"/contact?area=northern-nj"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Blog","href":"/blog"},{"label":"Contact","href":"/contact"}]}],
    footerVariants: [],
    backgroundColor: "#171513",
    logoImageSrc: "/assets/brand/logo.png",
    contact: {"phone":"+19739167868","serviceAreas":["Basking Ridge, NJ","Belleville, NJ","Bernardsville, NJ","Bloomfield, NJ","Chatham, NJ","Clifton, NJ","Englewood Cliffs, NJ","Florham Park, NJ","Franklin Lakes, NJ","Kearny, NJ"]},
    legal: "© 2026 Daniell's Auto Care. All rights reserved.",
  },
};
