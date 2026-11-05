

export const CONTACT_EMAIL = "info@s-sensemedia.com";
export const CONTACT_PHONE = "+91 844666 1417";
export const CONTACT_TEL = "tel:+918446661417";
export const RESPONSE_TIME = "within hours";
export const OFFICE_HOURS = "Monday – Friday, 09:00 AM – 06:00 PM";


export const STUDIO_ADDRESS = "1st floor, Empire Industrial Centrum. A-4 Rashtrakuta Office no 100A, near lotus lake, Ambernath, Maharashtra 421503";
export const STUDIO_MAPS_HREF =
  "https://maps.app.goo.gl/MbwYKB6ZTo7wzqSb9";

export const SUBJECT_OPTIONS = [
  "A new project",
  "An ongoing project",
  "Partnership / collaboration",
  "Something else",
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQS: FaqItem[] = [
  {
    question: "How quickly will you reply?",
    answer: `Messages get a reply ${RESPONSE_TIME}, Monday to Saturday. If it's urgent, calling is the fastest way to reach us.`,
  },
  {
    question: "Do you work with brands outside Mumbai?",
    answer:
      "Yes – S-Sense Media, a Best Digital Marketing Agency in Mumbai, works remotely with clients across India. Calls, shared boards and weekly check-ins keep everyone in the loop, and we're happy to meet in person whenever they require.",
  },
  {
    question: "What does a typical project cost?",
    answer:
      "It depends on scope, timeline and how much of the work we're taking on. Tell us what you need in the form and we'll send a clear quote after a short call - that first conversation is free.",
  },
  {
    question: "How long does a project take?",
    answer:
      "A focused piece like a campaign or landing page can take a couple of weeks; bigger builds like a full brand or website usually run longer. We'll share a realistic timeline before anything starts.",
  },
  {
    question: "What do you actually handle?",
    answer:
      "Branding and design, social media, performance marketing, SEO, video editing, and websites - from strategy to the pixels. If something falls outside what we do well, we'll say so.",
  },
  {
    question: "Can I just call instead of filling the form?",
    answer: `Of course - call ${CONTACT_PHONE} or mail ${CONTACT_EMAIL} and pick up the conversation there.`,
  },
];
