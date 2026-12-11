import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: { absolute: "Datenschutzerklärung | A.R.\u00a0ASCENDANCY" },
  description: "Datenschutzerklärung von A.R. ASCENDANCY, Alina Rogall, Berlin.",
};

/* Structure only. The wording and all details come from the client. */
const SECTIONS: LegalSection[] = [
  {
    h2: "1. Verantwortliche",
    rows: [
      "A.R. ASCENDANCY, Alina Rogall",
      { slot: "Straße und Hausnummer, Postleitzahl, Berlin" },
      "E-Mail: office@ar-ascendancy.com",
    ],
  },
  { h2: "2. Hosting und Server-Logfiles (IONOS)", rows: [{ slot: "Text von Alina" }, { slot: "Speicherdauer der Logfiles laut IONOS-Vertrag" }] },
  { h2: "3. Kontakt per E-Mail", rows: [{ slot: "Text von Alina" }] },
  { h2: "4. Terminbuchung über Calendly", rows: [{ slot: "Text von Alina" }] },
  { h2: "5. Newsletter über Mailchimp", rows: [{ slot: "Text von Alina" }] },
  { h2: "6. Begleitung über Telegram", rows: [{ slot: "Text von Alina" }] },
  { h2: "7. Cookies und eingebundene Dienste", rows: [{ slot: "Liste aller weiteren Dienste, die du nutzt" }] },
  { h2: "8. Deine Rechte", rows: [{ slot: "Text von Alina" }] },
  { h2: "9. Beschwerderecht bei der Aufsichtsbehörde", rows: [{ slot: "Text von Alina" }] },
  { h2: "10. Stand", rows: [{ slot: "Datum der letzten Änderung" }] },
];

export default function Datenschutz() {
  return (
    <LegalPage
      title="Datenschutzerklärung"
      note="Diese Seite zeigt den Aufbau. Die markierten Stellen füllen wir mit deinen Angaben und deinem Text."
      sections={SECTIONS}
    />
  );
}
