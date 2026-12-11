import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Arrow from "@/components/Arrow";
import { OFFER_PHOTOS } from "@/lib/images";
import { NEW_PAGES_LIVE } from "@/lib/nav";

/* The fields the client asked for in the WordPress editor — here filled with her own values. */
const SEO_TITLE = "Nach dem Urlaub wieder erschöpft? Warum Erholung nicht reicht";
const META =
  "Nach dem Urlaub wieder erschöpft? Erfahre, warum Pausen allein nicht reichen, wenn du anschließend in dasselbe System zurückkehrst.";
const H1 = "Warum Erholung nicht reicht, wenn du anschließend in dasselbe System zurückkehrst";
const IMG_ALT = "Ruhiges Interieur in warmem Licht";

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: META,
};

/* Article text: the client's complete first article (her e-mail of 29 Nov), unchanged.
   Her keywords were marked red in the draft only; on the website they are normal text.
   A block is a paragraph (string), a list ({ list }) or a paragraph with a bold opening ({ strong, text }). */
type Block = string | { list: string[] } | { strong: string; text: string };

const INTRO: Block[] = [
  "Du kommst nach ein oder zwei Wochen zurück und bist nach dem Urlaub wieder erschöpft. Hello, Post-Holiday-Syndrom.",
  "Doch vielleicht liegt es nicht daran, dass du dich im Urlaub falsch erholt hast. Vielleicht kehrst du lediglich in ein System zurück, das deine neu gewonnene Energie sofort wieder beansprucht.",
  "Du hast geschlafen, Abstand gewonnen und vielleicht zum ersten Mal seit Monaten wieder gespürt, wie es dir eigentlich geht. Doch kaum beginnt der Alltag, greifen dieselben Abläufe: die gleiche Verantwortung, die gleichen unausgesprochenen Grenzen und die gleichen Erwartungen an dich selbst.",
];

const SECTIONS: { h2: string; blocks: Block[] }[] = [
  {
    h2: "Wenn Urlaub zum Wartungsfenster wird",
    blocks: [
      "Während meiner Zeit am Gericht durfte ich dieses Phänomen immer wieder beobachten. Auf meine Frage, ob Kollegen verreisen würden, folgte häufig dieselbe Antwort: Nein. Einfach zu Hause bleiben, schlafen und all die Dinge erledigen, zu denen sie sonst nicht kommen.",
      "Der berufliche Kalender wurde gegen eine private To-do-Liste ausgetauscht. Liegengebliebenes wurde aufgearbeitet, Schlaf nachgeholt und die eigene Funktionsfähigkeit langsam wiederhergestellt.",
      "Anschließend kehrten sie zurück. Ausgeschlafener. Aber nicht unbedingt erholt.",
      "Der Urlaub hatte ihnen ermöglicht, wieder in ihrem Alltag zu funktionieren. Er hatte jedoch nichts an den Bedingungen verändert, die sie überhaupt so erschöpft hatten.",
      "Genau darin liegt der Unterschied zwischen Regeneration und Wiederherstellung: Du kannst deine Kräfte zurückgewinnen, ohne etwas an dem System zu verändern, das sie regelmäßig verbraucht.",
      "Der Urlaub wird dann zum Wartungsfenster zwischen zwei Phasen der Belastung.",
    ],
  },
  {
    h2: "Warum du deine Bedürfnisse oft erst in der Erschöpfung wahrnimmst",
    blocks: [
      "Solange du leistungsfähig bist, lassen sich viele Signale übergehen. Du kannst Müdigkeit kompensieren, innere Anspannung kontrollieren und fehlende Motivation mit Disziplin beantworten.",
      "Deine Bedürfnisse verschwinden dadurch nicht. Sie erhalten lediglich keinen Raum, solange dein Alltag keine unmittelbare Konsequenz von dir verlangt.",
      "Erst wenn dein Körper dich zum Anhalten zwingt, wird spürbar, was du vorher erfolgreich in deinen Tagesablauf integriert hast: die permanente Anspannung, die Gereiztheit, das Bedürfnis nach Rückzug oder das Gefühl, selbst in freien Momenten nicht wirklich abschalten zu können.",
      "Dann entsteht schnell der Eindruck, du bräuchtest lediglich mehr Schlaf, mehr Abstand oder den nächsten Urlaub.",
      "Keine Erholung trotz Urlaub kann deshalb bedeuten, dass deine Bedürfnisse zu lange nur dort berücksichtigt werden, wo sie deine Leistungsfähigkeit nicht beeinträchtigen.",
      "Du erlaubst dir Erholung, damit du anschließend wieder geben kannst. Damit dient selbst die Pause deiner Leistungsfähigkeit, während dein eigenes Befinden weiterhin nicht denselben Stellenwert wie deine Verantwortung besitzt.",
    ],
  },
  {
    h2: "Erholung verändert nicht das System",
    blocks: [
      "Eine Pause unterbricht lediglich deinen Alltag. Sie verhandelt ihn nicht neu.",
      "Sie verändert weder deinen Kalender noch deine Rolle. Sie spricht keine Grenze aus, beendet keine Verpflichtung und nimmt dir keine Verantwortung ab, die du längst nicht mehr tragen möchtest.",
      "Deshalb kannst du dich im Urlaub leichter fühlen und nach dem Urlaub wieder erschöpft sein. Deine Erholung war nicht wirkungslos, aber dein System wartet unverändert auf dich.",
      "Vielleicht...",
      {
        list: [
          "führst du weiterhin Gespräche, die dich Kraft kosten.",
          "hältst du Aufgaben aufrecht, die längst delegiert oder beendet werden müssten.",
          "erfüllst du Erwartungen, die niemand mehr offen an dich stellt, die du selbst aber noch immer als verbindlich behandelst.",
        ],
      },
      "Deine neu gewonnene Energie fließt dann nicht in Veränderung. Sie wird dafür eingesetzt, das Bestehende erneut zu stabilisieren.",
      "Erholung kann dir zeigen, wie sich dein Leben ohne permanenten Druck anfühlen könnte. Sie kann die Entscheidung, die daraus entstehen müsste, jedoch nicht für dich treffen.",
    ],
  },
  {
    h2: "Wann aus Regeneration wirkliche Veränderung wird",
    blocks: [
      "Eine entscheidende Frage möchte ich dir gerne mitgeben: Was konnte ich mit Abstand wahrnehmen, das ich im Alltag regelmäßig übergehe?",
      "Vielleicht hast du im Urlaub bemerkt, wie viel ruhiger du wirst, wenn du nicht permanent erreichbar bist. Wie wenig du bestimmte Aufgaben vermisst. Oder wie schwer allein der Gedanke an deine Rückkehr wiegt.",
      "Diese Wahrnehmungen sind keine vorübergehenden Begleiterscheinungen deiner Auszeit. Sie sind wichtige Informationen über das Leben, in das du zurückkehrst.",
      "Aus Regeneration wird Veränderung, wenn du aus diesen Informationen eine Konsequenz ableitest:",
      {
        list: [
          "eine Grenze, die nicht nur innerlich erkannt, sondern ausgesprochen wird.",
          "eine Verantwortung, die du neu verteilst.",
          "ein Gespräch, das du nicht länger verschiebst.",
          "eine Struktur, die du nicht weiter aufrechterhältst, nur weil sie objektiv funktioniert.",
        ],
      },
      "Diese gewonnenen Erkenntnisse sind eine Chance, dein bestehendes System präzise neu auszurichten. Step by step, damit die Veränderung auch langfristig Bestand hat.",
      { strong: "One last shift:", text: "Vielleicht brauchst du nicht die nächste Pause." },
      "Sondern dein Alltag braucht Veränderung, damit du dich nicht immer wieder von ihm erholen musst.",
      "Welche Struktur in deinem Alltag verbraucht regelmäßig die Energie, die du dir mühsam zurückholst?",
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

export default function BlogPost() {
  return (
    <>
      <Header current="Blog" />

      <main className="sub">
        <article>
          {/* ───────── Kopf: der sichtbare Titel ist die einzige H1 ───────── */}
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

          {/* ───────── Beitragsbild mit Alt-Text ───────── */}
          <Reveal variant="image" className="post-photo mx-auto px-6 md:px-8">
            <div className="frame is-whole">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={OFFER_PHOTOS.blog} alt={IMG_ALT} width={1500} height={2096} />
            </div>
          </Reveal>

          {/* H2: the client's choice of 29 Nov — heavy Bodoni initial, the rest of the heading in Manrope
              (one real h2 element, the letter is styled by CSS only). The article is never hidden behind
              a scroll animation. */}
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
            {NEW_PAGES_LIVE ? (
              <a href="/blog" className="textlink mt-14">
                Alle Beiträge
                <Arrow />
              </a>
            ) : null}
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
