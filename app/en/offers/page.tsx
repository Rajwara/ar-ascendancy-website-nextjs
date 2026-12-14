import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal, { Line } from "@/components/Reveal";
import Rich from "@/components/Rich";
import Drift from "@/components/Drift";
import ScrollLine from "@/components/ScrollLine";
import Stagger from "@/components/Stagger";
import Arrow from "@/components/Arrow";
import Faq, { type FaqEntry } from "@/components/Faq";
import Steps from "@/components/Steps";
import BindingBox from "@/components/BindingBox";
import OfferPlans from "@/components/OfferPlans";
import { OFFER_PHOTOS } from "@/lib/images";
import { CALENDLY } from "@/lib/links";
import { PLANS_EN as PLANS, I18N_EN } from "@/lib/offers.en";

export const metadata: Metadata = {
  title: "Executive Coaching – Consulting, Mentoring & Strategic Advisory | A.R. ASCENDANCY",
  description:
    "Executive Coaching with Mental Reconditioning: Clarity Intensive, Ascent and Ascendancy – 1:1 guidance by Alina Rogall, Berlin.",
};

/* English version of the offer page (app/angebot/page.tsx): same layout and classes, translated text.
   Lines the client wrote in English stay as they are. Her German keywords are rendered as
   "Executive Coaching" (Coaching von Führungskräften) and "Resilience Coaching" (Resilienz Coaching).
   Her bold and underlined words are carried over to the matching English words. */

const PATTERNS = [
  "You do not recognize your own needs or **do not prioritize yourself?**",
  "You **distract yourself** so that you do not have to deal with your true needs",
  "Do **certain ways of thinking and reacting** keep leading you back into the old?",
  "Do the **same conflicts** come up again and again?",
  "**Are you stuck in a system you created** that makes you unhappy and does not fit your true self?",
  "Do you suffer from **physical complaints** and inner tension?",
  "You are **successful** in your job and **still dissatisfied**?",
  "You have already done **a lot of inner work** and still **nothing has changed on the outside?**",
];

/* On wide screens the explanations sit under the stations (JOURNEY_TEXT below). On phones and tablets the
   stations run down the page, so each explanation is shown with its own station (`lead` + `text`).
   The third explanation covers "Conscious Leadership" and "Change" together and closes that pair. */
const JOURNEY = [
  { title: "Mindset & Clarity", text: "You recognize what is really there right now and what limits you in your thinking." },
  { title: "Decision", lead: "Decision Making", text: "Clarity is followed by a conscious decision about what you want instead: your insight becomes your direction." },
  { title: "Conscious Leadership" },
  { title: "Change", lead: "Lead yourself through change with Mental Reconditioning", text: "You are able to carry the decision through the transition phase, instead of falling back into old patterns of thinking, deciding or behaving at the first resistance." },
  { title: "Embodiment", text: "You begin to truly embody this new way of thinking, deciding and acting." },
  { title: "Ascent", text: "the ascent into a new personal, mental and real way of leading your life." },
];

const JOURNEY_TEXT = [
  { t: "Mindset & Clarity", d: "You recognize what is really there right now and what limits you in your thinking." },
  { t: "Decision Making", d: "Clarity is followed by a conscious decision about what you want instead: your insight becomes your direction." },
  { t: "Lead yourself through change with Mental Reconditioning", d: "You are able to carry the decision through the transition phase, instead of falling back into old patterns of thinking, deciding or behaving at the first resistance." },
  { t: "Embodiment", d: "You begin to truly embody this new way of thinking, deciding and acting." },
  { t: "Ascent", d: "the ascent into a new personal, mental and real way of leading your life." },
];

const METHODS = [
  {
    title: "Metacognition",
    sub: "become aware",
    text: "You recognize your automatic thoughts, reactions and behavior patterns instead of following them unconsciously.",
  },
  {
    title: "Deconditioning",
    sub: "break the old pattern",
    text: "You consciously interrupt your existing mental and emotional reaction patterns.",
  },
  {
    title: "Mental Rehearsal",
    sub: "create the new",
    text: "You repeatedly direct your attention to the way you want to think, decide and act in the future.",
  },
  {
    title: "Reconditioning",
    sub: "make the new familiar",
    text: "Through repetition, conscious decisions and new experiences, the new response becomes increasingly familiar and stable.",
  },
];

const RESILIENZ = [
  "Stress Resilience",
  "Resilience Coaching",
  "Nervous System",
  "Regeneration & Sleep",
  "Movement & Breathwork",
  "Conscious Daily Routines",
];

const OUTCOMES = [
  "you have **learned a conscious way of leading yourself** and how to **prioritize yourself.**",
  "You replace ingrained routines in your everyday life with **conscious routines** that are good for you.",
  "You carry the **change through the transition phase,** instead of turning back at the first resistance.",
  "You learn to redirect triggers deliberately and thereby make it possible to **decide freely**.",
  "You **break through old patterns** and thereby avoid recurring conflicts.",
  "Through self-reflection you gain **inner clarity** and a direction in which you want to develop.",
  "Through better access to yourself, you can **establish new ways of acting for the long term.**",
  "You develop a better understanding of your body’s signals and **learn to reduce stressful inner tension.**",
  "With the help of Mental Reconditioning we break through old limitations and **establish new, conscious patterns of thinking and behaving.**",
];

const FAQ: FaqEntry[] = [
  {
    q: "How exactly does Executive Coaching at A.R. ASCENDANCY work?",
    a: "Depending on the offer you choose, my Executive Coaching runs over **6 weeks, 12 weeks or 6 months**. In regular 1:1 sessions we work on clarity, decision-making, self-leadership and lasting change. **CLARITY INTENSIVE** focuses on one specific decision and first impulses from Mental Reconditioning. In **ASCENT** we go through the Mental Reconditioning process in much greater depth and accompany the implementation over 12 weeks. **ASCENDANCY** additionally combines the intensive 1:1 guidance over six months with the Secret Space and a long-term embodiment of your personal and professional change. Depending on the offer, the Clarity Mirror and personal Telegram support slots also accompany you between sessions.",
  },
  {
    q: "Who is Executive Coaching suited for?",
    a: "The work is aimed at executives, self-employed professionals and people with a high level of personal responsibility who carry a lot professionally and at the same time notice that certain ways of thinking, routines or inner patterns no longer fit their next stage of development.",
  },
  {
    q: "What is Mental Reconditioning?",
    a: "Mental Reconditioning describes a conscious process in which existing patterns of thinking, reacting and behaving are first recognized and then changed in a targeted way. In my work I combine Metacognition, Deconditioning, Mental Rehearsal and Reconditioning so that new ways of thinking and acting are not only understood but can be established for the long term.",
  },
  {
    q: "How is Mental Reconditioning used in our work together?",
    a: "Mental Reconditioning is tailored individually to your situation. We first look at which existing patterns shape your decisions and reactions, and then work on consciously anchoring new mental and practical ways of acting and putting them into practice in everyday life.",
  },
  {
    q: "What do you mean by Resilience Coaching?",
    a: "For me, Resilience Coaching does not mean having to endure more and more strain. Rather, it is about dealing more consciously with pressure, change and inner tension, perceiving your own resources and leading yourself clearly even in demanding phases.",
  },
  {
    q: "Can I also pay for Executive Coaching in installments?",
    a: "Yes, payment in installments is possible for all three offers. You will find the exact terms directly with the respective offer. Individual terms apply for companies and employer-funded Executive Coaching.",
  },
];

const WRAP = "mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14";

export default function OffersEn() {
  return (
    <>
      <ScrollLine />
      <Header current="1:1" lang="en" />
      <Drift />

      <main className="sub" lang="en">
        {/* ───────── 1 · Intro — Text links, Foto rechts (Miro) ───────── */}
        <section className={`${WRAP} pb-24 pt-8 md:pb-32 md:pt-14 lg:pt-20`}>
          <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
            <div className="hero-copy md:col-span-7">
              {/* one typography for the whole line, as on the homepage */}
              <Reveal as="h1" variant="lines" delay={80} className="display offer-h1 lines-flow-sm text-[1.5rem] leading-[1.2] text-brown">
                <Line>Executive Coaching -</Line>
                <Line>CONSULTING, MENTORING</Line>
                <Line>&amp; STRATEGIC ADVISORY</Line>
              </Reveal>
              <Reveal delay={360}>
                <div className="rule rule-draw mt-9 w-20" />
              </Reveal>
              <Reveal delay={420} className="measure mt-9 space-y-5">
                <p className="copy">
                  What if your current reality does not determine what is possible for you next? My work is about
                  seeing clearly what exists, without letting it limit you.
                </p>
                <p className="copy">
                  In my Executive Coaching with Mental Reconditioning, I guide you in a targeted way to break
                  through old perspectives and ways of thinking and to redefine what is possible for you.
                </p>
              </Reveal>
              <Reveal delay={520}>
                <a href={CALENDLY} className="btn btn-solid mt-10" title="Free initial consultation – Calendly">
                  Book a free initial consultation
                  <Arrow />
                </a>
              </Reveal>
            </div>
            <Reveal variant="image" delay={150} className="mx-auto w-full max-w-[420px] pr-4 pt-4 md:col-span-5 md:max-w-none md:pl-4 lg:pl-10">
              <div className="arch-wrap">
              <figure className="frame drift ratio">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={OFFER_PHOTOS.intro}
                  alt="Alina Rogall, Founder & CEO of A.R. ASCENDANCY"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </figure>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────── 2 · Muster — auf leisem Foto-Grund ───────── */}
        <section className="haltung relative overflow-hidden bg-cream-soft">
          <div className="haltung-bg phone-top" aria-hidden="true">
            <picture>
              <source media="(max-width: 639.98px)" srcSet={OFFER_PHOTOS.painPhone} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={OFFER_PHOTOS.pain} alt="" loading="lazy" />
            </picture>
          </div>
          <div className={`${WRAP} relative py-24 md:py-32`}>
            <Reveal className="text-center">
              <h2 className="display mx-auto max-w-[900px] text-[1.9rem] leading-[1.16] text-brown sm:text-[2.4rem] lg:text-[3rem]">
                Do you recognize yourself in these patterns?
              </h2>
            </Reveal>
            <Reveal delay={120} className="mx-auto mt-12 max-w-[1120px] md:mt-16">
              <ul className="dlist is-2col">
                {PATTERNS.map((t) => (
                  <li key={t}>
                    <Rich text={t} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ───────── 3 · So arbeite ich — Grafik 1 ───────── */}
        <section className={`${WRAP} py-24 md:py-32 lg:py-36`}>
          <Reveal className="max-w-[860px]">
            <h2 className="display text-[1.9rem] leading-[1.14] text-brown sm:text-[2.4rem] lg:text-[3rem]">
              This is how I work in my Executive Coaching:
            </h2>
            <div className="rule rule-draw mt-8 w-16" />
          </Reveal>
          <div className="mt-14 md:mt-20">
            <Steps items={JOURNEY} label="Mindset & Clarity to Ascent" />
          </div>
          <Reveal delay={160} className="explain-wide mt-12">
            <dl className="explain">
              {JOURNEY_TEXT.map((x) => (
                <div key={x.t}>
                  <dt>{x.t}</dt>
                  <dd>{x.d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* ───────── 4 · Zitat — Foto links, Zitat, CTA (Miro) ───────── */}
        <section className="bg-cream-soft">
          <div className={`${WRAP} py-24 md:py-32`}>
            <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-20">
              {/* no arch here (client feedback 29 Nov): the arch is for the photo at the top and, since 12 Dec, the self-introduction */}
              <Reveal variant="image" className="mat is-left mx-auto w-full max-w-[300px] md:col-span-4 md:max-w-none">
                <figure className="frame drift ratio" style={{ ["--ratio" as string]: "133.333%" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={OFFER_PHOTOS.quote} alt="Portrait of Alina Rogall" loading="lazy" className="h-full w-full object-cover" />
                </figure>
              </Reveal>
              <Stagger className="md:col-span-8">
                <figure>
                  <blockquote data-s className="quote-script">
                    “Ascendancy is what happens when clarity becomes a decision, a decision becomes embodied change,
                    and that change becomes your new reality.”
                  </blockquote>
                  <div data-s className="rule-accent mt-9" />
                  <figcaption data-s className="byline mt-6">
                    Alina Rogall <span className="mx-1 text-gold-line">•</span> Founder &amp; CEO, A.R. ASCENDANCY{" "}
                    <span className="mx-1 text-gold-line">•</span> Berlin
                  </figcaption>
                </figure>
                <div data-s className="mt-10">
                  <a href={CALENDLY} className="btn btn-solid" title="Link to Calendly">
                    Secure your free initial consultation
                    <Arrow />
                  </a>
                </div>
              </Stagger>
            </div>
          </div>
        </section>

        {/* ───────── 5 · Mental Reconditioning — Grafik 2 ───────── */}
        <section className={`${WRAP} py-24 md:py-32 lg:py-36`}>
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <Reveal className="md:col-span-5 lg:col-span-4">
              <h2 className="display text-[2rem] leading-[1.12] text-brown sm:text-[2.5rem] md:text-[2.2rem] lg:text-[clamp(2.2rem,3.45vw,3.1rem)]">
                Mental Reconditioning
              </h2>
              <div className="rule rule-draw mt-8 w-16" />
            </Reveal>
            <Reveal delay={120} className="space-y-5 md:col-span-7 lg:col-span-7 lg:col-start-6">
              {/* as in the German version: new line before "Step by step" and before "Metacognition" (.mr-flow) */}
              <p className="copy mr-flow">
                <span>
                  In my Executive Coaching I work with Mental Reconditioning. Together with my clients, I go back to
                  the origin of limiting patterns of thought and belief and change the inner foundation from which
                  their current reality emerged.
                </span>
                <span>
                  Step by step, using my methods of suggestion, autosuggestion and Mental Rehearsal, we build new
                  mental alignments and consciously anchor them.
                </span>
                <span>
                  Metacognition, Deconditioning, Mental Rehearsal and Reconditioning then together form the process
                  of change – from recognizing old patterns to consciously anchoring new ways of thinking, deciding
                  and behaving.
                </span>
              </p>
              <p className="copy">
                In summary, Mental Reconditioning forms the foundation of lasting self-leadership: you recognize
                deeply rooted patterns of thinking, judging and reacting, change automatic processes and develop the
                ability to lead yourself consciously, clearly and on your own responsibility.
              </p>
            </Reveal>
          </div>

          <div className="newsletter-band mt-16 px-6 py-12 md:mt-24 md:px-12 md:py-16 lg:px-16 lg:py-20">
            <Reveal>
              <h3 className="display max-w-[820px] text-[1.4rem] leading-[1.25] text-brown md:text-[1.85rem]">
                These are the Mental Reconditioning methods I use in my Executive Coaching:
              </h3>
            </Reveal>
            <div className="mt-12 md:mt-16">
              <Steps
                variant="rings"
                items={METHODS}
                label="Metacognition, Deconditioning, Mental Rehearsal, Reconditioning"
              />
            </div>
          </div>
        </section>

        {/* ───────── 6 · Goldener Rahmen: Resilienz Coaching | Foto | Women ───────── */}
        <section className="bg-cream-soft">
          <div className={`${WRAP} py-24 md:py-32`}>
            <Reveal className="gold-frame">
              <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] lg:gap-12 xl:gap-16">
                {/* left half: picture on top, text below — the picture takes up the difference so both columns end level */}
                <div className="flex flex-col">
                  <figure className="frame-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={OFFER_PHOTOS.frame} alt="Alina Rogall" loading="lazy" />
                  </figure>
                  <p className="mt-9 text-[1rem] tracking-[0.02em] text-brown-soft">Beyond the mental work..</p>
                  <h2 className="display mt-3 text-[1.75rem] leading-[1.16] text-brown md:text-[2.2rem]">
                    Resilience Coaching: Finish what you started!
                  </h2>
                  <div className="mt-8 space-y-5">
                    <p className="copy">
                      How clear, resilient and capable you are in business depends on the foundation you lay for
                      yourself in your everyday life.
                    </p>
                    <p className="copy">
                      That is why, alongside my Executive Coaching, individual aspects of a conscious way of living
                      also flow into our work together:
                    </p>
                  </div>
                  <ul className="dlist is-plain mt-6">
                    {RESILIENZ.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>

                <div className="gold-divider" aria-hidden="true" />

                <div>
                  <p className="text-[1rem] tracking-[0.02em] text-brown-soft">&amp; specially for Women:</p>
                  <h2 className="display mt-3 text-[1.75rem] leading-[1.16] text-brown md:text-[2.2rem]">
                    Cycle-Informed <span className="whitespace-nowrap">Self-Leadership</span> for the{" "}
                    <span className="whitespace-nowrap">Pre-menopausal</span> Years
                  </h2>
                  <div className="mt-8 space-y-5">
                    <p className="copy">
                      As a woman, self-leadership for me also means not blocking out your own body, but consciously
                      working with your own cycle: in the way you work, train, recover and eat.
                    </p>
                    <p className="copy">
                      I took part in a one-week seminar on fasting and nutrition with accompanying expert lectures,
                      fasted myself and then integrated the principles I learned into my everyday life. <span className="block" />
                      During the
                      fast I was very worried about losing existing muscle mass, because I deliberately went without
                      protein and creatine. I was surprised myself at how quickly my muscle building picked up again
                      afterwards.
                    </p>
                    <p className="copy">
                      I also personally experienced the <strong className="font-semibold">menstruation that followed</strong>{" "}
                      as <strong className="font-semibold">exceptionally light and pleasant</strong>. This experience
                      changed my view of how consciously nutrition, training, recovery and body awareness can be
                      included in your own self-leadership.
                    </p>
                  </div>
                  <p className="script mt-9 text-[1.6rem] !leading-[1.3] text-burgundy md:text-[1.9rem]">
                    Exactly this knowledge and my personal experience are my gift to you.
                  </p>
                </div>
              </div>

              <div className="mt-12 text-center md:mt-16">
                <p className="display mx-auto max-w-[900px] text-[1.35rem] leading-[1.35] text-brown md:text-[1.8rem]">
                  We then integrate exactly this into your own, personal weekly private &amp; business plan.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-x-9 gap-y-4">
                  <a href="#ascent" className="textlink">
                    To the Ascent offer
                    <Arrow />
                  </a>
                  <a href="#ascendancy" className="textlink">
                    To the Ascendancy offer
                    <Arrow />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────── 7 · Nach unserer Zusammenarbeit ───────── */}
        <section className="haltung relative overflow-hidden">
          {/* the photograph that used to sit behind the pain points (client feedback 29 Nov) */}
          <div className="haltung-bg on-cream" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={OFFER_PHOTOS.ground} alt="" loading="lazy" />
          </div>
          <div className={`${WRAP} relative py-24 md:py-32 lg:py-36`}>
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <Reveal className="md:col-span-5 lg:col-span-4">
              <div className="md:sticky md:top-36">
                <h2 className="display text-[1.9rem] leading-[1.14] text-brown sm:text-[2.3rem] md:text-[1.95rem] lg:text-[clamp(1.9rem,3.11vw,2.8rem)]">
                  After our work together in Executive Coaching:
                </h2>
                <div className="rule rule-draw mt-8 w-16" />
              </div>
            </Reveal>
            <Reveal delay={120} className="md:col-span-7 lg:col-span-7 lg:col-start-6">
              <ul className="dlist">
                {OUTCOMES.map((t) => (
                  <li key={t}>
                    <Rich text={t} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          </div>
        </section>

        {/* ───────── 8 · Story — Text links, Foto rechts (Miro) + CTA ───────── */}
        <section className="bg-cream-soft">
          <div className={`${WRAP} py-24 md:py-32`}>
            <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
              <Stagger className="md:col-span-7">
                <div data-s className="rule-accent" />
                {/* running text, not a headline — as in the German version */}
                <div className="mt-9 space-y-6">
                  <p data-s className="copy story-lead measure">
                    I know what it is like to leave a familiar reality before the next one is fully visible. Over
                    the years I have let go of relationships, habits, supposed securities and finally my career as a
                    civil servant in order to build a life that matches my own values and my vision.
                  </p>
                  <p data-s className="copy story-lead measure">
                    <strong className="font-semibold">A.R. ASCENDANCY</strong> grew out of this story: seeing
                    clearly, deciding consciously and holding your own direction until change becomes lived reality.
                  </p>
                </div>
                <div data-s className="mt-11 flex flex-col items-start gap-5">
                  <span className="label-strong text-brown">Ready to do the invisible work?</span>
                  <a href={CALENDLY} className="btn btn-solid" title="Link to Calendly">
                    Book your intensive 1:1 with me
                    <Arrow />
                  </a>
                </div>
              </Stagger>
              {/* in the round arch like the photo at the top of the page (client, 12 Dec) */}
              <Reveal variant="image" className="mx-auto w-full max-w-[420px] pr-4 pt-4 md:col-span-5 md:max-w-none md:pr-6">
                <div className="arch-wrap">
                  <figure className="frame drift ratio">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={OFFER_PHOTOS.story} alt="Alina Rogall" loading="lazy" className="h-full w-full object-cover" />
                  </figure>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────── 9–11 · Die drei Angebote ───────── */}
        <section id="angebote" className={`${WRAP} scroll-mt-24 py-24 md:py-32 lg:py-36`}>
          <Reveal className="text-center">
            <h2 className="display text-[2.1rem] leading-[1.1] text-brown sm:text-[2.8rem] lg:text-[3.6rem]">
              Executive Coaching
            </h2>
          </Reveal>

          {/* The offers are not wrapped in a scroll animation on purpose: stacked on a phone the block is
              many screens tall, and nothing may ever keep the offers from showing. */}
          <div className="mt-12 md:mt-16">
            <OfferPlans
              plans={PLANS}
              i18n={I18N_EN}
              binding={
                <BindingBox title="The following points are binding for all offers:">
                  <div className="grid gap-y-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="plan-h">Clarity Mirror</p>
                        <span className="pill-note">48 h response time</span>
                      </div>
                      <p className="plan-small mt-3">
                        Clarity Mirror means: even between our calls, you do not have to carry on alone for two weeks
                        with a question, an uncertainty or a specific situation. You can share it with me and receive my
                        perspective outside our sessions too. Here you are supported in recognizing recurring patterns
                        &amp; gaining clarity for your next steps.
                      </p>
                    </div>
                    <div className="@container">
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="plan-h">Telegram Support-Slot</p>
                        <span className="pill-note is-two">
                          <span>24 h response time</span>{" "}
                          <span>Monday-Friday</span>
                        </span>
                      </div>
                      <p className="plan-small mt-3">
                        a specific topic including my personal reply and a short follow-up.
                      </p>
                    </div>
                    <div>
                      <p className="plan-h">Investment</p>
                      <p className="plan-small mt-3">
                        After the contract is concluded, you receive your invoice. For a one-time payment, the total
                        amount is due within seven calendar days of the invoice date.
                      </p>
                    </div>
                    <div>
                      <p className="plan-small">
                        Once payment has been received, I will get in touch personally using the contact details you
                        provided. We then connect via Telegram and arrange your first session and the further dates
                        together.
                      </p>
                      <p className="plan-small mt-4">
                        Through our personal 1:1 chat you receive the agreed guidance between sessions. There I also
                        introduce you to using the Clarity Mirror as your personal space for reflection.
                      </p>
                    </div>
                  </div>
                </BindingBox>
              }
            />
          </div>

          {/* 11 · Ready to invest in yourself? — einmal für alle drei, danach je Angebot ein CTA */}
          <Reveal className="mt-20 md:mt-28">
            <p className="gold-line-title">
              <span>Ready to invest in yourself?</span>
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-6">
            {PLANS.map((p) => (
              <div key={p.id} data-s className="flex flex-col items-center gap-4 text-center">
                <span className="plan-name !text-[1rem]">{p.name}</span>
                <a href={CALENDLY} className="btn btn-solid btn-fit" title={`Link to Calendly – ${p.name}`}>
                  Book a free initial consultation
                  <Arrow />
                </a>
              </div>
            ))}
          </Stagger>
        </section>

        {/* ───────── 12 · FAQ's + 13 · Final CTA ───────── */}
        <section className="bg-cream-soft">
          <div className={`${WRAP} py-24 md:py-32`}>
            <div className="grid gap-12 md:grid-cols-12 md:gap-8">
              <Reveal className="md:col-span-4 lg:col-span-3">
                <h2 className="display text-[2.2rem] leading-[1.08] text-brown lg:text-[2.9rem]">FAQ&apos;s</h2>
                <div className="rule rule-draw mt-8 w-16" />
              </Reveal>
              <Reveal delay={120} className="md:col-span-8 lg:col-span-8 lg:col-start-5">
                <Faq items={FAQ} />
              </Reveal>
            </div>
          </div>

          <div className="px-4 pb-5 md:px-8 md:pb-8 lg:px-12">
            <Stagger className="cta-card newsletter-band mx-auto max-w-[1400px] text-brown">
              <div className="flex flex-col items-center gap-9 px-8 py-16 text-center md:px-14 md:py-24">
                <p data-s className="display text-[2.2rem] leading-[1.08] text-brown sm:text-[3rem] lg:text-[3.8rem]">
                  Ready for your new reality?
                </p>
                <a data-s href={CALENDLY} className="btn btn-solid btn-lg" title="Link to Calendly">
                  Book your free Client Check-In
                  <Arrow />
                </a>
              </div>
            </Stagger>
          </div>
        </section>
      </main>

      <Footer lang="en" />
    </>
  );
}
