/**
 * The client's photographs from her previous website, served through /api/img.
 * They were the stand-ins until 10 Dec and are still listed on the internal overview (/bilder).
 */
export const EXISTING_SITE_IMAGE_IDS = [
  "94fca316-55fa-4db9-aa5e-2602d5566090",
  "a7575508-68c1-49b2-b8d6-c8360682f496",
  "e78b2c91-0a33-4395-a042-aa26a90fdc87",
  "2124f304-b8da-4bab-8351-1afd0eaa220e",
  "0ef3e258-7314-41b6-8a57-578aa6d76391",
  "72d7ff4b-52f9-41a9-8728-164ea265c5fd",
  "3ff0992a-521b-4e0b-93ef-ebf5f25fe8ab",
  "1b2da298-a61f-48d0-9a57-6e62b1b23268",
  "4d535d27-9861-42d2-b409-41097d651cd1",
  "320ad240-ef27-45a9-a3f1-24ddcb52268c",
  "1e712324-bfae-4a58-af82-fd34a6501e57",
  "92667a02-cf13-4580-8bee-3a604ca1db34",
  "2c70a7bb-c693-49c0-ac35-b4d7da2bdb2b",
  "17a5eeea-062a-45a9-90f0-a02f03048aa6",
  "b6c5b987-c149-4972-a80d-89ba4bd79c2e",
  "e6af88e6-43a0-46f2-9c44-7c9117e31c03",
  "3195269a-eddf-46c7-b0d6-981cdc609772",
];

export const img = (id: string, w = 1400, ar = "4:5", grade: "warm" | "portrait" | "" = "") =>
  `/api/img/${id}?w=${w}&ar=${ar}${grade ? `&grade=${grade}` : ""}`;

/**
 * The client's new photographs for the website (sent 9 Dec, placements from her file names,
 * then her own selection of 11 Dec from the photo options page and her corrections of 12 Dec:
 * A1, B1, C5, D1, E1, F2, G1).
 * One tone setting per photo series so a series looks the same on every page (her wish, 12 Dec):
 *   cream waistcoat with gold buttons (home-hero, home-story, home-speaking, offer-hero, about-2023, about-2025): darker 0.90, contrast 1.12
 *   brown pinafore with white collar (offer-quote, offer-story, about-2026): darker 0.95, contrast 1.12
 * They are cropped to their place and stored in /public/media (the older /api/img pictures come from
 * her public website).
 * The crops are made by a small script kept outside the repo; bump V when a file is replaced.
 */
const V = 5;
const media = (name: string) => `/media/${name}.jpg?v=${V}`;

export const PHOTOS = {
  /** "HeaderHomepage" */
  hero: media("home-hero"),
  /** "SelbstvorstellungHomepage": she is centred and three gold buttons show (12 Dec; the closer crop of 11 Dec was too tight) */
  story: media("home-story"),
  /** "speaking5favorite…" (her choice C5, 12 Dec). "speaking1favorite" (C1), edited the same way, is kept as
      home-speaking-c1.jpg so she can swap it herself later. */
  speaking: media("home-speaking"),
  /** faint ground behind the Haltung claim: back to the picture from her previous website that stood here
      (and on the blog) until 10 Dec; her wish of 11 Dec. The golden canvas (home-haltung.jpg) is kept in /public/media. */
  haltung: img(EXISTING_SITE_IMAGE_IDS[5], 1800, "16:7", "warm"),
  /** faint ground behind the final call to action: "Readyforyournewreality_2Start" (in 1 her face would sit behind the button) */
  cta: media("home-cta"),
  /** the same photo cut 6:5 for phones, where the card is nearly square (12 Dec: the wide cut showed only her face there) */
  ctaPhone: media("home-cta-m"),
};

/** 1:1 offer page */
export const OFFER_PHOTOS = {
  /** top of the page, in the arch: "HeaderOffersPage.final.favorite", whole upper body with three gold buttons (12 Dec) */
  intro: media("offer-hero"),
  /** beside the quote: "ascendancyzitat.final", more contrast (12 Dec) */
  quote: media("offer-quote"),
  /** golden box above "Beyond the mental work": "beyondthemental2.favorite" (her selection F2, 11 Dec) */
  frame: media("offer-frame"),
  /** behind "Nach unserer Zusammenarbeit": the golden canvas without people (our pick, she named none) */
  ground: media("offer-ground"),
  /** behind the pain points: "SpiegelnsichfolgendeMusterbeidirwieder" */
  pain: media("offer-pain"),
  /** the same photo cut upright for phones, so the pearl buttons of the sleeve show beside her curls (12 Dec) */
  painPhone: media("offer-pain-m"),
  /** self-presentation further down, in the arch since 12 Dec: "SelbstvorstellungOffersPage" */
  story: media("offer-story"),
  /** featured image of the first blog article: "Blogfoto" */
  blog: media("blog-featured"),
};

/** About page: one picture per stage of the journey (2023, 2025, 2026, Heute).
    The same four are used between the text on phones, so nothing is loaded twice.
    Her selection of 11 Dec: 2023 is now "where_" cropped close (at most three golden buttons, darker, more contrast),
    2025 is darker with more contrast, Heute is IMG_0517 (her other candidate, IMG_0526, is opt-about-heute-2.jpg). */
export const ABOUT_STAGE_PHOTOS = [media("about-2023"), media("about-2025"), media("about-2026"), media("about-heute")];
