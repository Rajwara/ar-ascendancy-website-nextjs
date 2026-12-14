import type { Metadata } from "next";
import Header from "@/components/Header";
import Reveal, { Line } from "@/components/Reveal";
import Stagger from "@/components/Stagger";
import Drift from "@/components/Drift";
import Arrow from "@/components/Arrow";
import Faq from "@/components/Faq";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import { PHOTOS } from "@/lib/images";
import { CALENDLY, SPEAKING_MAIL_EN } from "@/lib/links";

/* English version of the homepage (app/page.tsx): same layout and classes, translated text.
   The German homepage file itself is untouched. Lines the client wrote in English stay as they are.
   Her German keyword "Führungskräfte Coaching" is rendered as "Executive Coaching". */

export const metadata: Metadata = {
  title: "A.R. ASCENDANCY — Executive Coaching, Consulting, Mentoring & Strategic Advisory",
  description:
    "As a consultant, mentor & strategic advisor, I support people who want change in finding clarity, making confident decisions and leading themselves.",
};

const FAQ = [
  {
    q: "Who is the Executive Coaching suited for?",
    a: "For executives, self-employed professionals and successful people who notice that their current reality no longer fits what they want to build. Especially when a lot of reflection has already happened, but decisions, patterns or changes have not yet truly been put into practice in everyday life.",
  },
  {
    q: "Do you only work with executives?",
    a: "No. I also work with self-employed professionals and other successful people who want to realign themselves personally or professionally. The common denominator is not the job title, but the willingness to take responsibility for your own change.",
  },
  {
    q: "How does your work differ from classic executive coaching?",
    a: "I bring in my own perspective, challenge existing ways of thinking and combine strategic clarity with deep personal change. The decision always remains yours.",
  },
  {
    q: "Which decision-making methods do you use?",
    a: "I do not work with one rigid method. Depending on the situation, I combine shifts in perspective, structured reflection, Decision Making, Mental Reconditioning and Mental Rehearsal. The aim is not only to understand decisions rationally, but also to carry them inwardly and act on them consistently.",
  },
  {
    q: "How do decision-making methods help with change?",
    a: "Decision-making methods help you weigh options more clearly, make inner conflicts visible and consciously choose your own direction. What matters afterwards is holding that decision through uncertainty and change as well.",
  },
];

const OFFERS = [
  {
    title: "Executive Coaching for individuals, self-employed professionals & executives",
    paras: [
      "1:1 Executive Coaching - Consulting, Mentoring & Strategic Advisory for people who, despite outward success, sense that their current reality no longer fits them.",
      "Based on Mental Reconditioning and decision-making methods, I guide you to decide more clearly, lead yourself more consciously and change deeply rooted patterns for good.",
    ],
  },
  {
    title: "Executive Coaching for executives & teams",
    paras: [
      "Executive Coaching - Consulting, Mentoring & Strategic Advisory for companies, executives and teams who want to strengthen conscious self-leadership, clear decision-making and lasting change in a targeted way.",
      "I combine Mental Reconditioning with decision-making methods and guide change individually and hands-on.",
      "Individually as a 1:1 collaboration or as team work.",
    ],
  },
];

export default function HomeEn() {
  return (
    <div lang="en">
      <Header lang="en" />
      <Drift />

      <main>
        {/* ───────────────────────── HERO ───────────────────────── */}
        <section className="mx-auto max-w-[1400px] px-6 pb-24 pt-8 md:px-10 md:pb-32 md:pt-12 lg:px-14 lg:pt-16">
          <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-20">
            <Reveal variant="image" className="mat md:col-span-6 lg:col-span-5">
              <figure className="frame drift ratio w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={PHOTOS.hero} alt="Alina Rogall, Founder & CEO A.R. ASCENDANCY" fetchPriority="high" />
              </figure>
            </Reveal>

            <div className="hero-copy md:col-span-6 lg:col-span-6 lg:col-start-7">
              <Reveal as="h1" variant="lines" delay={80} className="display hero-h1 text-[1.9rem] leading-[1.2] text-brown sm:text-[2.2rem] lg:text-[2.6rem] xl:text-[2.85rem]">
                <Line>Executive Coaching -</Line>
                <Line>CONSULTING, MENTORING</Line>
                <Line>&amp; STRATEGIC ADVISORY</Line>
              </Reveal>

              <Reveal delay={360}>
                <div className="rule rule-draw mt-9 w-16" />
                <p className="copy measure mt-9">
                  As a consultant, mentor &amp; strategic advisor, I support people who want change
                  in finding clarity, making confident decisions and leading themselves.
                </p>
                <p className="copy measure mt-5">
                  My mission is to guide you in reaching this high standard.
                </p>
              </Reveal>

              <Reveal delay={480}>
                {/* the signature sits centred under the claim (client, 12 Dec) */}
                <div className="hero-sign mt-9">
                  <p className="text-[1.1rem] font-semibold tracking-[0.01em] text-brown">
                    Think consciously. Change everything.
                  </p>
                  <p className="script mt-3 text-[2rem] text-burgundy md:text-[2.2rem]" aria-label="Her Ascendancy">
                    Her Ascendancy
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={200} className="mt-16 flex flex-col items-center gap-5 text-center md:mt-20">
            <span className="label-strong text-brown">Ready to meet the standard?</span>
            <a href={CALENDLY} className="btn btn-solid" title="Free initial consultation – Calendly">
              Book a free initial consultation
              <Arrow />
            </a>
          </Reveal>
        </section>

        {/* ───────────────────────── STATEMENT ───────────────────────── */}
        <section id="haltung" className="haltung relative overflow-hidden bg-cream-soft">
          <div className="haltung-bg" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTOS.haltung} alt="" loading="lazy" />
          </div>
          <div className="relative mx-auto max-w-[1400px] px-6 py-24 text-center md:px-10 md:py-36 lg:px-14">
            <Reveal>
              <span className="label text-brown-soft">Clarity - Decision - Ascent</span>
            </Reveal>
            <Reveal as="p" variant="lines" delay={120} className="display lines-flow-sm mx-auto mt-7 max-w-[900px] text-[1.8rem] leading-[1.3] text-brown sm:text-[2.2rem] lg:text-[2.8rem]">
              <Line>Clarity that sustains decisions</Line>
              <Line>and transforms leadership.</Line>
            </Reveal>
          </div>
        </section>

        {/* ───────────────────────── OFFERS — two introductions, side by side ───────────────────────── */}
        <section id="angebote" className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-36">
          <Reveal as="h2" variant="lines" className="display lines-flow-sm text-center text-[1.5rem] leading-[1.15] text-brown max-[340px]:text-[1.4rem] sm:text-[2rem] md:text-[2.6rem] lg:text-[3rem]">
            <Line>For people in decision-making positions</Line>
          </Reveal>

          <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-8">
            {OFFERS.map((o, i) => (
              <Stagger key={o.title} as="article" className="offer-panel" base={i * 120}>
                <div data-s="rule" className="rule-accent" />
                <h3 data-s className="display-sm mt-8 text-[1.5rem] leading-[1.22] text-brown lg:text-[1.75rem]">
                  {o.title}
                </h3>
                {o.paras.map((p, j) => (
                  <p key={j} data-s className={`copy measure ${j ? "mt-5" : "mt-7"}`}>
                    {p}
                  </p>
                ))}
              </Stagger>
            ))}
          </div>

          <Stagger className="mt-14 flex flex-col items-center gap-6 md:mt-16">
            <a data-s href="/en/offers" className="textlink" title="To the offers">
              Learn more
              <Arrow />
            </a>
            <a data-s href={CALENDLY} className="btn btn-solid" title="Free initial consultation – Calendly">
              Book a free initial consultation
              <Arrow />
            </a>
          </Stagger>
        </section>

        {/* ───────────────────────── STORY — with photo and signature ───────────────────────── */}
        <section id="ueber-mich" className="bg-cream-soft">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40">
            <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
              <div className="story-copy md:col-span-7 lg:col-span-6">
                <Reveal as="p" variant="lines" className="display story-h lines-flow-sm text-[1.65rem] leading-[1.35] text-brown sm:text-[1.9rem] lg:text-[2.3rem]">
                  <Line>I know what it’s like to leave</Line>
                  <Line>a familiar reality before the next</Line>
                  <Line>one is fully visible.</Line>
                </Reveal>
                <Reveal delay={200}>
                  <div className="rule rule-draw mt-9 w-16" />
                  <p className="copy measure mt-9">
                    This is exactly what <strong className="font-semibold">A.R. ASCENDANCY</strong> grew out
                    of: seeing clearly, deciding consciously and holding your own direction until change
                    becomes lived reality.
                  </p>
                </Reveal>
                <Reveal delay={320}>
                  <div className="mt-9">
                    <p className="text-[1.05rem] font-semibold text-brown">Alina Rogall</p>
                    <p className="mt-1 text-[0.95rem] text-brown-soft">Founder &amp; CEO, A.R. ASCENDANCY <span className="mx-1 text-gold-line">•</span> Berlin</p>
                  </div>
                  <a href="/en/about" className="textlink mt-9" title="To the About page">
                    Read my story
                    <Arrow />
                  </a>
                </Reveal>
              </div>

              <Reveal variant="image" delay={120} className="mat is-left w-full md:col-span-5 md:ml-auto md:max-w-[440px] lg:col-span-4 lg:col-start-9">
                <figure className="frame drift ratio w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={PHOTOS.story} alt="Alina Rogall" loading="lazy" />
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────────────────────── SPEAKING & PODCASTS ───────────────────────── */}
        <section id="speaking" className="scroll-mt-24">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40">
            <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
              <Reveal variant="image" className="mat is-left w-full md:col-span-5 md:max-w-[460px] lg:col-span-5">
                <figure className="frame drift ratio w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={PHOTOS.speaking} alt="Alina Rogall" loading="lazy" />
                </figure>
              </Reveal>

              <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
                <Reveal as="h2" variant="lines" className="display text-[2.2rem] leading-[1.08] text-brown lg:text-[2.9rem]">
                  <Line>Speaking &amp; Podcasts</Line>
                </Reveal>
                <Reveal delay={160}>
                  <div className="rule rule-draw mt-8 w-16" />
                  <p className="copy measure mt-8">
                    For stages, interviews and conversations about my work and about me as a person that
                    open up new perspectives on mindset, decisions, self-leadership and change.
                  </p>
                </Reveal>
                <Reveal delay={280}>
                  <a href={SPEAKING_MAIL_EN} className="btn btn-champagne mt-10">
                    Podcast &amp; speaking inquiries
                    <Arrow />
                  </a>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────────── NEWSLETTER ───────────────────────── */}
        <section id="newsletter" className="px-4 md:px-8 lg:px-12">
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

        {/* ───────────────────────── FAQ ───────────────────────── */}
        <section id="faq">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40">
            <div className="grid gap-12 md:grid-cols-12 md:gap-10">
              <Reveal className="md:col-span-4 lg:col-span-3">
                <h2 className="display text-[2.2rem] leading-[1.08] text-brown lg:text-[2.9rem]">FAQ&apos;s</h2>
                <div className="rule rule-draw mt-8 w-16" />
              </Reveal>
              <Reveal delay={120} className="md:col-span-8 lg:col-span-8 lg:col-start-5">
                <Faq items={FAQ} />
              </Reveal>
            </div>
          </div>

          {/* ───────────────────────── FINAL CTA ───────────────────────── */}
          <div className="px-4 pb-5 md:px-8 md:pb-8 lg:px-12">
            <Stagger className="cta-card newsletter-band mx-auto max-w-[1400px] text-brown">
              {/* faint photograph behind the call to action, as behind the Haltung claim (client 3 Dec) */}
              <div className="haltung-bg on-band" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <picture>
                  <source media="(max-width: 639.98px)" srcSet={PHOTOS.ctaPhone} />
                  <img src={PHOTOS.cta} alt="" loading="lazy" />
                </picture>
              </div>
              {/* heading and button sit side by side only where both fit (from 1280px); below that the button goes under the heading */}
              <div className="grid gap-10 px-6 py-16 md:px-14 md:py-24 lg:px-20 lg:py-28 xl:grid-cols-12 xl:gap-8">
                <div className="xl:col-span-7">
                  <p data-s className="display text-[2.15rem] leading-[1.05] text-brown sm:text-[2.7rem] lg:text-[3.5rem]">
                    Ready for your
                    <br />
                    new reality?
                  </p>
                </div>
                <div className="flex xl:col-span-5 xl:col-start-8 xl:items-end xl:justify-end">
                  <a data-s href={CALENDLY} className="btn btn-solid" title="Free initial consultation – Calendly">
                    Book a free initial consultation
                    <Arrow />
                  </a>
                </div>
              </div>
            </Stagger>
          </div>
        </section>
      </main>

      <Footer lang="en" />
    </div>
  );
}
