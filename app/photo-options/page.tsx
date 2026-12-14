import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Arrow from "@/components/Arrow";
import HeaderHeightVar from "@/components/HeaderHeightVar";

/* ─── Photo options, round 3 (client, 12 Dec) ─────────────────────────────────────────────────────────
   A review page for Alina, not part of the website and not linked in the menu.
   Round 1 (11 Dec) showed every photo section with its possible photos; her selection and her corrections
   of 12 Dec are on the real pages (see lib/images.ts). One choice is still open: the "Heute" photo of the
   About page. She named IMG_0517 and IMG_0526, is not fully happy with IMG_0517 on desktop and asked how
   the other one looks, so both are shown here.
   Once she has chosen: put the chosen file in the place in lib/images.ts and delete this page,
   components/HeaderHeightVar.tsx, the "Photo options" CSS block and the unused public/media/opt-*.jpg files. */

export const metadata: Metadata = { title: "Photo options (review) | A.R. ASCENDANCY", robots: { index: false, follow: false } };

const m = (name: string) => `/media/${name}.jpg?v=2`;
const live = (name: string) => `/media/${name}.jpg?v=5`; // the file that is on the website now (same address as in lib/images.ts)
const WRAP = "mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14";
type P = { photo: string };

/* The "Heute" picture of the About page in its frame. On the About page it stands beside the last part
   of her story (desktop) or above it (phones). */
function AboutHeute({ photo }: P) {
  return (
    <section className={`${WRAP} py-20 md:py-28`}>
      <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
        <figure className="mx-auto w-full max-w-[380px] pl-5 md:col-span-5 md:max-w-[440px]">
          <div className="mat is-visible">
            <div className="frame ratio">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt="Alina Rogall" loading="lazy" />
            </div>
          </div>
        </figure>
        <div className="md:col-span-6 md:col-start-7">
          <p className="display text-[2.2rem] leading-none text-brown md:text-[2.8rem]">Heute</p>
          <div className="rule mt-7 w-16" />
          <p className="copy measure mt-7">
            This is the last of the four photos on the About page. It appears when the reader reaches “Heute” in your
            story.
          </p>
          <a href="/about" className="textlink mt-7">
            Open the About page
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

type Option = { src: string; file: string; note?: string };
type Group = { code: string; page: string; place: string; Section: (p: P) => React.ReactNode; options: Option[] };

const NOW = "on the website now";
const GROUPS: Group[] = [
  { code: "N", page: "About page", place: "The photo for “Heute”", Section: AboutHeute, options: [
    { src: live("about-heute"), file: "IMG_0517", note: NOW },
    { src: m("opt-about-heute-2"), file: "IMG_0526" },
  ] },
];
const code = (g: Group, i: number) => `${g.code}${i + 1}`;

const DONE = [
  { href: "/", label: "Homepage" },
  { href: "/angebot", label: "1:1 page" },
  { href: "/about", label: "About page" },
];

export default function PhotoOptions() {
  return (
    <>
      <Header />
      <HeaderHeightVar />

      <main className="opts">
        <section className={`${WRAP} pb-16 pt-10 md:pb-20 md:pt-16`}>
          <p className="label text-burgundy">Review page · not part of the website</p>
          <h1 className="display mt-6 text-[2.6rem] leading-[1.05] text-brown sm:text-[3.4rem] lg:text-[4.4rem]">Photo options</h1>
          <div className="rule mt-8 w-20" />
          <p className="copy measure mt-8">
            Thank you for your detailed feedback. Everything from it is on the website now: the looser crops with
            three gold buttons, the same contrast across each photo series, C5 for Speaking, and the round frame on
            the 1:1 page.
          </p>
          <ul className="opts-done mt-6">
            {DONE.map((d) => (
              <li key={d.href}>
                <a href={d.href} className="textlink">
                  {d.label}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
          <p className="copy measure mt-10">
            One choice is still open: the photo for “Heute” on the About page. You asked how the other photo would
            look, so both are shown below. Please tell us the code you prefer.
          </p>
          <ul className="opts-index mt-8">
            {GROUPS.map((g) => (
              <li key={g.code}>
                <a href={`#${g.code}`}>
                  <span className="opts-code">{g.code}</span>
                  <span>
                    <strong>{g.page}</strong> · {g.place}
                  </span>
                  <span className="opts-count">{g.options.map((_, i) => code(g, i)).join(" or ")}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {GROUPS.map((g) => (
          <div key={g.code} id={g.code} className="opts-group">
            <div className="opts-head">
              <div className={WRAP}>
                <span className="opts-code is-large">{g.code}</span>
                <h2 className="display text-[1.7rem] leading-[1.15] md:text-[2.3rem]">
                  {g.page}: {g.place}
                </h2>
                <p>2 versions, one below the other</p>
              </div>
            </div>
            {g.options.map((o, i) => (
              <div key={o.src} id={code(g, i)} className="opt">
                <div className="opt-bar">
                  <div className={`${WRAP} opt-bar-in`}>
                    <span className="opts-code">{code(g, i)}</span>
                    <span className="opt-what">
                      <strong>Version {code(g, i)}</strong>
                      {o.note ? ` · ${o.note}` : ""}
                    </span>
                    <span className="opt-file">Photo: {o.file}</span>
                  </div>
                </div>
                <g.Section photo={o.src} />
              </div>
            ))}
          </div>
        ))}
      </main>

      <Footer />
    </>
  );
}
