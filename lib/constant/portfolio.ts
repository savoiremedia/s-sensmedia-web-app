export type CaseStudyBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type Project = {
  slug: string;
  title: string;
  client: string;
  website?: string;

  websiteViaHub?: boolean;
  service: string;
  year: string;
  description: string;
  cover: { src: string; alt: string };
  gallery?: { src: string; alt: string }[];
  stats: { value: string; label: string }[];
  body: CaseStudyBlock[];
};

export type PortfolioService = {
  name: string;
  slug: string;
  href: string;
};

export const PORTFOLIO_SERVICES: PortfolioService[] = [
  {
    name: "Branding",
    slug: "branding",
    href: "/services/business-services/brand-management",
  },
  {
    name: "Consultant",
    slug: "consultant",
    href: "/services/business-services/consultant",
  },
  {
    name: "Graphic Designing & Video Editing",
    slug: "graphic-designing-video-editing",
    href: "/services/business-services/graphic-designing-&-video-editing",
  },
  {
    name: "Affiliate Marketing",
    slug: "affiliate-marketing",
    href: "/services/digital-marketing-services/affiliate-marketing",
  },
  {
    name: "E-commerce Marketing",
    slug: "e-commerce-marketing",
    href: "/services/digital-marketing-services/ecommerce-marketing",
  },
  {
    name: "Influencer Marketing",
    slug: "influencer-marketing",
    href: "/services/digital-marketing-services/influencer-marketing",
  },
  {
    name: "Paid Advertising",
    slug: "paid-advertising",
    href: "/services/digital-marketing-services/paid-advertising",
  },
  {
    name: "Social Media Marketing",
    slug: "social-media-marketing",
    href: "/services/digital-marketing-services/social-media-marketing",
  },
  {
    name: "Social Media Optimization",
    slug: "social-media-optimization",
    href: "/services/digital-marketing-services/social-media-optimization",
  },
  {
    name: "Designing & Development",
    slug: "designing-development",
    href: "/services/web-services/designing-development",
  },
  {
    name: "Search Engine Marketing",
    slug: "search-engine-marketing",
    href: "/services/web-services/search-engine-marketing",
  },
  {
    name: "Search Engine Optimization",
    slug: "search-engine-optimization",
    href: "/services/web-services/search-engine-optimization",
  },
];

export function bentoImages(project: Project) {
  const all = [project.cover, ...(project.gallery ?? [])];
  const list = all.slice(0, 4);
  if (all.length > 4) {
    console.warn(
      `Project ${project.slug} has ${all.length} cover images; showing 4.`,
    );
  }
  return list;
}

export const PROJECTS: Project[] = [
  {
    slug: "sapana-design-website",
    title: "Sapana Design Studio — a portfolio that sells the craft",
    client: "Sapana Design Studio",
    website: "https://www.sapnasdesignstudio.com/",
    websiteViaHub: true,
    service: "designing-development",
    year: "2026",
    description:
      "A design studio needed a flagship site that treats the portfolio as the product: full-bleed work, clean grids and a contact path that turns browsers into enquiries.",
    cover: {
      src: "/assets/Portfolio/sapana-design-1.webp",
      alt: "Sapana Design Studio homepage hero",
    },
    gallery: [
      {
        src: "/assets/Portfolio/sapana-design-2.webp",
        alt: "Sapana Design Studio portfolio grid",
      },
      {
        src: "/assets/Portfolio/sapna-design-3.webp",
        alt: "Sapana Design Studio project detail page",
      },
    ],
    stats: [
      { value: "3×", label: "portfolio views" },
      { value: "+62%", label: "enquiry rate" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Sapana's old site read like a brochure — the work was strong, but the site made it hard to feel the craft. Visitors landed, skimmed, and left without ever seeing the detail that makes their designs worth paying for.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Rebuilt the homepage around full-bleed portfolio work instead of text blocks",
          "Added a filterable case grid so prospects could browse by style and project type",
          "Tightened the enquiry path to a single always-visible contact action",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "Portfolio views tripled and the enquiry rate climbed by roughly two-thirds. The site now sells the craft the way the studio sells it in person — by showing, not telling.",
      },
    ],
  },
  {
    slug: "drmahua-clinic",
    title:
      "Dr. Mahua's Aesthetic Clinic — a Delhi clinic where science meets artistry",
    client: "Dr. Mahua's Aesthetic Clinic",
    website: "https://www.drmahuaclinic.com/",
    websiteViaHub: true,
    service: "designing-development",
    year: "2026",
    description:
      "A Malviya Nagar aesthetic clinic needed a site that sells trust before the first consultation: 16+ years of credentials, 15+ treatment lines, and a book-an-appointment flow that turns browsers into patients.",
    cover: {
      src: "/assets/Portfolio/drmahuaclinic-1.webp",
      alt: "Dr. Mahua's Aesthetic Clinic homepage hero",
    },
    gallery: [
      {
        src: "/assets/Portfolio/drmahuaclinic-2.webp",
        alt: "Dr. Mahua's Aesthetic Clinic about section",
      },
      {
        src: "/assets/Portfolio/drmahuaclinic-3.webp",
        alt: "Dr. Mahua's Aesthetic Clinic services",
      },
    ],
    stats: [
      { value: "16+", label: "years clinical experience" },
      { value: "15+", label: "treatment lines" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Aesthetic patients choose on credentials first: who is the doctor, what is she trained in, and how safe will I be? Dr. Mahua Chatterjee (MBBS, PGDCC, PGDHA, MSc Non-Surgical Facial Aesthetics, UK; ex-National Head – VLCC Aesthetic & Laser) needed a site that answered all of it before anyone picked up the phone.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Built the hero around 'Look as Young as You Feel — Science Meets Art in Aesthetics' with a Book Appointment on Call CTA (+91 98702 06715)",
          "Structured the full treatment menu: skin & hair care, brightening & pigmentation, meso, resurfacers, clarity lasers, anti-wrinkle, radio frequency, skin boosters, dermal fillers, thread lift, vampire face lift, PRP, meso hair and laser hair reduction",
          "Front-loaded the proof: 16+ years, UK MSc, ex-VLCC national head, speaker at national & international conferences, trusted by celebrities and corporates",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The clinic now sells its own credibility on the homepage — 'Where science meets artistry in every touch' — with a Malviya Nagar, New Delhi address, two contact emails and a single call-to-book path for every treatment.",
      },
    ],
  },
  {
    slug: "mentors-circle-social",
    title:
      "The Mentors Circle on Instagram — a study-abroad feed students actually follow",
    client: "The Mentors Circle",
    website: "https://www.instagram.com/tmc_abroad/",
    service: "social-media-marketing",
    year: "2026",
    description:
      "A study-abroad consultancy needed an Instagram that mentors, not just markets: guidance posts, new courses, delegate visits and student success spotlights that build trust with students and parents.",
    cover: {
      src: "/assets/Portfolio/thementorscircle-smm-1.webp",
      alt: "The Mentors Circle Instagram feed",
    },
    gallery: [
      {
        src: "/assets/Portfolio/thementorscircle-smm-2.webp",
        alt: "The Mentors Circle Instagram highlights",
      },
    ],
    stats: [
      { value: "4,245", label: "followers" },
      { value: "6", label: "curated highlights" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Study-abroad decisions get made on Instagram now — students compare consultancies by who explains Ireland and the UK best. TMC needed a feed that felt like a mentor: supportive, encouraging, expert — never hard-selling.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Built content pillars: study-abroad guidance, new courses, university delegate visits (Ireland spotlight), 'Shining Stars' student successes and testimonials",
          "Curated 6 highlight stories (Testimonials, Delegate Visit, Shining Stars, Study Abroad, New Courses) so new visitors get the full journey in seconds",
          "Kept a graphic-led, mentor-led tone across every post — simplified overseas options, real proof",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The account now functions as a trusted guide through the overseas journey: 4,245 followers, 6 organized highlights, and a direct line from Instagram curiosity to thementorscircle.com enquiries.",
      },
    ],
  },
  {
    slug: "savoiremedia-social",
    title:
      "Savoire Media on Instagram — a real-estate growth engine with a social-first voice",
    client: "Savoire Media",
    website: "https://www.instagram.com/savoire_media/",
    service: "social-media-marketing",
    year: "2026",
    description:
      "Savoire Media helps real estate brands scale with result-driven digital marketing — the Instagram feed carries that same 'leads to loyalty' growth-engine voice to developers and channel partners.",
    cover: {
      src: "/assets/Portfolio/savoiremedia-smm-1.webp",
      alt: "Savoire Media Instagram feed",
    },
    gallery: [
      {
        src: "/assets/Portfolio/savoiremedia-smm-2.webp",
        alt: "Savoire Media Instagram services",
      },
    ],
    stats: [
      { value: "10+", label: "big brands helped" },
      { value: "6", label: "core growth services" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Real-estate decision-makers scroll Instagram before they ever visit a website. Savoire's social presence needed to build the same credibility as its paid and SEO work: 'Empowering Real Estate with Digital Innovation' — leads to loyalty, not likes.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Positioned the feed around the full growth engine: Search Engine Marketing (PPC), Social Media Marketing, SEO, Lead Generation & CRM integration, Website Development, Brand Strategy & Reputation",
          "Ran the promised process in public: analyse performance → tailor ROI roadmap → manage creatives/targeting/budget → automate nurture/CRM → transparent reporting",
          "Kept the CTA consistent: free audit / free consultation",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The feed now mirrors 10+ big brands' growth stories — from top-tier developers to premium channel partners — improving visibility, increasing site visits and generating high-quality leads.",
      },
    ],
  },
  {
    slug: "dermaglo-social",
    title:
      "DermaGLO on Instagram — a 4.9-star clinic preaching evidence-based aesthetics",
    client: "DermaGLO",
    website: "https://www.instagram.com/dermaglo_laserskin_clinic/",
    service: "social-media-marketing",
    year: "2026",
    description:
      "A Bengaluru laser & skin clinic needed an Instagram that educates like a doctor: clinical reels on evidence-based aesthetics and metabolic health, run by Dr. Vinita Sharma.",
    cover: {
      src: "/assets/Portfolio/dermaglo-smm-1.webp",
      alt: "DermaGLO Instagram feed",
    },
    gallery: [
      {
        src: "/assets/Portfolio/dermaglo-smm-2.webp",
        alt: "DermaGLO Instagram reels",
      },
    ],
    stats: [
      { value: "1,318", label: "followers" },
      { value: "17+", label: "years of experience" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Aesthetic patients don't trust ads — they trust a doctor who explains. DermaGLO needed an Instagram that led with clinical authority (Dr. Vinita Sharma, aesthetic & family physician) instead of before-and-after noise.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Built the feed on clinical education Reels — treatment explainers and real clinic footage",
          "Anchored the bio promise: '17+ yrs experience | Metabolic Health & Evidence-Based Aesthetics'",
          "Styled every post professional and clinical, with zero hard-sell — proof over promises",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The account now works as the clinic's credibility engine: followers arrive pre-sold on expertise, which feeds the 1,30,000+ client base and 4.9/5 Google rating the website already proves.",
      },
    ],
  },
  {
    slug: "panache-skin-clinic",
    title:
      "Panache Skin, Hair & Laser — a Chandigarh clinic where bookings book themselves",
    client: "Panache Skin Clinic",
    website: "https://panacheskinclinic.in/",
    websiteViaHub: true,
    service: "designing-development",
    year: "2026",
    description:
      "A 20-year aesthetic clinic in Chandigarh needed a conversion-first site: online appointments, treatment pages for 8 core services, gallery and testimonials that turn searchers into bookings.",
    cover: {
      src: "/assets/Portfolio/panacheskinclinic-1.webp",
      alt: "Panache Skin Clinic homepage hero",
    },
    gallery: [
      {
        src: "/assets/Portfolio/panacheskinclinic-2.webp",
        alt: "Panache Skin Clinic treatments page",
      },
      {
        src: "/assets/Portfolio/panacheskinclinic-3.webp",
        alt: "Panache Skin Clinic gallery",
      },
      {
        src: "/assets/Portfolio/panacheskinclinic-4.webp",
        alt: "Panache Skin Clinic testimonials",
      },
    ],
    stats: [
      { value: "20+", label: "years in aesthetic care" },
      { value: "8", label: "core treatment categories" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Panache — led by Dr. Parminder Chaman (IMA & CDSI member) — had two decades of results, but patients in Chandigarh, Mohali, Panchkula and Zirakpur were judging the clinic by a website that couldn't answer their first question: can I book, and what will it cost me?",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Built a conversion-first site around online appointment booking",
          "Created treatment pages for laser hair removal, acne, tattoo removal, face tightening, Botox & fillers, microblading, hair transplant and medi-facials",
          "Added clinic gallery, FAQs, testimonials and a blog so patients trust before they book",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The clinic now positions itself as Chandigarh's aesthetic expert — safe, effective, affordable, natural-looking, long-lasting results — with 20+ years of experience behind every page.",
      },
    ],
  },
  {
    slug: "dermaglo-laser-clinic",
    title:
      "DermaGLO — a Bengaluru aesthetics clinic that turns 4.9 stars into bookings",
    client: "DermaGLO",
    website: "https://dermaglo.in/",
    websiteViaHub: true,
    service: "designing-development",
    year: "2026",
    description:
      "A premium Bengaluru dermatology clinic needed a site as advanced as its technology: physician-designed treatments, women's/men's/bridal programs, and a one-click consultation flow.",
    cover: {
      src: "/assets/Portfolio/dermaglo-1.webp",
      alt: "DermaGLO homepage hero",
    },
    gallery: [
      {
        src: "/assets/Portfolio/dermaglo-2.webp",
        alt: "DermaGLO services grid",
      },
      {
        src: "/assets/Portfolio/dermaglo-3.webp",
        alt: "DermaGLO doctor-led care section",
      },
    ],
    stats: [
      { value: "1,30,000+", label: "happy clients treated" },
      { value: "4.9/5", label: "Google rating" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "DermaGLO (Nexus Whitefield Mall, Bengaluru) — led by Dr. Vinita Sharma — had world-class technology and a 4.9-star reputation, but a flat website that didn't sell the 'Your Doctor, Just A Click Away' promise to busy patients.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Rebuilt the hero around 'Discover The Future Of Advanced Skin, Hair & Aesthetic Care' with a one-click Book Consultation flow",
          "Structured premium services: laser hair removal, double chin reduction, GFC/PRP, mesotherapy, HIFU, chemical peels, HydraFacial, skin tightening",
          "Added dedicated Women's, Men's and Bridal Special programs with US-FDA approved technology badges",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The clinic now prints its proof on every page: 1,30,000+ clients treated, 10+ years of experience, and a 4.9/5 Google rating — elevating beauty with confidence, one consultation at a time.",
      },
    ],
  },
  {
    slug: "the-aadi-association",
    title:
      "The AADI — India's aesthetic doctors' association, built to grow a community",
    client: "The AADI",
    website: "https://www.theaadi.org/",
    websiteViaHub: true,
    service: "designing-development",
    year: "2026",
    description:
      "A new professional association for aesthetic doctors needed a membership hub that builds credibility: education, safety and advocacy campaigns, CME programs and a community archive.",
    cover: {
      src: "/assets/Portfolio/theaadi-1.webp",
      alt: "The AADI homepage hero",
    },
    gallery: [
      {
        src: "/assets/Portfolio/theaadi-2.webp",
        alt: "The AADI campaigns section",
      },
      {
        src: "/assets/Portfolio/theaadi-3.webp",
        alt: "The AADI visual archive",
      },
    ],
    stats: [
      { value: "2024", label: "India's aesthetic doctors' association" },
      { value: "3", label: "campaigns — education, safety, advocacy" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Aesthetic medicine in India had no unified voice. The AADI was being founded in 2024 to give aesthetic doctors one association — for education, advocacy and patient-safety standards — but it needed a site that could recruit members and carry that weight from day one.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Built the hero around 'Empowering Aesthetic Doctors in India' with a Become a Member call-to-action",
          "Added the AADI Oath ethics pledge and AE/SAE + grievance reporting forms for safety",
          "Structured three campaigns — Education, Safety, Advocacy — plus a CME Programs & Events hub and a Visual Archive of past workshops",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The association now speaks with one voice across India: a community hub where doctors join, learn and advocate — with blogs, FAQs and a newsletter keeping the profession connected.",
      },
    ],
  },
  {
    slug: "anaya-collections-store",
    title: "The Anaya Collections — a D2C jewellery store that ships worldwide",
    client: "The Anaya Collections",
    website: "https://theanayacollections.com/",
    websiteViaHub: true,
    service: "designing-development",
    year: "2026",
    description:
      "A handcrafted gold-plated jewellery label needed an online store that looks as premium as the product: shop-the-look grids, curated collections and trust signals that turn browsing into orders.",
    cover: {
      src: "/assets/Portfolio/theanayacollections-1.webp",
      alt: "The Anaya Collections storefront hero",
    },
    gallery: [
      {
        src: "/assets/Portfolio/theanayacollections-2.webp",
        alt: "The Anaya Collections shop the look section",
      },
      {
        src: "/assets/Portfolio/theanayacollections-3.webp",
        alt: "The Anaya Collections collections grid",
      },
    ],
    stats: [
      { value: "1L+", label: "customers" },
      { value: "968", label: "customer reviews" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Anaya sold beautifully at Indian exhibitions, but the online story had to carry the same premium feel: gold-plated, anti-tarnish, skin-friendly jewellery at ₹599–₹7,450, sold sight-unseen to first-time buyers.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Built a shop-the-look storefront with collection grids (Anaya's Pick, Everyday Elegance, Italian, Pearl, Mother of Pearl, Painted Blossom)",
          "Surfaced trust upfront: 18K gold plated, anti-tarnish, COD, 7-day returns, free & fast shipping, 1-year replacement warranty",
          "Wove in testimonials and a blog so new visitors got social proof before they bought",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The store now counts over a lakh of customers and 968 reviews, and the brand has carried from Indian exhibitions to showcases in Singapore, Dubai, Bahrain, Thailand and Sri Lanka — crafted in India, worn worldwide.",
      },
    ],
  },
  {
    slug: "mentors-circle-education",
    title:
      "The Mentors Circle — a study-abroad platform that turns enquiries into admissions",
    client: "The Mentors Circle",
    website: "https://thementorscircle.com/",
    websiteViaHub: true,
    service: "designing-development",
    year: "2026",
    description:
      "An overseas education consultancy needed a site that earns trust before the first call: destination pages, scholarship strategy, visa prep and a free counselling flow, all priced at zero.",
    cover: {
      src: "/assets/Portfolio/thementorcircle-1.webp",
      alt: "The Mentors Circle homepage hero",
    },
    gallery: [
      {
        src: "/assets/Portfolio/thementorcircle-2.webp",
        alt: "The Mentors Circle destinations overview",
      },
      {
        src: "/assets/Portfolio/thementorcircle-3.webp",
        alt: "The Mentors Circle application support section",
      },
      {
        src: "/assets/Portfolio/thementorcircle-4.webp",
        alt: "The Mentors Circle student stories",
      },
    ],
    stats: [
      { value: "15,000+", label: "students placed" },
      { value: "97%", label: "visa success rate" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Students comparing Ireland and UK consultancies decide on credibility first: fees, success rates, university access and how they will be guided from application to landing. The old site answered none of that at a glance.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Rebuilt the hero around a free consultation and WhatsApp callback flow",
          "Gave every destination (Ireland, UK, Canada, Australia, NZ, USA) its own counsellor and structured journey",
          "Added a 2,000+ course finder, scholarship strategy and a post-landing support checklist (loans, accommodation, forex, SIM)",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The platform now tracks 15,000+ placements since 2014 at a 97% visa success rate — with ₹0 counselling fee, direct admissions to 14 Irish universities and progression routes to 19 UK universities.",
      },
    ],
  },
  {
    slug: "tharwani-infrastructures",
    title:
      "Tharwani Infrastructures — a real-estate showcase that fills pipelines, not just pages",
    client: "Tharwani Infrastructures",
    website: "https://www.tharwaniinfrastructures.com/",
    websiteViaHub: true,
    service: "designing-development",
    year: "2026",
    description:
      "A 28-year Kalyan developer needed a site that sells Roman-grandeur living: project showcases with specs, inspirational themes, video galleries and enquiry CTAs on every card.",
    cover: {
      src: "/assets/Portfolio/tharwaniinfrastructures-1.webp",
      alt: "Tharwani Infrastructures hero banner",
    },
    gallery: [
      {
        src: "/assets/Portfolio/tharwaniinfrastructures-2.webp",
        alt: "Tharwani Infrastructures project showcase",
      },
      {
        src: "/assets/Portfolio/tharwaniinfrastructures-3.webp",
        alt: "Tharwani Infrastructures inspiration themes",
      },
      {
        src: "/assets/Portfolio/tharwaniinfrastructures-4.webp",
        alt: "Tharwani Infrastructures gallery and stats",
      },
    ],
    stats: [
      { value: "28+", label: "years in building" },
      { value: "8,000+", label: "happy families" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Buyers in Kalyan, Badlapur and Titwala were comparing projects on spec sheets they had to chase down. Tharwani's legacy needed a site that put every Vedant project — Mayfair to Imperial to Millenia — in front of families with the estate's real numbers up front.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Built a project showcase with storeys, BHK and amenities on every card",
          "Added an 'Our Inspiration' layer — Roman, Emirates and French monumental themes",
          "Put enquire/call CTAs on every project, with video galleries, PMR reports and an Instagram-connected community feed",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The site now front-loads 28+ years of trust: 15 successful projects, 55L+ sq. ft. developed, 2,500+ flats under development and 8,000+ happy families — inspired by eminence, crafted beyond luxury.",
      },
    ],
  },
  // {
  //   slug: "aurelia-jewels-search",
  //   title: "Rebuilding search campaigns around real margins",
  //   client: "Aurelia Jewels",
  //   website: "https://aurelia-jewels.example.com",
  //   service: "search-engine-marketing",
  //   year: "2026",
  //   description:
  //     "A jewellery retailer's campaigns were spending on clicks nobody could profit from. We re-derived every bid from margin up.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=75",
  //     alt: "An analytics dashboard open on a laptop",
  //   },
  //   stats: [
  //     { value: "+212%", label: "qualified leads" },
  //     { value: "3.4×", label: "return on ad spend" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "Eight months of paid search, a healthy click volume, and almost no attributed sales. Bids were set to match competitors rather than what a sale was worth.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "list",
  //       items: [
  //         "Rebuilt the bid ceiling from margin per sale and measured conversion rate",
  //         "Split campaigns by product line so high-margin pieces could bid higher",
  //         "Paused the search terms that had never produced a sale in eight months",
  //       ],
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "Spend fell in the first month while qualified enquiries rose. The account now runs on a ceiling nobody has to argue about - the maths decides.",
  //     },
  //   ],
  // },
  // {
  //   slug: "verde-skincare-funnel",
  //   title: "An e-commerce funnel that stopped leaking at checkout",
  //   client: "Verdé Skincare",
  //   website: "https://verde-skincare.example.com",
  //   service: "e-commerce-marketing",
  //   year: "2025",
  //   description:
  //     "Traffic was fine; the checkout wasn't. We fixed the last three screens before touching a single ad.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1603145733146-ae562a55031e?auto=format&fit=crop&w=1600&q=75",
  //     alt: "A phone showing a product page",
  //   },
  //   stats: [
  //     { value: "+41%", label: "checkout conversion" },
  //     { value: "−28%", label: "cart abandonment" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "The store was buying traffic it couldn't keep. Shoppers reached the cart, hesitated at shipping costs, and left.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "paragraph",
  //       text: "We moved delivery estimates above the fold, cut checkout from four screens to two, and put the bundle offer where the hesitation happened instead of on the homepage.",
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "Same traffic, materially more orders - and every ad rupee now lands on a page that finishes the job.",
  //     },
  //   ],
  // },

  // {
  //   slug: "saffron-and-sage-video",
  //   title: "A menu, a reel format, and a queue out the door",
  //   client: "Saffron & Sage",
  //   website: "https://saffron-and-sage.example.com",
  //   service: "graphic-designing-video-editing",
  //   year: "2024",
  //   description:
  //     "One restaurant, inconsistent everything. We built a visual kit and a video format the kitchen could keep up with.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1600&q=75",
  //     alt: "Design materials laid out on a table",
  //   },
  //   stats: [
  //     { value: "+38%", label: "Saturday covers" },
  //     { value: "46", label: "reels in the format" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "Menus, posters and reels each looked like a different restaurant. Nothing was wrong exactly - nothing was recognisable either.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "paragraph",
  //       text: "We designed one menu system, a poster template set, and a fixed 20-second reel format shot in-house: dish, hands, reaction. No voiceover, no stock.",
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "The kitchen can produce a week of video in an afternoon, and regulars started recognising posts before they read the handle.",
  //     },
  //   ],
  // },
  // {
  //   slug: "lumen-interiors-brand",
  //   title: "One identity system for a studio that outgrew its logo",
  //   client: "Lumen Interiors",
  //   website: "https://lumen-interiors.example.com",
  //   service: "branding",
  //   year: "2024",
  //   description:
  //     "Forty documents, four fonts, and no rules. We wrote the system the studio had been improvising for years.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=1600&q=75",
  //     alt: "Brand collateral arranged on a desk",
  //   },
  //   stats: [
  //     { value: "3 weeks", label: "from audit to rollout" },
  //     { value: "+52%", label: "direct enquiries" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "The work was premium; the paperwork wasn't. Proposals, site boards and social posts each used different type, colour, and spacing.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "paragraph",
  //       text: "We kept the mark, rebuilt everything around it - a two-typeface pairing, a four-colour palette with fixed roles, and templates for the twelve documents the studio sends most.",
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "Nothing looks improvised now, and the team stopped asking designers for one-off layouts.",
  //     },
  //   ],
  // },
  // {
  //   slug: "trailhead-paid-ads",
  //   title: "Cutting spend while scaling orders",
  //   client: "Trailhead Outdoors",
  //   website: "https://trailhead-outdoors.example.com",
  //   service: "paid-advertising",
  //   year: "2026",
  //   description:
  //     "The account had grown by adding budget every quarter. We grew it by removing what wasn't working.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=1600&q=75",
  //     alt: "A marketing performance chart on a screen",
  //   },
  //   stats: [
  //     { value: "−31%", label: "cost per order" },
  //     { value: "+58%", label: "monthly orders" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "Four channels, one reporting deck, and a steady rise in cost per order that nobody could attribute to a single cause.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "list",
  //       items: [
  //         "Gave each channel one job and judged it only on that",
  //         "Moved budget out of the two channels returning under half the rest",
  //         "Rebuilt creative around the three products that actually carry margin",
  //       ],
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "Fewer channels, lower cost per order, more orders - and a reporting deck that fits on one page.",
  //     },
  //   ],
  // },
  // {
  //   slug: "paws-and-whiskers-social",
  //   title: "Turning a pet store into a daily follow",
  //   client: "Paws & Whiskers",
  //   website: "https://paws-and-whiskers.example.com",
  //   service: "social-media-optimization",
  //   year: "2025",
  //   description:
  //     "A neighbourhood pet store with a posting problem. We gave the account a reason to exist daily.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1600&q=75",
  //     alt: "A golden retriever puppy holding a flower",
  //   },
  //   stats: [
  //     { value: "+54k", label: "followers in a year" },
  //     { value: "3.2×", label: "link taps" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "Products were listed, discounts were posted, and the audience never grew past friends and family.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "paragraph",
  //       text: "We rebuilt the profile around what owners come for - pet care they can use today - and let the shop appear inside that instead of leading with it.",
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "Followers stopped being a vanity number; link taps became the store's second-busiest storefront.",
  //     },
  //   ],
  // },
  // {
  //   slug: "urban-tadka-influencers",
  //   title: "Creator-led launches for a cloud kitchen",
  //   client: "Urban Tadka",
  //   website: "https://urban-tadka.example.com",
  //   service: "influencer-marketing",
  //   year: "2025",
  //   description:
  //     "No dining room, no walk-ins - so we built launch moments with creators who already had the neighbourhood.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1639591311409-d6499c0784bc?auto=format&fit=crop&w=1600&q=75",
  //     alt: "A phone recording vertical video",
  //   },
  //   stats: [
  //     { value: "2.4M", label: "views across 18 creators" },
  //     { value: "+27%", label: "weekly orders" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "A new kitchen in a crowded delivery zone, with no storefront to drive past and no budget for broad awareness media.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "paragraph",
  //       text: "We picked eighteen creators by delivery radius rather than follower count, gave each one a dish to own, and tracked orders per creator instead of views per post.",
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "The launch week sold out the kitchen, and six creators are now on a monthly rotation.",
  //     },
  //   ],
  // },
  // {
  //   slug: "finlock-homes-seo",
  //   title: "Ranking for the searches that lead to site visits",
  //   client: "Finlock Homes",
  //   website: "https://finlock-homes.example.com",
  //   service: "search-engine-optimization",
  //   year: "2024",
  //   description:
  //     "Traffic for definitional queries nobody nearby. We rebuilt the site around the searches buyers actually make.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=75",
  //     alt: "A notebook beside a laptop during keyword planning",
  //   },
  //   stats: [
  //     { value: "+168%", label: "organic enquiries" },
  //     { value: "12", label: "keywords in the top three" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "The blog ranked for questions, the site ranked for nothing, and sales pages competed with each other for the same phrase.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "list",
  //       items: [
  //         "Merged competing pages so each service had exactly one strong URL",
  //         "Wrote location and buyer-stage pages from the sales team's real call notes",
  //         "Fixed the template issues that had kept half the site out of the index",
  //       ],
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "Twelve commercial keywords moved into the top three, and organic became the channel with the shortest path to a site visit.",
  //     },
  //   ],
  // },
  // {
  //   slug: "bloom-fitness-consulting",
  //   title: "A growth audit that stopped the budget bleed",
  //   client: "Bloom Fitness",
  //   website: "https://bloom-fitness.example.com",
  //   service: "consultant",
  //   year: "2024",
  //   description:
  //     "They didn't need a new strategy deck. They needed someone to say which half of the current one to switch off.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1600&q=75",
  //     alt: "A consultant presenting notes in a meeting",
  //   },
  //   stats: [
  //     { value: "−22%", label: "wasted spend" },
  //     { value: "9 weeks", label: "to payback" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "Membership growth had flattened while spend rose, and every channel reported itself as essential.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "paragraph",
  //       text: "A two-week audit traced each channel to sign-ups and retention, then we cut the two that couldn't show either - and rebuilt the offer they were carrying.",
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "Spend fell by a fifth without losing volume, and the team now reviews channels on a fixed quarterly cadence.",
  //     },
  //   ],
  // },
  // {
  //   slug: "masala-box-affiliate",
  //   title: "A referral program that pays for itself",
  //   client: "Masala Box",
  //   website: "https://masala-box.example.com",
  //   service: "affiliate-marketing",
  //   year: "2025",
  //   description:
  //     "A spice subscription with advocates already talking - we gave them a reason to share with tracking attached.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1633307057722-a4740ba0c5d0?auto=format&fit=crop&w=1600&q=75",
  //     alt: "A package ready to ship",
  //   },
  //   stats: [
  //     { value: "31%", label: "of sales from affiliates" },
  //     { value: "1.9×", label: "program ROI" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "Customers recommended the product constantly and got nothing back, so none of it could be measured and none of it repeated.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "paragraph",
  //       text: "We launched a two-sided referral program with per-share links, a first-box reward, and a public leaderboard for the top ten sharers.",
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "A third of sales now arrive through affiliates, and the reward cost sits comfortably inside the margin.",
  //     },
  //   ],
  // },
  // {
  //   slug: "vidya-online-exam-search",
  //   title: "Exam-season search, planned a quarter ahead",
  //   client: "Vidya Online",
  //   website: "https://vidya-online.example.com",
  //   service: "search-engine-marketing",
  //   year: "2025",
  //   description:
  //     "Coaching enquiries spike for six weeks a year. We built the account so the budget arrives with the spike.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1600&q=75",
  //     alt: "A person working at a laptop",
  //   },
  //   stats: [
  //     { value: "+89%", label: "enrolments from search" },
  //     { value: "−24%", label: "cost per lead" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "Budget ran evenly across the year while demand didn't - the cheapest leads arrived in the off-season, when nobody was enrolling.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "paragraph",
  //       text: "We modelled the last three years of enquiry timing, shifted spend into the six-week windows, and pre-built landing pages for each exam category before the season opened.",
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "The account now spends its budget in the weeks that matter and the sales team gets leads in the order they can call them.",
  //     },
  //   ],
  // },
  // {
  //   slug: "clearroute-logistics-brand",
  //   title: "A B2B brand that finally looks like the operation",
  //   client: "ClearRoute Logistics",
  //   website: "https://clearroute-logistics.example.com",
  //   service: "branding",
  //   year: "2026",
  //   description:
  //     "Six branches, six versions of the logo. One system later, everything the company sends looks like one company.",
  //   cover: {
  //     src: "https://images.unsplash.com/photo-1610376096719-9819725cfb00?auto=format&fit=crop&w=1600&q=75",
  //     alt: "A logistics yard with stacked containers",
  //   },
  //   stats: [
  //     { value: "3 weeks", label: "to full rollout" },
  //     { value: "+44%", label: "inbound enquiries" },
  //   ],
  //   body: [
  //     { type: "heading", text: "The challenge" },
  //     {
  //       type: "paragraph",
  //       text: "Branches had been making their own decks, signage and rate cards for years. Customers travelling between depots saw six different companies.",
  //     },
  //     { type: "heading", text: "What we did" },
  //     {
  //       type: "paragraph",
  //       text: "We consolidated to one mark, one typeface pair and a template kit for the documents that leave the building - proposals, rate cards, vehicle signage, email signatures.",
  //     },
  //     { type: "heading", text: "What changed" },
  //     {
  //       type: "paragraph",
  //       text: "Rollout took three weeks across all six branches, and inbound enquiries rose as the company started reading as one operation.",
  //     },
  //   ],
  // },
];

export function getProjects(service?: string): Project[] {
  const sorted = [...PROJECTS].sort((a, b) => b.year.localeCompare(a.year));
  if (!service) return sorted;
  return sorted.filter((project) => project.service === service);
}

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  return PROJECTS[(index + 1 + PROJECTS.length) % PROJECTS.length];
}

export function getServiceBySlug(slug: string): PortfolioService | undefined {
  return PORTFOLIO_SERVICES.find((service) => service.slug === slug);
}

export type ServiceCount = PortfolioService & { count: number };

export function getServicesWithCounts(): ServiceCount[] {
  return PORTFOLIO_SERVICES.map((service) => ({
    ...service,
    count: PROJECTS.filter((project) => project.service === service.slug)
      .length,
  })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
