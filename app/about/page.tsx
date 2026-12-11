import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Stagger from "@/components/Stagger";
import Arrow from "@/components/Arrow";
import StoryPanel from "@/components/StoryPanel";
import StoryBar from "@/components/StoryBar";
import { ABOUT_STAGE_PHOTOS } from "@/lib/images";
import { CALENDLY } from "@/lib/links";

/* About page (second design, 7–9 Dec). The client chose it on 8 Dec; it replaces the first design.
   Her feedback of 7 Dec: the text kept changing position, the bold words felt heavy, and she had pictured
   "a block of text and a photo beside it", as on her Miro board.
   - One text column from the headline to the last line, always in the same place.
   - On desktop the photo stays beside the text. Each of the four stages (2023, 2025, 2026, Heute) has its own
     photo; it changes the moment the story reaches the next stage, together with the small timeline under it.
   - On phones the photos sit between the parts of the text, as before.
   - Her words, her bold and her line breaks are unchanged; bold is set lighter (see globals.css, .ab2). */

export const metadata: Metadata = {
  title: "About – Transformative Führung at its highest level | A.R. ASCENDANCY",
  description:
    "Alina Rogall, Founder & CEO von A.R. ASCENDANCY: ihre Geschichte von Berlin 2023 bis zur Gründung – transformative Führung, Selbstführung und emotionale Kontrolle.",
};

const B = ({ children }: { children: React.ReactNode }) => <strong>{children}</strong>;
const WRAP = "mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14";

const YEARS = ["2023", "2025", "2026", "Heute"];
/** one picture per stage: it changes the moment the story reaches the next year */
const PANEL = [
  { src: ABOUT_STAGE_PHOTOS[0], alt: "Alina Rogall, Founder & CEO von A.R. ASCENDANCY" },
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

export default function About() {
  return (
    <>
      <Header current="About" />

      <main className="sub ab2">
        <div className={`${WRAP} ab2-grid pb-20 pt-8 md:pb-28 md:pt-14 lg:pt-20`}>
          <StoryBar years={YEARS} />
          <div className="ab2-text">
            {/* opening */}
            <section data-scene data-photo="0" data-year="0" className="about-hero-copy">
              <h1 className="display about-h1 text-brown">
                  <span>Transformative Führung</span> <span lang="en">at its highest level</span>
                </h1>
              <div className="rule mt-9 w-20" />
              <p className="about-open mt-10">
                2023 zog ich allein nach Berlin: raus aus dem Bekannten, raus aus vermeintlicher Sicherheit und hinein
                in ein Leben, das ich zu diesem Zeitpunkt selbst noch nicht greifen konnte.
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
                Je mehr Zeit ich in Berlin mit mir selbst verbrachte, desto bewusster nahm ich wahr, was ich jahrelang
                übergangen hatte: meinen Körper, meine Gewohnheiten, meine Beziehungen und schließlich meine gesamte
                bisherige Lebensführung.
              </p>
              <p>
                Ich veränderte meine Ernährung, begann konsequent zu trainieren, hinterfragte meine Routinen und zog
                mich immer stärker zurück. Ich konsumierte andere Inhalte, verbrachte unglaublich viel Zeit mit mir
                selbst und begann, meine eigene Gedankenwelt vollständig neu zu betrachten. Genau hier fand
                transformative Führung statt.
              </p>
              <p className="about-say is-big" lang="en">
                I was locked in. For years.
              </p>
              </div>
            </section>
            <section data-scene data-photo="0" data-year="0" className="ab2-part">
              <div className="about-body">
              <p>
                Durch transformative Führung kam ich meinem inneren Selbst und meiner eigenen Spiritualität immer
                näher. Ich nutzte auch die <B>Astrologie als persönliches Instrument der Selbstreflexion</B> und
                Selbstführung. Dadurch gewann ich <B>tiefgreifende Perspective Shifts</B> über mich selbst, meine
                Beziehungen und meine berufliche Richtung.
                <br />
                Und je klarer ich wurde, desto weniger konnte ich Dinge weiterführen, nur weil sie einmal Teil
                meiner Realität gewesen waren.
              </p>
              <p>
                <B>Ich begann loszulassen. Ohne Rechtfertigung. Von heute auf morgen.</B>
                <br />
                Menschen. Beziehungen. Freundschaften. Gewohnheiten. Vorstellungen davon, wie mein Leben auszusehen
                hatte. Mein Standard: emotionale Kontrolle
                <br />
                Und irgendwann wurde dieser Wandel so radikal, dass es sich anfühlte, als würde mir meine gesamte
                bisherige Realität weggerissen.{" "}
                <B>
                  <span lang="en">I quit the Illusion!</span>
                </B>
              </p>
              <p className="about-lead">Hinter dieser Entwicklung stand aber auch eine sehr verletzte Seite von mir:</p>
              <p>
                Ich bin mit schwierigen familiären Erfahrungen aufgewachsen. Später prägte mich auch, dass ich über
                ein Jahrzehnt keinen Kontakt zu meinem Vater hatte. Ich war immer ein <B>Vaterkind</B> und somit
                lernte ich <B>Selbstführung</B> bereits in jungen Jahren.
                <br />
                Meine Oma und mein Bruder waren dagegen ein großer Teil meiner Kindheit.
              </p>
              <p>
                <B>Ich bin außerdem mit sehr viel Mangel aufgewachsen. Materiell, aber auch mental.</B>
                {/* new line here and before "25 Jahre lang" (client, 8 Dec) */}
                <br />
                Mir wurde früh
                vermittelt, dass Mangel normal ist: dass wenig zu haben, wenig zu erwarten und sich damit abzufinden
                ein selbstverständlicher Teil des Lebens ist.
                <br />
                <B>25 Jahre lang</B> war genau das meine{" "}
                <B>vertraute Realität</B>, weil ich nach den Vorstellungen einer prägenden Bezugsperson gelebt habe.
                Bis ich Jahre später anfing, mein <B>subconscious mind</B> bewusst zu <B>brainwashen</B>: weg von
                Mangel, rein in emotionale Kontrolle und eine neue innere Realität.
              </p>
              {/* one paragraph of three lines on the board; her bold middle line is the refrain */}
              </div>
            </section>
            <section data-scene data-photo="0" data-year="0" className="ab2-part">
              <div className="about-body">
              <p>Für mich gab es nur diese eine Option, weil ich wusste:</p>
              <p className="about-say is-pair" lang="en">
                <span>Nobody’s coming to rescue you.</span> <span>You have to do this on your own.</span>
              </p>
              <p className="about-after-say">Das war transformative Führung auf höchstem Niveau.</p>
              <p>
                Je länger ich in Berlin lebte und mich Stück für Stück aus dieser Prägung löste, desto mehr entstand
                in mir etwas vollkommen Gegenteiliges: <B>wahre Fülle.</B>
                {/* new line here (client, 8 Dec) */}
                <br />
                Nicht, weil plötzlich im Außen alles da
                war.{" "}
                <B>
                  Sondern weil ich innerlich aufgehört hatte, Mangel zu meiner Normalität und zur Grenze meiner
                  Zukunft zu machen.
                </B>
                <br />
                Mit meiner Selbstführung begann ich aus einer anderen inneren Grundlage heraus zu denken, zu wählen
                und schließlich auch zu kreieren.
              </p>
              </div>
            </section>

            {/* 2025 */}
            <section data-scene data-photo="1" data-year="1" className="ab2-part is-year">
              <p className="ab2-year">2025</p>
              <StagePhoto i={1} />
              <div className="about-body">
              <p className="about-lead">
                Ende 2025 gewann meine Vision endgültig an Volumen und Richtung. Und ich schützte sie zunächst
                vollkommen für mich.
              </p>
              </div>
            </section>

            {/* 2026 */}
            <section data-scene data-photo="2" data-year="2" className="ab2-part is-year">
              <p className="ab2-year">2026</p>
              <StagePhoto i={2} />
              <div className="about-body">
              <p>
                Im Januar 2026 verlor ich meine Oma. <B>Meine Kindheit und Vergangenheit holten mich ein.</B>
                <br />
                Da Selbstführung für mich gelebter Alltag ist, packte ich eine Woche später meinen Koffer und flog
                für drei Wochen alleine nach Dubai.
                <br />
                Die Mentalität dort resonierte tief mit dem, was ich längst in mir etabliert hatte:{" "}
                <B>
                  <span lang="en">Think bigger. Create on your own.</span>
                </B>{" "}
                Möglichkeiten sehen und nicht die gegenwärtige Realität zur Grenze dessen machen, was als Nächstes
                entstehen kann.
              </p>
              <p>
                Weil transformative Führung längst mein eigener Standard geworden war, begann ich nur wenige Wochen
                später <B>A.R. ASCENDANCY</B> als Solopreneurship aufzubauen.
                <br />
                Ohne finanzielles Sicherheitsnetz.
                <br />
                Ohne Erfahrung darin, ein Unternehmen aufzubauen.
                <br />
                <B>Ohne meiner Familie oder meinem bisherigen Umfeld davon zu erzählen:</B>
                <br />
                Ich arbeitete monatelang bewusst im Stillen. Jeden Abend zusätzlich zu meiner 40h-Woche im
                Gericht.
              </p>
              {/* italic on the board */}
              <p className="about-aside" lang="en">
                I call it <B>uncompromising self-commitment:</B> Go all in for yourself, everyyy time. Even when you
                have nothing and no one on your side!
              </p>
              <p>
                <B>Ich begann auf meinem iPad zu gründen.</B> Zu diesem Zeitpunkt hatte ich keine anderen Mittel.
                <br />
                I mean: build from wherever you are. <B>Meine Vision war groß genug dafür.</B>
              </p>
              <p>
                Und ich erzählte meiner Mutter und meinem Bruder davon erst, als die großen Entscheidungen längst
                gefallen waren: als{" "}
                <B>A.R. ASCENDANCY bereits online war und ich mein Beamtenverhältnis beendet hatte.</B>
              </p>
              <p>
                Weil ich wusste: Menschen, die meinen Schmerz oder meine Richtung früher nicht verstanden hatten,
                mussten meine neue Vision nicht plötzlich verstehen, damit sie für mich richtig sein durfte.
              </p>
              </div>
            </section>
            <section data-scene data-photo="2" data-year="2" className="ab2-part">
              <div className="about-body">
              <p>
                Im Juli, ebenfalls in meinem Gründungsjahr, <B>verlor</B> ich auch meinen <B>Vater.</B>
                <br />
                <B>Meine Kindheit und meine alte Realität holten mich damit noch einmal mit voller Wucht ein.</B>
                <br />
                <span lang="en">But after every lesson comes a blessing:</span>
                <br />
                In diesem Verlust wurde transformative Führung für mich vollkommen real. Ich ging bewusst durch den
                Schmerz und sah gleichzeitig zwei Versionen von mir: die, die ich einmal war, und die, die ich heute
                bin. Und ich wusste, dass ich diese neue Version von mir aus tiefstem Herzen begrüße - mit allem,
                was es gebraucht hatte, um zu ihr zu werden.
                <br />
                Und heute bin ich an einem Punkt, an dem du diese Zeilen von mir lesen darfst.
              </p>
              </div>
              <div className="mt-10">
                <a href="/angebot" className="btn btn-solid" title="Zur Angebotsseite">
                  View my exceptional offers
                  <Arrow />
                </a>
              </div>
            </section>

            {/* today */}
            <section data-scene data-photo="3" data-year="3" className="ab2-part is-year">
              <p className="ab2-year">Heute</p>
              <StagePhoto i={3} />
              <div className="about-body">
              {/* colon instead of a full stop: it leads into the next bold line (client, 8 Dec) */}
              <p className="about-lead">Heute habe ich alles und binde mich aus Wahl, statt aus Bedürftigkeit.</p>
              <p>
                <B>Ich kann eine Realität verlassen, bevor die nächste vollständig sichtbar ist.</B>
                <br />
                Und ich kann meine Richtung halten, auch wenn niemand neben mir steht und sagt:
                <br />
                <em>Das wird funktionieren.</em>
                <br />
                Darin zeigt sich für mich emotionale Kontrolle.
              </p>
              <p>
                Genau daraus ist <B>A.R. ASCENDANCY</B> entstanden. Gelebte transformative Führung und der
                Überzeugung, dass deine bisherige Realität nicht darüber bestimmen muss, was als Nächstes für dich
                möglich ist.
              </p>
              <p>
                Heute arbeite ich mit Menschen, die spüren, dass ihre bisherige Realität nicht mehr zu dem passt, was
                sie eigentlich aufbauen wollen. Menschen, die bereit sind, klar hinzusehen, bewusst zu entscheiden und{" "}
                <B>Verantwortung für ihre nächste Version zu übernehmen.</B>
              </p>
              <p>
                Ich will weitergeben, was ich selbst lernen musste: Klarheit zu schaffen, bewusst zu entscheiden{" "}
                <B>und die eigene Richtung so lange zu halten, bis aus einer Vision gelebte Realität wird.</B>
              </p>
              <p className="about-say" lang="en">
                Think consciously. Change everything.
              </p>
              <p>
                PS: Heute bin ich Ende 20, unendlich dankbar und zugleich privilegiert, genau das an dich weitergeben
                zu dürfen.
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
            <p className="about-final-pre" lang="en">
              I became the best version of myself.
            </p>
            <p className="display about-final" lang="en">
              I became HER. Now I give her back to the world.
            </p>
            <p className="script about-sign" lang="en">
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
                <a data-s href={CALENDLY} className="btn btn-solid" title="Link zu Calendly">
                  Book your free Client Check-In
                  <Arrow />
                </a>
              </div>
            </Stagger>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
