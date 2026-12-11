import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Stagger from "@/components/Stagger";
import Arrow from "@/components/Arrow";
import StoryPanel from "@/components/StoryPanel";
import StoryBar from "@/components/StoryBar";
import { ABOUT_STAGE_PHOTOS } from "@/lib/images";
import { CALENDLY } from "@/lib/links";

/* English version of the About page — same layout as app/about/page.tsx, translated text.
   About page (second design, 7–9 Dec). The client chose it on 8 Dec; it replaces the first design.
   Her feedback of 7 Dec: the text kept changing position, the bold words felt heavy, and she had pictured
   "a block of text and a photo beside it", as on her Miro board.
   - One text column from the headline to the last line, always in the same place.
   - On desktop the photo stays beside the text. Each of the four stages (2023, 2025, 2026, Heute) has its own
     photo; it changes the moment the story reaches the next stage, together with the small timeline under it.
   - On phones the photos sit between the parts of the text, as before.
   - Her words, her bold and her line breaks are unchanged; bold is set lighter (see globals.css, .ab2). */

export const metadata: Metadata = {
  title: "About – Transformative Leadership at its highest level | A.R. ASCENDANCY",
  description:
    "Alina Rogall, Founder & CEO of A.R. ASCENDANCY: her story from Berlin in 2023 to founding her company – transformative leadership, self-leadership and emotional control.",
};

const B = ({ children }: { children: React.ReactNode }) => <strong>{children}</strong>;
const WRAP = "mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14";

const YEARS = ["2023", "2025", "2026", "Today"];
/** one picture per stage: it changes the moment the story reaches the next year */
const PANEL = [
  { src: ABOUT_STAGE_PHOTOS[0], alt: "Alina Rogall, Founder & CEO of A.R. ASCENDANCY" },
  { src: ABOUT_STAGE_PHOTOS[1], alt: "Alina Rogall" },
  { src: ABOUT_STAGE_PHOTOS[2], alt: "Alina Rogall" },
  { src: ABOUT_STAGE_PHOTOS[3], alt: "Alina Rogall" },
];

/** Phones and tablets have no room for the picture beside the text, so each stage opens with its own picture:
    the same four pictures in the same order as on desktop (client, 9 Dec). */
const StagePhoto = ({ i, children }: { i: number; children?: React.ReactNode }) => (
  <figure className={`ab2-inline-photo${i ? " is-stage" : ""}`}>
    <div className="mat is-visible">
      <div className="frame ratio">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PANEL[i].src} alt={PANEL[i].alt} loading={i ? "lazy" : "eager"} />
      </div>
    </div>
    {children}
  </figure>
);

export default function AboutEn() {
  return (
    <>
      <Header current="About" lang="en" />

      <main className="sub ab2" lang="en">
        <div className={`${WRAP} ab2-grid pb-20 pt-8 md:pb-28 md:pt-14 lg:pt-20`}>
          <StoryBar years={YEARS} />
          <div className="ab2-text">
            {/* opening */}
            <section data-scene data-photo="0" data-year="0" className="about-hero-copy">
              <h1 className="display about-h1 text-brown">
                  <span>Transformative Leadership</span> <span>at its highest level</span>
                </h1>
              <div className="rule mt-9 w-20" />
              <p className="about-open mt-10">
                In 2023 I moved to Berlin on my own: out of the familiar, out of supposed security and into a life
                that I could not yet grasp myself at that point.
              </p>
              <StagePhoto i={0}>
                <figcaption className="byline ab2-byline mt-6">
                  <span>
                    Alina Rogall <span className="mx-1 text-gold-line">•</span> Founder &amp; CEO,
                  </span>
                  <span>
                    A.R. ASCENDANCY <span className="mx-1 text-gold-line">•</span> Berlin
                  </span>
                </figcaption>
              </StagePhoto>
            </section>

            {/* 2023 */}
            <section data-scene data-photo="0" data-year="0" className="ab2-part is-year">
              <p className="ab2-year">2023</p>
              <div className="about-body">
              <p>
                The more time I spent in Berlin with myself, the more consciously I noticed what I had passed over for
                years: my body, my habits, my relationships and, finally, my entire way of living up to then.
              </p>
              <p>
                I changed my diet, began to train consistently, questioned my routines and withdrew more and more. I
                consumed different content, spent an incredible amount of time with myself and began to look at my
                own world of thought in a completely new way. This is exactly where transformative leadership took
                place.
              </p>
              <p className="about-say is-big">I was locked in. For years.</p>
              </div>
            </section>
            <section data-scene data-photo="0" data-year="0" className="ab2-part">
              <div className="about-body">
              <p>
                Through transformative leadership I came closer and closer to my inner self and my own spirituality.
                I also used <B>astrology as a personal instrument of self-reflection</B> and self-leadership. Through
                it I gained <B>profound perspective shifts</B> about myself, my relationships and my professional
                direction.
                <br />
                And the clearer I became, the less I could continue things just because they had once been part of
                my reality.
              </p>
              <p>
                <B>I began to let go. Without justification. From one day to the next.</B>
                <br />
                People. Relationships. Friendships. Habits. Ideas of what my life was supposed to look like. My
                standard: emotional control
                <br />
                And at some point this change became so radical that it felt as if my entire previous reality was
                being torn away from me. <B>I quit the Illusion!</B>
              </p>
              <p className="about-lead">But behind this development there was also a very wounded side of me:</p>
              <p>
                I grew up with difficult family experiences. Later I was also shaped by having no contact with my
                father for more than a decade. I was always a <B>daddy’s girl</B>, and so I learned{" "}
                <B>self-leadership</B> at a young age.
                <br />
                My grandma and my brother, on the other hand, were a big part of my childhood.
              </p>
              <p>
                <B>I also grew up with a great deal of lack. Material, but also mental.</B>
                <br />
                I was taught early on
                that lack is normal: that having little, expecting little and coming to terms with it is a natural
                part of life.
                <br />
                <B>For 25 years</B> exactly that was my <B>familiar reality</B>, because I lived
                according to the ideas of a formative caregiver. Until, years later, I began to consciously{" "}
                <B>brainwash</B> my <B>subconscious mind</B>: away from lack, into emotional control and a new inner
                reality.
              </p>
              </div>
            </section>
            <section data-scene data-photo="0" data-year="0" className="ab2-part">
              <div className="about-body">
              <p>For me there was only this one option, because I knew:</p>
              <p className="about-say is-pair">
                <span>Nobody’s coming to rescue you.</span> <span>You have to do this on your own.</span>
              </p>
              <p className="about-after-say">That was transformative leadership at the highest level.</p>
              <p>
                The longer I lived in Berlin and freed myself piece by piece from this imprint, the more something
                completely opposite arose in me: <B>true abundance.</B>
                <br />
                Not because suddenly everything was there on
                the outside.{" "}
                <B>
                  But because inwardly I had stopped making lack my normality and the limit of my future.
                </B>
                <br />
                With my self-leadership I began to think, to choose and finally also to create from a different inner
                foundation.
              </p>
              </div>
            </section>

            {/* 2025 */}
            <section data-scene data-photo="1" data-year="1" className="ab2-part is-year">
              <p className="ab2-year">2025</p>
              <StagePhoto i={1} />
              <div className="about-body">
              <p className="about-lead">
                At the end of 2025 my vision finally gained volume and direction. And at first I protected it
                completely for myself.
              </p>
              </div>
            </section>

            {/* 2026 */}
            <section data-scene data-photo="2" data-year="2" className="ab2-part is-year">
              <p className="ab2-year">2026</p>
              <StagePhoto i={2} />
              <div className="about-body">
              <p>
                In January 2026 I lost my grandma. <B>My childhood and my past caught up with me.</B>
                <br />
                Because self-leadership is lived everyday life for me, I packed my suitcase a week later and flew to
                Dubai alone for three weeks.
                <br />
                The mentality there resonated deeply with what I had long since established within myself:{" "}
                <B>Think bigger. Create on your own.</B> Seeing possibilities and not making the present reality the
                limit of what can emerge next.
              </p>
              <p>
                Because transformative leadership had long since become my own standard, I began to build{" "}
                <B>A.R. ASCENDANCY</B> as a solopreneurship only a few weeks later.
                <br />
                Without a financial safety net.
                <br />
                Without experience in building a company.
                <br />
                <B>Without telling my family or the people around me at the time:</B>
                <br />
                For months I deliberately worked in silence. Every evening, on top of my 40-hour week at the
                court.
              </p>
              <p className="about-aside">
                I call it <B>uncompromising self-commitment:</B> Go all in for yourself, everyyy time. Even when you
                have nothing and no one on your side!
              </p>
              <p>
                <B>I began founding on my iPad.</B> At that point I had no other means.
                <br />
                I mean: build from wherever you are. <B>My vision was big enough for that.</B>
              </p>
              <p>
                And I only told my mother and my brother about it when the big decisions had long been made: when{" "}
                <B>A.R. ASCENDANCY was already online and I had ended my status as a civil servant.</B>
              </p>
              <p>
                Because I knew: people who had not understood my pain or my direction before did not suddenly have to
                understand my new vision for it to be right for me.
              </p>
              </div>
            </section>
            <section data-scene data-photo="2" data-year="2" className="ab2-part">
              <div className="about-body">
              <p>
                In July, likewise in my founding year, I also <B>lost</B> my <B>father.</B>
                <br />
                <B>With that, my childhood and my old reality caught up with me once more with full force.</B>
                <br />
                But after every lesson comes a blessing:
                <br />
                In this loss, transformative leadership became completely real for me. I walked consciously through
                the pain and at the same time saw two versions of myself: the one I once was and the one I am
                today. And I knew that I welcome this new version of myself from the bottom of my heart - with
                everything it took to become her.
                <br />
                And today I am at a point where you get to read these lines from me.
              </p>
              </div>
              <div className="mt-10">
                <a href="/en/offers" className="btn btn-solid" title="To the offers page">
                  View my exceptional offers
                  <Arrow />
                </a>
              </div>
            </section>

            {/* today */}
            <section data-scene data-photo="3" data-year="3" className="ab2-part is-year">
              <p className="ab2-year">Today</p>
              <StagePhoto i={3} />
              <div className="about-body">
              <p className="about-lead">Today I have everything and commit out of choice, not out of neediness.</p>
              <p>
                <B>I can leave a reality before the next one is fully visible.</B>
                <br />
                And I can hold my direction even when no one stands beside me and says:
                <br />
                <em>This will work.</em>
                <br />
                For me, that is where emotional control shows.
              </p>
              <p>
                This is exactly what <B>A.R. ASCENDANCY</B> grew out of. Lived transformative leadership and the
                conviction that your current reality does not have to determine what is possible for you next.
              </p>
              <p>
                Today I work with people who sense that their current reality no longer fits what they actually want
                to build. People who are ready to look clearly, decide consciously and{" "}
                <B>take responsibility for their next version.</B>
              </p>
              <p>
                I want to pass on what I had to learn myself: creating clarity, deciding consciously{" "}
                <B>and holding your own direction until a vision becomes lived reality.</B>
              </p>
              <p className="about-say">Think consciously. Change everything.</p>
              <p>
                PS: Today I am in my late twenties, infinitely grateful and at the same time privileged to be able to
                pass exactly this on to you.
              </p>
              </div>
            </section>
          </div>

          <aside className="ab2-panel">
            <StoryPanel photos={PANEL} years={YEARS}>
              {/* always two lines, also on wide screens (client, 8 Dec) */}
              <p className="byline ab2-byline mt-6">
                <span>
                  Alina Rogall <span className="mx-1 text-gold-line">•</span> Founder &amp; CEO,
                </span>
                <span>
                  A.R. ASCENDANCY <span className="mx-1 text-gold-line">•</span> Berlin
                </span>
              </p>
            </StoryPanel>
          </aside>
        </div>

        {/* closing lines and signature: centred on a band of their own, as on the first About design (client, 8 Dec) */}
        <section className="ab2-claim">
          <div className={`${WRAP} py-24 text-center md:py-32`}>
            <p className="about-final-pre">
              I became the best version of myself.
            </p>
            <p className="display about-final">
              I became HER. Now I give her back to the world.
            </p>
            <p className="script about-sign">
              Her Ascendancy.
            </p>
          </div>
        </section>

        {/* ───────── Abschluss-CTA ───────── */}
        <section className="bg-cream-soft">
          <div className="px-4 pb-5 pt-5 md:px-8 md:pb-8 md:pt-8 lg:px-12">
            <Stagger className="cta-card newsletter-band mx-auto max-w-[1400px] text-brown">
              <div className="flex flex-col items-center gap-9 px-8 py-16 text-center md:px-14 md:py-24">
                <p data-s className="display text-[2.2rem] leading-[1.08] text-brown sm:text-[2.5rem] lg:text-[3rem]" lang="en">
                  Ready to step into your new reality?
                </p>
                <a data-s href={CALENDLY} className="btn btn-solid" title="Link to Calendly">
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
