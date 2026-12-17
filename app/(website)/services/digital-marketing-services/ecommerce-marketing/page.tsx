import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

export const metadata: Metadata = {
  title:
    "E-commerce Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best e-commerce marketing company in Ambernath - increase online sales with campaigns built on data, not guesswork, from first click to repeat buyer.",
  keywords: [
    "E-commerce Marketing best company in Ambernath",
    "ecommerce marketing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "E-commerce Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best e-commerce marketing company in Ambernath - increase online sales with campaigns built on data, not guesswork, from first click to repeat buyer.",
    url: "/services/digital-marketing-services/ecommerce-marketing",
  }),
  twitter: twitterPage({
    title:
      "E-commerce Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best e-commerce marketing company in Ambernath - increase online sales with campaigns built on data, not guesswork, from first click to repeat buyer.",
  }),
};

export default function EcommerceMarketing() {
  return <ServicePage />;
}
