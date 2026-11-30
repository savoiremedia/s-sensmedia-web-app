import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../_lib/meta";
import AboutHero from "./_components/AboutHero";
import BrandCarousel from "./_components/BrandCarousel";
import CeoStory from "./_components/CeoStory";
import ExperienceStory from "./_components/ExperienceStory";
import MissionVision from "./_components/MissionVision";
import StoryCta from "./_components/StoryCta";
import Testimonials from "./_components/Testimonials";
import WhyChooseUs from "./_components/WhyChooseUs";
import WorkProcess from "./_components/WorkProcess";

export const metadata: Metadata = {
  title: "Our Story - S-Sense Media",
  description:
    "How S-Sense Media went from a two-person studio in Mumbai to a full team for branding, video editing, marketingh and web - and how we'd work with you.",
  openGraph: openGraphPage({
    title: "Our Story - S-Sense Media",
    description:
      "How S-Sense Media went from a two-person studio in Mumbai to a full team for branding, video editing, marketingh and web - and how we'd work with you.",
    url: "/our-story",
    type: "website",
  }),
  twitter: twitterPage({
    title: "Our Story - S-Sense Media",
    description:
      "How S-Sense Media went from a two-person studio in Mumbai to a full team for branding, video editing, marketingh and web - and how we'd work with you.",
  }),
};

export default function OurStory() {
  return (
    <>
      <AboutHero />
      <ExperienceStory />
      <CeoStory />
      <MissionVision />
      <WhyChooseUs />
      <WorkProcess />
      <BrandCarousel />
      <Testimonials />
      <StoryCta />
    </>
  );
}
