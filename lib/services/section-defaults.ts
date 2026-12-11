import { DEFAULT_DATA as d42 } from "@/app/(website)/services/business-services/brand-management/_components/PartnerBenefits";
import { DEFAULT_DATA as d41 } from "@/app/(website)/services/business-services/brand-management/_components/PositioningStatement";
import { DEFAULT_DATA as d43 } from "@/app/(website)/services/business-services/brand-management/_components/WhyChooseMatrix";
import { DEFAULT_DATA as d40 } from "@/app/(website)/services/business-services/consultant/_components/BookingPanel";
import { DEFAULT_DATA as d39 } from "@/app/(website)/services/business-services/consultant/_components/WhatYouGet";
import { DEFAULT_DATA as d38 } from "@/app/(website)/services/business-services/consultant/_components/WhyChooseChecklist";
import { DEFAULT_DATA as d46 } from "@/app/(website)/services/business-services/graphic-designing-&-video-editing/_components/DeliverablesPoster";
import { DEFAULT_DATA as d44 } from "@/app/(website)/services/business-services/graphic-designing-&-video-editing/_components/FormatSpecimen";
import { DEFAULT_DATA as d45 } from "@/app/(website)/services/business-services/graphic-designing-&-video-editing/_components/WhyChoosePane";
import { DEFAULT_DATA as d23 } from "@/app/(website)/services/digital-marketing-services/affiliate-marketing/_components/ProgrammeIntro";
import { DEFAULT_DATA as d25 } from "@/app/(website)/services/digital-marketing-services/affiliate-marketing/_components/ProgrammeLedger";
import { DEFAULT_DATA as d24 } from "@/app/(website)/services/digital-marketing-services/affiliate-marketing/_components/ReferralPanel";
import { DEFAULT_DATA as d26 } from "@/app/(website)/services/digital-marketing-services/affiliate-marketing/_components/WhyAffiliate";
import { DEFAULT_DATA as d20 } from "@/app/(website)/services/digital-marketing-services/ecommerce-marketing/_components/IntroStatement";
import { DEFAULT_DATA as d21 } from "@/app/(website)/services/digital-marketing-services/ecommerce-marketing/_components/StoreJourney";
import { DEFAULT_DATA as d22 } from "@/app/(website)/services/digital-marketing-services/ecommerce-marketing/_components/WhySelectLedger";
import { DEFAULT_DATA as d29 } from "@/app/(website)/services/digital-marketing-services/influencer-marketing/_components/CollaborationSteps";
import { DEFAULT_DATA as d28 } from "@/app/(website)/services/digital-marketing-services/influencer-marketing/_components/MatchBand";
import { DEFAULT_DATA as d27 } from "@/app/(website)/services/digital-marketing-services/influencer-marketing/_components/TheNetwork";
import { DEFAULT_DATA as d31 } from "@/app/(website)/services/digital-marketing-services/influencer-marketing/_components/WhatYouGet";
import { DEFAULT_DATA as d30 } from "@/app/(website)/services/digital-marketing-services/influencer-marketing/_components/WhyChoose";
import { DEFAULT_DATA as d16 } from "@/app/(website)/services/digital-marketing-services/paid-advertising/_components/AdAnatomy";
import { DEFAULT_DATA as d19 } from "@/app/(website)/services/digital-marketing-services/paid-advertising/_components/CampaignDeliverables";
import { DEFAULT_DATA as d17 } from "@/app/(website)/services/digital-marketing-services/paid-advertising/_components/ChannelTable";
import { DEFAULT_DATA as d18 } from "@/app/(website)/services/digital-marketing-services/paid-advertising/_components/WhyChooseClaims";
import { DEFAULT_DATA as d33 } from "@/app/(website)/services/digital-marketing-services/social-media-marketing/_components/DifferentiatorSheet";
import { DEFAULT_DATA as d32 } from "@/app/(website)/services/digital-marketing-services/social-media-marketing/_components/FeedList";
import { DEFAULT_DATA as d34 } from "@/app/(website)/services/digital-marketing-services/social-media-marketing/_components/ServicesAccordion";
import { DEFAULT_DATA as d35 } from "@/app/(website)/services/digital-marketing-services/social-media-optimization/_components/ContentCalendar";
import { DEFAULT_DATA as d37 } from "@/app/(website)/services/digital-marketing-services/social-media-optimization/_components/SmoOutcomes";
import { DEFAULT_DATA as d36 } from "@/app/(website)/services/digital-marketing-services/social-media-optimization/_components/WhyChooseSmo";
import { DEFAULT_DATA as d14 } from "@/app/(website)/services/web-services/designing-development/_components/BuildSpec";
import { DEFAULT_DATA as d13 } from "@/app/(website)/services/web-services/designing-development/_components/BuildTimeline";
import { DEFAULT_DATA as d11 } from "@/app/(website)/services/web-services/designing-development/_components/SiteSkeleton";
import { DEFAULT_DATA as d10 } from "@/app/(website)/services/web-services/designing-development/_components/SpecStrip";
import { DEFAULT_DATA as d15 } from "@/app/(website)/services/web-services/designing-development/_components/WhatYouGet";
import { DEFAULT_DATA as d12 } from "@/app/(website)/services/web-services/designing-development/_components/WhyChoose";
import { DEFAULT_DATA as d6 } from "@/app/(website)/services/web-services/search-engine-marketing/_components/AuctionFormula";
import { DEFAULT_DATA as d5 } from "@/app/(website)/services/web-services/search-engine-marketing/_components/SearchResults";
import { DEFAULT_DATA as d7 } from "@/app/(website)/services/web-services/search-engine-marketing/_components/TargetingControls";
import { DEFAULT_DATA as d9 } from "@/app/(website)/services/web-services/search-engine-marketing/_components/WhatYouGet";
import { DEFAULT_DATA as d8 } from "@/app/(website)/services/web-services/search-engine-marketing/_components/WhyChoose";
import { DEFAULT_DATA as d4 } from "@/app/(website)/services/web-services/search-engine-optimization/_components/BeyondBasics";
import { DEFAULT_DATA as d3 } from "@/app/(website)/services/web-services/search-engine-optimization/_components/PaidVsOrganic";
import { DEFAULT_DATA as d1 } from "@/app/(website)/services/web-services/search-engine-optimization/_components/RankClimb";
import { DEFAULT_DATA as d0 } from "@/app/(website)/services/web-services/search-engine-optimization/_components/SearchResults";
import { DEFAULT_DATA as d2 } from "@/app/(website)/services/web-services/search-engine-optimization/_components/ServiceGroups";

export const SECTION_DEFAULTS: Record<string, Record<string, unknown>> = {
  "web-services/search-engine-optimization": {
    searchResults: d0,
    rankClimb: d1,
    serviceGroups: d2,
    paidVsOrganic: d3,
    beyondBasics: d4,
  },
  "web-services/search-engine-marketing": {
    searchResults: d5,
    auctionFormula: d6,
    targetingControls: d7,
    whyChoose: d8,
    whatYouGet: d9,
  },
  "web-services/designing-development": {
    specStrip: d10,
    siteSkeleton: d11,
    whyChoose: d12,
    buildTimeline: d13,
    buildSpec: d14,
    whatYouGet: d15,
  },
  "digital-marketing-services/paid-advertising": {
    adAnatomy: d16,
    channelTable: d17,
    whyChooseClaims: d18,
    campaignDeliverables: d19,
  },
  "digital-marketing-services/ecommerce-marketing": {
    introStatement: d20,
    storeJourney: d21,
    whySelectLedger: d22,
  },
  "digital-marketing-services/affiliate-marketing": {
    programmeIntro: d23,
    referralPanel: d24,
    programmeLedger: d25,
    whyAffiliate: d26,
  },
  "digital-marketing-services/influencer-marketing": {
    theNetwork: d27,
    matchBand: d28,
    collaborationSteps: d29,
    whyChoose: d30,
    whatYouGet: d31,
  },
  "digital-marketing-services/social-media-marketing": {
    feedList: d32,
    differentiatorSheet: d33,
    servicesAccordion: d34,
  },
  "digital-marketing-services/social-media-optimization": {
    contentCalendar: d35,
    whyChooseSmo: d36,
    smoOutcomes: d37,
  },
  "business-services/consultant": {
    whyChooseChecklist: d38,
    whatYouGet: d39,
    bookingPanel: d40,
  },
  "business-services/brand-management": {
    positioningStatement: d41,
    partnerBenefits: d42,
    whyChooseMatrix: d43,
  },
  "business-services/graphic-designing-&-video-editing": {
    formatSpecimen: d44,
    whyChoosePane: d45,
    deliverablesPoster: d46,
  },
};
