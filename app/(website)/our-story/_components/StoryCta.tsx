import CtaBand from "@/components/CtaBand";

export default function StoryCta() {
  return (
    <CtaBand
      heading="Ready to start something?"
      description="Tell us where you want to take the brand - we'll tell you how we'd get there. The first conversation is free."
      primary={{ label: "Send us a message", href: "/contact-us" }}
      secondary={{
        label: "See our case studies",
        href: "/portfolio/case-studies",
      }}
    />
  );
}
