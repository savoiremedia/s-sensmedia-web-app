export const BUILD_IMAGE = {
  src: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1400&q=75",
  alt: "A website layout open on a large monitor while it is being built",
};

export type Claim = {
  title: string;
  description: string;
};

/** Claims carried over from the previous site's "Why Choose S-Sense Media?" */
export const WHY_CHOOSE: Claim[] = [
  {
    title: "We are storytellers",
    description:
      "We don't just build websites, we create narratives that connect with your audience. We take the time to understand your brand, its goals and its voice, so the site tells your story properly.",
  },
  {
    title: "We know the technology",
    description:
      "Our developers and designers build sites that are technically sound and good to look at - current technology and industry practice, so your site loads fast, stays secure, reads clearly to search engines and works on every device.",
  },
  {
    title: "We stay after launch",
    description:
      "We believe in lasting relationships with our clients. From the first idea through to ongoing maintenance and support, we're with you at every step.",
  },
];

export type BuildPhase = {
  phase: string;
  title: string;
  description: string;
  /** What physically lands with the client when the phase closes. */
  artifact: string;
};

/** How a build runs - expanded from "from initial concept to ongoing support". */
export const BUILD_PHASES: BuildPhase[] = [
  {
    phase: "01",
    title: "Concept",
    description:
      "Your goals, your audience, your content. We agree the sitemap and what the site has to achieve before any design starts.",
    artifact: "a sitemap and a brief you can argue with",
  },
  {
    phase: "02",
    title: "Design",
    description:
      "Wireframes first, then the visual system - reviewed with you at each step rather than revealed as a finished surprise.",
    artifact: "wireframes, then screens, approved as we go",
  },
  {
    phase: "03",
    title: "Development",
    description:
      "Hand-written front end, a CMS your team can edit, and every page checked on real phones before launch.",
    artifact: "a staging link that updates as we build",
  },
  {
    phase: "04",
    title: "Care",
    description:
      "Hosting, backups, updates and the fixes that inevitably arrive after launch - handled, so the site doesn't quietly rot.",
    artifact: "hosting, backups and a person who picks up",
  },
];

export type Deliverable = {
  title: string;
  description: string;
};

/** Carried over from the previous site's "What You Get from S-Sense Media?" */
export const WEB_DELIVERABLES: Deliverable[] = [
  {
    title: "Custom website design",
    description:
      "Every site is made to match your brand and your requirements - from landing pages and complex business sites through to e-commerce.",
  },
  {
    title: "Development that goes smoothly",
    description:
      "Current technology, used properly, so the site isn't just functional - it runs well on every platform.",
  },
  {
    title: "Ongoing support and maintenance",
    description:
      "Maintenance packages that keep the site safe, current and running at its best, plus someone who answers when a technical problem turns up.",
  },
];

export type SpecItem = {
  code: string;
  label: string;
  description: string;
};

/** Standards a site is checked against before it goes live. */
export const BUILD_SPEC: SpecItem[] = [
  {
    code: "01",
    label: "Performance",
    description: "Loads on a mid-range phone, not just your laptop.",
  },
  {
    code: "02",
    label: "Accessibility",
    description: "Keyboard, contrast and screen readers from the start.",
  },
  {
    code: "03",
    label: "SEO",
    description: "Clean markup, real headings, metadata that resolves.",
  },
  {
    code: "04",
    label: "Editing",
    description: "A CMS your team can update without calling us.",
  },
  {
    code: "05",
    label: "Responsive",
    description: "Designed at 390px first, widened from there.",
  },
  {
    code: "06",
    label: "Handover",
    description: "Repo access, docs and a walkthrough on launch day.",
  },
];

export const TOOLKIT: string[] = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind",
  "Headless CMS",
  "Vercel",
];
