import Header from "@/components/Header";
import Footer from "@/components/Footer";

/** One row of a legal page: fixed text, or a marked place where the client's own wording goes. */
export type LegalRow = string | { slot: string } | { label: string; link: string };
export type LegalSection = { h2?: string; rows: LegalRow[] };

const T = {
  de: { label: "Rechtliches", draft: "Entwurf", slot: "Folgt" },
  en: { label: "Legal", draft: "Draft", slot: "To follow" },
};

/**
 * Layout for Impressum and Datenschutzerklärung (and their English pages).
 * The legal wording comes from the client; until then every open place is a visible, marked slot,
 * so nothing here can be mistaken for finished legal text.
 */
export default function LegalPage({
  lang = "de",
  title,
  note,
  remark,
  sections,
}: {
  lang?: "de" | "en";
  title: string;
  /** shown with the word "Draft" while the client's wording is still open */
  note?: string;
  /** a plain remark without the draft mark, e.g. which language version is binding */
  remark?: string;
  sections: LegalSection[];
}) {
  const t = T[lang];
  return (
    <>
      <Header lang={lang} />
      <main className="sub" lang={lang}>
        <article className="legal mx-auto max-w-[820px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16">
          <header>
            <span className="label text-brown-soft">{t.label}</span>
            <h1 className="display legal-h1 mt-6 text-brown">{title}</h1>
            {note ? (
              <p className="legal-note">
                <strong>{t.draft}.</strong> {note}
              </p>
            ) : null}
            {remark ? <p className="legal-note">{remark}</p> : null}
          </header>

          {sections.map((s, n) => (
            <section key={s.h2 ?? n} className={s.h2 ? undefined : "is-plain"}>
              {/* a zero-width space after each slash lets long compound headings break there on phones */}
              {s.h2 ? <h2>{s.h2.replace(/\//g, "/\u200b")}</h2> : null}
              {s.rows.map((r, i) =>
                typeof r === "string" ? (
                  <p key={i}>{r}</p>
                ) : "link" in r ? (
                  <p key={i}>
                    {r.label ? <>{r.label} </> : null}
                    <a href={r.link} target="_blank" rel="noopener noreferrer" className="legal-link">
                      {r.link}
                    </a>
                  </p>
                ) : (
                  <p key={i} className="legal-slot">
                    <span>{t.slot}</span>
                    {r.slot}
                  </p>
                ),
              )}
            </section>
          ))}
        </article>
      </main>
      <Footer lang={lang} />
    </>
  );
}
