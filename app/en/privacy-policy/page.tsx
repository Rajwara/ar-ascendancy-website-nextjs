import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: { absolute: "Privacy policy | A.R.\u00a0ASCENDANCY" },
  description: "Privacy policy of A.R. ASCENDANCY, Alina Rogall, Berlin.",
};

/* Structure only: the English page follows the German one section by section. */
const SECTIONS: LegalSection[] = [
  {
    h2: "1. Controller",
    rows: [
      "A.R. ASCENDANCY, Alina Rogall",
      { slot: "Street and house number, postcode, Berlin" },
      "E-mail: office@ar-ascendancy.com",
    ],
  },
  { h2: "2. Hosting and server log files (IONOS)", rows: [{ slot: "Translation of Alina’s text" }, { slot: "Storage period of the log files as in the IONOS contract" }] },
  { h2: "3. Contact by e-mail", rows: [{ slot: "Translation of Alina’s text" }] },
  { h2: "4. Booking appointments via Calendly", rows: [{ slot: "Translation of Alina’s text" }] },
  { h2: "5. Newsletter via Mailchimp", rows: [{ slot: "Translation of Alina’s text" }] },
  { h2: "6. Support via Telegram", rows: [{ slot: "Translation of Alina’s text" }] },
  { h2: "7. Cookies and embedded services", rows: [{ slot: "List of all other services in use" }] },
  { h2: "8. Your rights", rows: [{ slot: "Translation of Alina’s text" }] },
  { h2: "9. Right to complain to the supervisory authority", rows: [{ slot: "Translation of Alina’s text" }] },
  { h2: "10. Last updated", rows: [{ slot: "Date of the last change" }] },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      lang="en"
      title="Privacy policy"
      note="This page shows the structure. The marked places will be filled with the translation of the German text. The German version is the legally binding one."
      sections={SECTIONS}
    />
  );
}
