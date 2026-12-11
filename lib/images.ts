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
 * The client's new photographs for the website (sent 9 Dec, placements from her file names).
 * They are cropped to their place and stored in /public/media (the older /api/img pictures come from
 * her public website).
 * The crops are made by a small script kept outside the repo; bump V when a file is replaced.
 */
const V = 3;
const media = (name: string) => `/media/${name}.jpg?v=${V}`;

export const PHOTOS = {
  /** "HeaderHomepage" */
  hero: media("home-hero"),
  /** "SelbstvorstellungHomepage" */
  story: media("home-story"),
  /** "speaking1favorite" (she sent five for this place; 2 is her other favourite) */
  speaking: media("home-speaking"),
  /** faint ground behind the Haltung claim: the golden canvas without people (our pick, she named none) */
  haltung: media("home-haltung"),
  /** faint ground behind the final call to action: "Readyforyournewreality_2Start" (in 1 her face would sit behind the button) */
  cta: media("home-cta"),
};

/** 1:1 offer page */
export const OFFER_PHOTOS = {
  /** top of the page, in the arch: "HeaderOffersPage.final.favorite" */
  intro: media("offer-hero"),
  /** beside the quote: "ascendancyzitat.final" */
  quote: media("offer-quote"),
  /** golden box above "Beyond the mental work": "beyondthemental1.favorite" */
  frame: media("offer-frame"),
  /** behind "Nach unserer Zusammenarbeit": the golden canvas without people (our pick, she named none) */
  ground: media("offer-ground"),
  /** behind the pain points: "SpiegelnsichfolgendeMusterbeidirwieder" */
  pain: media("offer-pain"),
  /** self-presentation further down: "SelbstvorstellungOffersPage" */
  story: media("offer-story"),
  /** featured image of the first blog article: "Blogfoto" */
  blog: media("blog-featured"),
};

/** About page: one picture per stage of the journey (2023, 2025, 2026, Heute), named by her per stage.
    The same four are used between the text on phones, so nothing is loaded twice.
    Note: her 2023 file is only 740 px wide; a larger original would be sharper on big screens. */
export const ABOUT_STAGE_PHOTOS = [media("about-2023"), media("about-2025"), media("about-2026"), media("about-heute")];
