import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: { absolute: "Legal notice | A.R. ASCENDANCY" },
  description: "Legal notice of A.R. ASCENDANCY, Alina Rogall, Berlin.",
};

/* English translation of the client's Impressum, section by section. */
const SECTIONS: LegalSection[] = [
  { rows: ["Alina Rogall", "Founder & CEO", "Kastanienallee 90", "12627 Berlin", "Germany"] },
  { h2: "Contact", rows: ["Phone: +49 151 29738231", "E-mail: office@ar-ascendancy.com"] },
  { h2: "Business identification number", rows: ["DE466264307-00001"] },
  {
    h2: "Consumer dispute resolution / universal arbitration board",
    rows: [
      "We are not willing or obliged to take part in dispute resolution proceedings before a consumer arbitration board.",
      { label: "Source:", link: "https://www.e-recht24.de/impressum-generator.html" },
    ],
  },
  { h2: "Responsible for editorial content", rows: ["Alina Rogall", "Kastanienallee 90", "12627 Berlin", "Germany"] },
  {
    h2: "Copyright notices",
    rows: [
      { label: "", link: "https://pexels.com" },
      { label: "", link: "https://unsplash.com" },
    ],
  },
];

export default function LegalNotice() {
  return (
    <LegalPage
      lang="en"
      title="Legal notice"
      remark="This is a translation of the German legal notice. The German version is the legally binding one."
      sections={SECTIONS}
    />
  );
}
