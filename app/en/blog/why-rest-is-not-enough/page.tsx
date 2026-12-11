import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Arrow from "@/components/Arrow";
import { OFFER_PHOTOS } from "@/lib/images";

/* English version of the client's first article (app/blog/nach-dem-urlaub-wieder-erschoepft/page.tsx):
   same layout, translated text. "Urlaub" is "vacation" (American English, as in the rest of the English
   version); her own English phrases ("Hello, …", "Step by step", "One last shift:") are kept. */

const SEO_TITLE = "Exhausted again after your vacation? Why rest is not enough";
const META =
  "Exhausted again after your vacation? Find out why breaks alone are not enough if you then return to the same system.";
const H1 = "Why rest is not enough if you then return to the same system";
const IMG_ALT = "Calm interior in warm light";

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: META,
};

type Block = string | { list: string[] } | { strong: string; text: string };

const INTRO: Block[] = [
  "You come back after a week or two and are exhausted again after your vacation. Hello, post-holiday syndrome.",
  "But perhaps it is not because you rested the wrong way on vacation. Perhaps you are simply returning to a system that immediately claims your newly gained energy again.",
  "You slept, gained distance and perhaps felt, for the first time in months, how you are actually doing. But as soon as everyday life begins, the same routines take hold: the same responsibility, the same unspoken boundaries and the same expectations of yourself.",
];

const SECTIONS: { h2: string; blocks: Block[] }[] = [
  {
    h2: "When vacation becomes a maintenance window",
    blocks: [
      "During my time at the court I was able to observe this phenomenon again and again. When I asked colleagues whether they would be traveling, the answer was often the same: No. Just stay at home, sleep and get all the things done that they otherwise never get to.",
      "The work calendar was swapped for a private to-do list. Things left undone were caught up on, sleep was made up for and their own ability to function was slowly restored.",
      "Then they came back. Better rested. But not necessarily recovered.",
      "The vacation had enabled them to function in their everyday life again. But it had changed nothing about the conditions that had exhausted them so much in the first place.",
      "This is exactly where the difference between regeneration and restoration lies: you can regain your strength without changing anything about the system that regularly uses it up.",
      "The vacation then becomes a maintenance window between two phases of strain.",
    ],
  },
  {
    h2: "Why you often only notice your needs once you are exhausted",
    blocks: [
      "As long as you are able to perform, many signals can be ignored. You can compensate for tiredness, control inner tension and answer a lack of motivation with discipline.",
      "That does not make your needs disappear. They are simply given no room as long as your everyday life does not demand an immediate consequence from you.",
      "Only when your body forces you to stop does it become noticeable what you had previously managed to integrate into your daily routine: the constant tension, the irritability, the need to withdraw or the feeling of not really being able to switch off even in free moments.",
      "Then the impression quickly arises that you simply need more sleep, more distance or the next vacation.",
      "No recovery despite vacation can therefore mean that, for too long, your needs have only been considered where they do not affect your performance.",
      "You allow yourself rest so that you can give again afterwards. That way even the break serves your performance, while your own well-being still does not have the same standing as your responsibility.",
    ],
  },
  {
    h2: "Rest does not change the system",
    blocks: [
      "A break merely interrupts your everyday life. It does not renegotiate it.",
      "It changes neither your calendar nor your role. It does not state a boundary, does not end an obligation and does not take away a responsibility you have long since stopped wanting to carry.",
      "That is why you can feel lighter on vacation and be exhausted again after your vacation. Your rest was not ineffective, but your system is waiting for you unchanged.",
      "Perhaps...",
      {
        list: [
          "you keep having conversations that cost you strength.",
          "you keep up tasks that should long since have been delegated or ended.",
          "you fulfill expectations that no one openly places on you anymore, but that you yourself still treat as binding.",
        ],
      },
      "Your newly gained energy then does not flow into change. It is used to stabilize what already exists once again.",
      "Rest can show you what your life could feel like without constant pressure. But it cannot make the decision that would have to follow from that for you.",
    ],
  },
  {
    h2: "When regeneration becomes real change",
    blocks: [
      "There is one decisive question I would like to give you to take with you: What was I able to notice from a distance that I regularly pass over in everyday life?",
      "Perhaps on vacation you noticed how much calmer you become when you are not constantly reachable. How little you miss certain tasks. Or how heavily the mere thought of your return weighs.",
      "These perceptions are not temporary side effects of your time off. They are important information about the life you are returning to.",
      "Regeneration becomes change when you draw a consequence from this information:",
      {
        list: [
          "a boundary that is not only recognized inwardly but spoken out loud.",
          "a responsibility that you redistribute.",
          "a conversation that you no longer postpone.",
          "a structure that you no longer keep up just because it objectively works.",
        ],
      },
      "These insights are a chance to realign your existing system precisely. Step by step, so that the change also lasts in the long term.",
      { strong: "One last shift:", text: "Perhaps you do not need the next break." },
      "Rather, your everyday life needs change, so that you do not have to recover from it again and again.",
      "Which structure in your everyday life regularly uses up the energy you laboriously win back?",
    ],
  },
];

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) =>
        typeof b === "string" ? (
          <p key={i}>{b}</p>
        ) : "list" in b ? (
          <ul key={i}>
            {b.list.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            <strong>{b.strong}</strong> {b.text}
          </p>
        ),
      )}
    </>
  );
}

export default function BlogPostEn() {
  return (
    <div lang="en">
      <Header current="Blog" lang="en" />

      <main className="sub">
        <article>
          <header className="mx-auto max-w-[980px] px-6 pb-12 pt-10 text-center md:px-10 md:pb-16 md:pt-16">
            <Reveal>
              <span className="label text-brown-soft">Blog</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="display mt-7 text-[2.4rem] leading-[1.12] text-brown [text-wrap:balance] sm:text-[2.6rem] lg:text-[3.4rem]">
                {H1}
              </h1>
            </Reveal>
          </header>

          <Reveal variant="image" className="post-photo mx-auto px-6 md:px-8">
            <div className="frame is-whole">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={OFFER_PHOTOS.blog} alt={IMG_ALT} width={1500} height={2096} />
            </div>
          </Reveal>

          <div className="post mx-auto max-w-[760px] px-6 pb-20 pt-12 md:px-8 md:pb-28 md:pt-16" data-cap="2">
            <div className="post-body">
              <Blocks blocks={INTRO} />
              {SECTIONS.map((s) => (
                <section key={s.h2} className="contents">
                  <h2>{s.h2}</h2>
                  <Blocks blocks={s.blocks} />
                </section>
              ))}
            </div>
            <a href="/en/blog" className="textlink mt-14">
              All articles
              <Arrow />
            </a>
          </div>
        </article>
      </main>

      <Footer lang="en" />
    </div>
  );
}
