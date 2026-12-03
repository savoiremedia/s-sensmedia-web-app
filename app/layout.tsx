import type { Metadata, Viewport } from "next";
import { Figtree, Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import InitialLoadingScreen from "@/components/InitialLoadingScreen";
import SmoothScroll from "@/components/SmoothScroll";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Same origin the sitemap and robots use — keeps canonical/OG URLs consistent. */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";

const SITE_TITLE = "S-Sense Media | Branding, Marketing & Web Design Agency";
const SITE_DESCRIPTION =
  "S-Sense Media is a creative and digital marketing agency in India — branding, social media, performance ads, SEO and web design that grow brands.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "S-Sense Media",
    "digital marketing agency India",
    "branding agency",
    "social media marketing",
    "performance marketing",
    "SEO services",
    "web design and development",
    "graphic design and video editing",
    "influencer marketing",
    "affiliate marketing",
    "business consultant Ambernath",
    "creative agency Mumbai",
    "best marketing agency ambernath",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "S-Sense Media",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/bg.webp",
        alt: "S-Sense Media — creative and digital marketing agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/bg.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  // Console added
  verification: {
    google: "RngeeI9_Irz747PWmYeVwYREiDBRjvzqXwTILCG6nM8",
  },
  icons: {
    icon: "/logo.avif",
    apple: "/logo.avif",
  },
  authors: [
    {
      name: "Sagar Shah",
      url: "https://shah-sagar.vercel.app",
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#132B3F",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        figtree.variable,
      )}
    >
      <link rel="preload" href="/logo.avif" as="image" />
      <head>
        {/* Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NHT954MQ"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        {/* Clarity added */}
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "z9wz3mln1w");`}
        </Script>
      </head>

      <body
        suppressHydrationWarning
        className="min-h-full 2xl:max-w-[1800px] mx-auto flex flex-col"
      >
        {/* On the first visit of a session this seals the page before the
            loading screen hydrates; on later visits it tags the document so
            the server-rendered loader never paints, and leaves scroll alone.
            InitialLoadingScreen restores the values saved on these attributes. */}
        <Script id="pre-hydration-scroll-lock" strategy="beforeInteractive">
          {`(function(){
  var h = document.documentElement;
  var b = document.body;
  var seen = false;
  try { seen = sessionStorage.getItem("sensmedia:initial-loader:visited") === "1"; } catch (e) {}
  if (seen) {
    h.setAttribute("data-loader-seen", "1");
    return;
  }
  h.setAttribute("data-prev-overflow", h.style.overflow || "");
  h.style.overflow = "hidden";
  h.setAttribute("data-prev-scrollbar-gutter", h.style.scrollbarGutter || "");
  h.style.scrollbarGutter = "stable";
  b.setAttribute("data-prev-overflow", b.style.overflow || "");
  b.style.overflow = "hidden";
})()`}
        </Script>
        <SmoothScroll>
          <InitialLoadingScreen>{children}</InitialLoadingScreen>
        </SmoothScroll>
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
