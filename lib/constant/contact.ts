

export const CONTACT_EMAIL = "info@s-sensemedia.com";
export const CONTACT_PHONE = "+91 844666 1417";
export const CONTACT_TEL = "tel:+918446661417";
export const RESPONSE_TIME = "within 1 working day";
export const OFFICE_HOURS = "Monday – Friday, 09:00 AM – 06:00 PM";


export const STUDIO_ADDRESS = "Shop no 01, Bk no 208 Working Hours Mon - Fri, 8am - 6pm Bewas Chowk Ulhasnagar-1 Maharashtra-421001";
export const STUDIO_MAPS_HREF =
  "https://www.google.com/maps?cid=9432232006273654445&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF";

/** "What is this about?" options in the contact form. */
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
      "Yes - most of our work runs remotely with clients across India. Calls, shared boards and weekly check-ins keep everyone in the loop, and we're happy to meet in person when it helps.",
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
      "Branding and design, social media, performance marketing, SEO, and websites - from strategy to the pixels. If something falls outside what we do well, we'll say so.",
  },
  {
    question: "Can I just call instead of filling the form?",
    answer: `Of course - call ${CONTACT_PHONE} or mail ${CONTACT_EMAIL} and pick up the conversation there.`,
  },
];
