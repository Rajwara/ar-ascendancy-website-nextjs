import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Stagger from "@/components/Stagger";
import Arrow from "@/components/Arrow";
import Newsletter from "@/components/Newsletter";
import { OFFER_PHOTOS } from "@/lib/images";
import { BLOG_DEMO_EN } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Blog | A.R. ASCENDANCY",
  description:
    "The A.R. ASCENDANCY blog: articles by Alina Rogall on clarity, decisions, self-leadership and change.",
};

/* English version of the blog overview (app/blog/page.tsx): same layout and classes, translated text. */

const FEATURED = {
  title: "Why rest is not enough if you then return to the same system",
  // the opening lines of her article, translated
  excerpt:
    "You come back after a week or two and are exhausted again after your vacation. Hello, post-holiday syndrome. But perhaps it is not because you rested the wrong way on vacation.",
  minutes: 4,
  href: BLOG_DEMO_EN,
};

const WRAP = "mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14";

export default function BlogIndexEn() {
  return (
    <div lang="en">
      <Header current="Blog" lang="en" />

      <main className="sub">
        <section className={`${WRAP} pb-24 pt-10 md:pb-32 md:pt-16`}>
          <Reveal>
            <h1 className="display text-[3rem] leading-[1] text-brown sm:text-[4.2rem] lg:text-[5.4rem]">Blog</h1>
            <div className="rule rule-draw mt-8 w-20" />
          </Reveal>

          <article className="post-feature mt-12 md:mt-16">
            <Reveal variant="image" className="post-feature-img mat">
              <a href={FEATURED.href} className="frame is-whole block" aria-hidden="true" tabIndex={-1}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={OFFER_PHOTOS.blog} alt="" width={1500} height={2096} fetchPriority="high" />
              </a>
            </Reveal>
            <div className="post-feature-card">
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <span className="label text-burgundy">Latest article</span>
                <span className="label text-brown-soft">{FEATURED.minutes} min read</span>
              </div>
              <div className="rule-accent mt-6" />
              <h2 className="display mt-7 text-[1.6rem] leading-[1.16] text-brown md:text-[1.95rem] xl:text-[2.3rem]">
                <a href={FEATURED.href} className="post-title-link">
                  {FEATURED.title}
                </a>
              </h2>
              <p className="mt-5 text-[1rem] leading-[1.75] text-brown-soft lg:text-[1.05rem]">{FEATURED.excerpt}</p>
              <a href={FEATURED.href} className="btn btn-solid mt-8">
                Read more
                <Arrow />
              </a>
            </div>
          </article>

          <div className="post-more mt-24 md:mt-32">
            <h2 className="gold-line-title is-left">
              <span>More articles</span>
            </h2>
            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <article key={n} className="post-card is-placeholder">
                  <div className="post-card-img" aria-hidden="true">
                    <Image src="/logo/monogram-original@2x.png" alt="" width={654} height={660} unoptimized />
                    <span>Featured image</span>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <span className="label text-brown-soft">Date</span>
                    <span className="label text-brown-soft">Reading time</span>
                  </div>
                  <h3 className="display mt-4 text-[1.35rem] leading-[1.22] text-brown">Title of your next article</h3>
                  <p className="mt-3 text-[0.97rem] leading-[1.7] text-brown-soft">
                    The first lines of the article appear here automatically, two to three lines long.
                  </p>
                  <span className="textlink mt-5">
                    Read more
                    <Arrow />
                  </span>
                </article>
              ))}
            </div>
          </div>

          <aside className="mx-auto mt-16 max-w-[820px] border border-dashed border-gold-line bg-cream-soft px-6 py-7 md:mt-20 md:px-10 md:py-8">
            <span className="label text-brown-soft">Preview note · not part of the page</span>
            <p className="mt-4 text-[0.98rem] leading-[1.75] text-brown">
              The three lower cards are placeholders. As soon as you publish more articles, they appear here by
              themselves: the newest large at the top, the others below in rows of three, each with featured image,
              date, reading time, title and the first lines.
            </p>
          </aside>
        </section>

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
                <Newsletter lang="en" />
              </div>
            </div>
          </Stagger>
        </section>
      </main>

      <Footer lang="en" />
    </div>
  );
}
