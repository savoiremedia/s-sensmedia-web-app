import CtaBand from "@/components/CtaBand";

export default function TeamCta() {
  return (
    <CtaBand
      heading="Want to be part of this?"
      description="We're often hiring curious, talented people. Take a look at what's open right now - or send us your portfolio anyway."
      primary={{ label: "View open positions", href: "/work-with-us/careers" }}
      secondary={{ label: "Refer & earn", href: "/work-with-us/refer-&-earn" }}
    />
  );
}
