/** One menu for every page (client feedback 29 Nov: "1:1" instead of "Angebot", "About" instead of
    "Über mich", "Speaking" back in). */
export const BLOG_DEMO = "/blog/nach-dem-urlaub-wieder-erschoepft";

/** The About page (/about) and the blog overview (/blog) exist as first designs but are not linked yet.
    Set to true once Penaxis has released them to the client: the menu, "Read my story" on the homepage
    and "Alle Beiträge" under the article then lead to them. */
export const NEW_PAGES_LIVE = true; // released to the client on 2 Dec
const ABOUT_HREF = NEW_PAGES_LIVE ? "/about" : "/#ueber-mich";
const BLOG_HREF = NEW_PAGES_LIVE ? "/blog" : BLOG_DEMO;

export type NavItem = { label: string; href: string; title?: string };

/** Header menu. The home entry is back at the client's request (3 Dec), in its short form "Start". */
export const NAV: NavItem[] = [
  { label: "Start", href: "/", title: "Startseite" },
  { label: "1:1", href: "/angebot", title: "1:1 – Angebotsseite" },
  { label: "About", href: ABOUT_HREF },
  { label: "Speaking", href: "/#speaking" },
  { label: "Blog", href: BLOG_HREF },
  { label: "Kontakt", href: "#kontakt" },
];
/** Footer navigation: the same entries as the header (client 3 Dec). */
export const FOOTER_NAV: NavItem[] = NAV;

/** English version: every German page has its English counterpart under /en. */
export const BLOG_DEMO_EN = "/en/blog/why-rest-is-not-enough";

export const NAV_EN: NavItem[] = [
  { label: "Home", href: "/en" },
  { label: "1:1", href: "/en/offers", title: "1:1 – offers" },
  { label: "About", href: "/en/about" },
  { label: "Speaking", href: "/en#speaking" },
  { label: "Blog", href: "/en/blog" },
  { label: "Contact", href: "#kontakt" },
];
export const FOOTER_NAV_EN: NavItem[] = NAV_EN;

/** German address ↔ English address of the same page (used by the DE | EN switch). */
const PAIRS: [string, string][] = [
  ["/", "/en"],
  ["/angebot", "/en/offers"],
  ["/about", "/en/about"],
  ["/blog", "/en/blog"],
  [BLOG_DEMO, BLOG_DEMO_EN],
  ["/impressum", "/en/legal-notice"],
  ["/datenschutz", "/en/privacy-policy"],
];

/** The same page in the other language; falls back to that language's homepage. */
export function otherLanguagePath(pathname: string, to: "de" | "en"): string {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const hit = PAIRS.find(([de, en]) => (to === "en" ? de === path : en === path));
  if (hit) return to === "en" ? hit[1] : hit[0];
  return to === "en" ? "/en" : "/";
}

/** @deprecated kept so older imports keep working */
export const SUBPAGE_NAV = NAV;
