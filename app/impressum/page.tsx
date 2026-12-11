import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: { absolute: "Impressum | A.R. ASCENDANCY" },
  description: "Impressum von A.R. ASCENDANCY, Alina Rogall, Berlin.",
};

/* The client's own Impressum (eRecht24 generator, sent 9 Dec), unchanged.
   The source line belongs to the generator's terms of use and stays.
   Added at her request the same day: who is responsible for editorial content (the site has a blog)
   and the picture sources from her previous Impressum. */
const SECTIONS: LegalSection[] = [
  { rows: ["Alina Rogall", "Founder & CEO", "Kastanienallee 90", "12627 Berlin"] },
  { h2: "Kontakt", rows: ["Telefon: 0151 29738231", "E-Mail: office@ar-ascendancy.com"] },
  { h2: "Wirtschaftsidentifikationsnummer", rows: ["DE466264307-00001"] },
  {
    h2: "Verbraucherstreitbeilegung/Universalschlichtungsstelle",
    rows: [
      "Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      { label: "Quelle:", link: "https://www.e-recht24.de/impressum-generator.html" },
    ],
  },
  { h2: "Redaktionell verantwortlich", rows: ["Alina Rogall", "Kastanienallee 90", "12627 Berlin"] },
  {
    h2: "Urheberrechtliche Hinweise",
    rows: [
      { label: "", link: "https://pexels.com" },
      { label: "", link: "https://unsplash.com" },
    ],
  },
];

export default function Impressum() {
  return <LegalPage title="Impressum" sections={SECTIONS} />;
}
