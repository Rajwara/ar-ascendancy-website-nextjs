"use client";

import { useState } from "react";
import Arrow from "./Arrow";

const T = {
  de: {
    name: "Vorname", namePh: "Dein Vorname", mail: "E-Mail", mailPh: "deine@adresse.de",
    consentA: "Ich möchte den Newsletter von A.R. ASCENDANCY erhalten und habe die", policy: "Datenschutzerklärung",
    consentB: " gelesen. Ich kann die Einwilligung jederzeit widerrufen.",
    optin: "Double-Opt-in: Du bestätigst deine Anmeldung anschließend per E-Mail.",
    sent: "Die Anmeldung wird mit dem Launch der Website freigeschaltet.",
  },
  en: {
    name: "First name", namePh: "Your first name", mail: "E-mail", mailPh: "you@example.com",
    consentA: "I would like to receive the A.R. ASCENDANCY newsletter and have read the", policy: "privacy policy",
    consentB: ". I can withdraw my consent at any time.",
    optin: "Double opt-in: you then confirm your subscription by e-mail.",
    sent: "Sign-up will be activated when the website launches.",
  },
};

export default function Newsletter({ lang = "de" }: { lang?: "de" | "en" } = {}) {
  const t = T[lang];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <form
      className="w-full"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
        <div className="field-wrap">
          <label htmlFor="newsletter-name" className="label block text-brown-soft">
            {t.name}
          </label>
          <input
            id="newsletter-name"
            type="text"
            className="field"
            placeholder={t.namePh}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="given-name"
            required
          />
        </div>
        <div className="field-wrap">
          <label htmlFor="newsletter-email" className="label block text-brown-soft">
            {t.mail}
          </label>
          <input
            id="newsletter-email"
            type="email"
            className="field"
            placeholder={t.mailPh}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </div>
      </div>
      {/* Datenschutz-Einwilligung (DSGVO) + Hinweis auf Double-Opt-in */}
      <label htmlFor="newsletter-consent" className="consent mt-7 flex cursor-pointer items-start gap-3">
        <input
          id="newsletter-consent"
          type="checkbox"
          className="consent-box"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
        />
        <span className="text-[0.84rem] leading-[1.65] text-brown-soft">
          {t.consentA}{" "}
          <a href={lang === "en" ? "/en/privacy-policy" : "/datenschutz"} className="underline decoration-gold-line underline-offset-4 transition-colors hover:text-brown">
            {t.policy}
          </a>
          {t.consentB}
        </span>
      </label>
      <button type="submit" className="btn btn-champagne mt-8">
        Join A.R. ASCENDANCY
        <Arrow />
      </button>
      <p className="mt-4 text-[0.78rem] leading-[1.6] text-brown-soft">
        {t.optin}
      </p>
      <p
        role="status"
        aria-live="polite"
        className={`mt-5 text-[0.9rem] text-brown-soft transition-opacity duration-500 ${sent ? "opacity-100" : "opacity-0"}`}
      >
        {sent ? t.sent : " "}
      </p>
    </form>
  );
}
