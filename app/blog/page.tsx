import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Stagger from "@/components/Stagger";
import Arrow from "@/components/Arrow";
import Newsletter from "@/components/Newsletter";
import { OFFER_PHOTOS } from "@/lib/images";
import { BLOG_DEMO } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Blog | A.R. ASCENDANCY",
  description:
    "Der Blog von A.R. ASCENDANCY: Beiträge von Alina Rogall zu Klarheit, Entscheidungen, Selbstführung und Veränderung.",
};

/* Layout after the client's example (her screenshot "Blog-Designbeispiel", 29 Nov):
   the newest article large at the top with its picture shown whole and the text card beside it,
   the other articles beneath in rows of three.
   Only her first article exists so far — the three cards below are marked placeholders.
   The newsletter block is the one from the homepage, unchanged: readers of an article are the
   people most likely to subscribe. */

const FEATURED = {
  title: "Warum Erholung nicht reicht, wenn du anschließend in dasselbe System zurückkehrst",
  // the opening lines of her article, unchanged
  excerpt:
    "Du kommst nach ein oder zwei Wochen zurück und bist nach dem Urlaub wieder erschöpft. Hello, Post-Holiday-Syndrom. Doch vielleicht liegt es nicht daran, dass du dich im Urlaub falsch erholt hast.",
  // 714 words in her text
  minutes: 4,
  href: BLOG_DEMO,
};

const WRAP = "mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14";

export default function BlogIndex() {
  return (
    <>
      <Header current="Blog" />

      <main className="sub">
        <section className={`${WRAP} pb-24 pt-10 md:pb-32 md:pt-16`}>
          <Reveal>
            <h1 className="display text-[3rem] leading-[1] text-brown sm:text-[4.2rem] lg:text-[5.4rem]">Blog</h1>
            <div className="rule rule-draw mt-8 w-20" />
          </Reveal>

          {/* ───────── Neuester Beitrag: das Beitragsbild ganz gezeigt, die Textkarte daneben ───────── */}
          <article className="post-feature mt-12 md:mt-16">
            <Reveal variant="image" className="post-feature-img mat">
              <a href={FEATURED.href} className="frame is-whole block" aria-hidden="true" tabIndex={-1}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={OFFER_PHOTOS.blog} alt="" width={1500} height={2096} fetchPriority="high" />
              </a>
            </Reveal>
            <div className="post-feature-card">
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <span className="label text-burgundy">Neuester Beitrag</span>
                <span className="label text-brown-soft">{FEATURED.minutes} Min. Lesezeit</span>
              </div>
              <div className="rule-accent mt-6" />
              <h2 className="display mt-7 text-[1.6rem] leading-[1.16] text-brown md:text-[1.95rem] xl:text-[2.3rem]">
                <a href={FEATURED.href} className="post-title-link">
                  {FEATURED.title}
                </a>
              </h2>
              <p className="mt-5 text-[1rem] leading-[1.75] text-brown-soft lg:text-[1.05rem]">{FEATURED.excerpt}</p>
              <a href={FEATURED.href} className="btn btn-solid mt-8">
                Weiterlesen
                <Arrow />
              </a>
            </div>
          </article>

          {/* ───────── Weitere Beiträge: Dreierreihe ───────── */}
          <div className="post-more mt-24 md:mt-32">
            <h2 className="gold-line-title is-left">
              <span>Weitere Beiträge</span>
            </h2>
            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <article key={n} className="post-card is-placeholder">
                  <div className="post-card-img" aria-hidden="true">
                    <Image src="/logo/monogram-original@2x.png" alt="" width={654} height={660} unoptimized />
                    <span>Beitragsbild</span>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <span className="label text-brown-soft">Datum</span>
                    <span className="label text-brown-soft">Lesezeit</span>
                  </div>
                  <h3 className="display mt-4 text-[1.35rem] leading-[1.22] text-brown">Titel deines nächsten Artikels</h3>
                  <p className="mt-3 text-[0.97rem] leading-[1.7] text-brown-soft">
                    Hier stehen automatisch die ersten Zeilen des Artikels, zwei bis drei Zeilen lang.
                  </p>
                  <span className="textlink mt-5">
                    Weiterlesen
                    <Arrow />
                  </span>
                </article>
              ))}
            </div>
          </div>

          <aside className="mx-auto mt-16 max-w-[820px] border border-dashed border-gold-line bg-cream-soft px-6 py-7 md:mt-20 md:px-10 md:py-8">
            <span className="label text-brown-soft">Hinweis zur Vorschau · nicht Teil der Seite</span>
            <p className="mt-4 text-[0.98rem] leading-[1.75] text-brown">
              Die drei unteren Karten sind Platzhalter. Sobald du weitere Artikel veröffentlichst, erscheinen sie hier
              von selbst: der neueste groß oben, die anderen darunter in Dreierreihen, jeweils mit Beitragsbild, Datum,
              Lesezeit, Titel und den ersten Zeilen.
            </p>
          </aside>
        </section>

        {/* ───────── Newsletter — der Block der Startseite ───────── */}
        <section className="bg-cream-soft px-4 py-5 md:px-8 md:py-8 lg:px-12">
          <Stagger className="newsletter-band mx-auto max-w-[1400px]">
            <div className="grid items-center gap-12 px-8 py-16 md:grid-cols-12 md:gap-10 md:px-14 md:py-24 lg:px-20">
              <div className="md:col-span-6 lg:col-span-5">
                <span data-s className="label text-brown-soft">
                  Newsletter
                </span>
                <p data-s className="display mt-6 text-[2.2rem] italic leading-[1.12] text-brown lg:text-[3rem]">
                  Think consciously.
                  <br />
                  Stay connected.
                </p>
              </div>
              <div data-s className="md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7">
                <Newsletter />
              </div>
            </div>
          </Stagger>
        </section>
      </main>

      <Footer />
    </>
  );
}
