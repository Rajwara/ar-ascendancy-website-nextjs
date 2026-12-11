/** English version of the offers (lib/offers.ts). Translation of the client's German wording;
    her own English terms (Clarity Mirror, Secret Space, Mental Reconditioning …) are kept as they are.
    Prices are written the English way (€1,595). */
import type { Plan } from "./offers";

export const COMPANY_LINES_EN = [
  "Would you like to book the guidance through your company or have it financed by your employer?",
  "Depending on the desired scope of the engagement and coordination, individual terms apply.",
  "Please contact me by e-mail before booking.",
];
export const COMPANY_EN = COMPANY_LINES_EN.join(" ");
export const START_EN = "Our actual work together begins with your first session.";

/** The few fixed strings the offer cards need to recognise (see components/OfferPlans.tsx). */
export const I18N_EN = {
  start: START_EN,
  company: COMPANY_EN,
  companyLines: COMPANY_LINES_EN,
  importantPrefix: "Important:",
};

const WEEKLY_PLAN = "Creation of an individual weekly private & business plan to integrate regulation into your business";

export const PLANS_EN: Plan[] = [
  {
    id: "clarity-intensive",
    name: "Clarity Intensive",
    price: "€1,595",
    intro: ["For clients who are at a specific point, need clarity and want to make a conscious decision."],
    duration: "6 weeks of 1:1 guidance",
    tagline: "You & me. One focused shift. For the decision that can’t wait.",
    included: [
      { text: "3 private 1:1 sessions, each online for 60 minutes" },
      { text: "3 Telegram support slots" },
      { text: "Mindset & Clarity" },
      { text: "individual analysis of your current situation" },
      { text: "shifts in perspective and uncovering mental limitations" },
      { text: "Decision Making" },
      { text: "clear focus on what is to be built next" },
      { text: "first impulses from my Mental Reconditioning approach" },
      { text: "Clarity Mirror access between sessions" },
    ],
    preview: 9,
    invest: "Investment for private clients: €1,595",
    instalmentLead: "Alternatively, payment in two parts is possible:",
    instalments: [
      "€1,000 within seven calendar days of the invoice date",
      "€595 30 calendar days after the start of the guidance",
    ],
    after: [START_EN, COMPANY_EN],
  },
  {
    id: "ascent",
    name: "Ascent",
    price: "€3,095",
    intro: [
      "You do not just want clarity, but are ready to truly carry a decision you have made through change?",
      "You do not just recognize what needs to change. You work on interrupting old patterns of thinking and reacting, building new mental alignments and increasingly embodying your decision in your thinking, your actions and your everyday life.",
    ],
    duration: "12 weeks of intensive 1:1 guidance",
    tagline: "You & me. Deep transformation. Move what you already know needs to change.",
    included: [
      { text: "6 private 1:1 sessions, each online for 75 minutes" },
      { text: "6 Telegram support slots" },
      { text: "Clarity Mirror access over the entire 12 weeks" },
      { text: "Mindset & Clarity" },
      { text: "Decision Making" },
      { text: "Conscious Leadership, through the change" },
      { text: "Guidance through specific phases of change" },
      { text: "Metacognition" },
      { text: "Deconditioning of the __limitations that apply in this collaboration__" }, // underlined on her board
      { text: "intensive Mental Rehearsal" },
      { text: "Formulation of your personal autosuggestion*" },
      { text: "Suggestion* in the call, on request, incl. induction process" },
      { text: "Embodiment" },
      { text: "Beyond the Mental Work: individual impulses from Resilience Coaching" },
      { text: WEEKLY_PLAN },
      { text: "your personal Women’s Add-on" },
    ],
    preview: 7,
    footnote: "*Autosuggestion: you suggest to yourself. Suggestion: I suggest to you.",
    invest: "Investment for private clients: €3,095",
    instalmentLead: "Alternatively, payment in 2 monthly installments of €1,547.50 is possible:",
    instalments: [
      "first installment: within 7 calendar days of the invoice date",
      "second installment: 30 calendar days after the start of the guidance",
    ],
    after: [START_EN, COMPANY_EN],
  },
  {
    id: "ascendancy",
    name: "Ascendancy",
    price: "€8,145",
    intro: [
      "You are not just looking for clarity about a single decision, but are ready to consciously build larger personal and professional changes and embody them for the long term?",
      "We work for 6 months with **your entire journey:** Mindset & Clarity → Decision Making → Conscious Leadership through change with Mental Reconditioning → Embodiment → Ascent",
      "In doing so, I combine Consulting, Mentoring & Strategic Advisory individually with what you really need in your current situation.",
    ],
    duration: "6 months of intensive 1:1 guidance",
    tagline: "You and me + a selected circle. Build what you are ready to embody.",
    included: [
      { text: "13 private 1:1 sessions, each online for 90 minutes" },
      { text: "4 Secret Space group sessions, each online for 90 minutes" },
      {
        text: "Your first 5 sessions belong exclusively to you and your individual development. From the third month, the Secret Space opens in addition. Your private 1:1 guidance naturally continues.",
        note: true,
      },
      { text: "9 Telegram support slots" },
      { text: "Clarity Mirror access over the entire 6 months" },
      { text: "in-depth mindset and clarity work" },
      { text: "Decision Making for personal and professional decisions" },
      { text: "**complete** Mental Reconditioning process from my graphics" },
      { text: "strategic shifts in perspective & challenging existing assumptions" },
      { text: "Guidance through the change and larger phases of change" },
      { text: "Embodiment & conscious self-leadership" },
      { text: "In context: intensive Reconditioning" },
      { text: "Beyond the Mental Work: individual impulses from Resilience Coaching" },
      { text: WEEKLY_PLAN },
      { text: "your personal Women’s Add-on" },
      { text: "Secret Space access after your individual entry phase" },
    ],
    preview: 5,
    secret: {
      title: "The Secret Space",
      tagline: "Grow individually. Ascend together.",
      text: [
        "After your 5th private session, the Secret Space opens in addition.",
        "There you meet other selected clients in regular group sessions. You can share progress, experiences and challenges, gain new perspectives and grow through being together.",
        "Important: The 1:1 sessions naturally continue every two weeks. The Secret Space does not replace a personal session, it comes on top. You receive access according to the course of your guidance.",
      ],
    },
    invest: "Investment for private clients: €8,145",
    instalmentLead: "Alternatively, payment in four monthly installments of €2,138.75 is possible:",
    instalments: [
      "first installment: within seven calendar days of the invoice date",
      "second installment: 30 calendar days after the start of the guidance",
      "third installment: 60 calendar days after the start of the guidance",
      "fourth installment: 90 calendar days after the start of the guidance",
    ],
    after: [
      START_EN,
      "The total price for payment in installments is €8,555, including an installment surcharge of €410.",
      COMPANY_EN,
    ],
  },
];
