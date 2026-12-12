import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import GrainOverlay from "@/components/GrainOverlay";
import { siteConfig, founder, sameAs } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: "360Invo — Engineering Intelligent Solutions for a Connected World",
    template: "%s | 360Invo",
  },
  description:
    "360Invo is a technology and engineering solutions company. We bring embedded engineering, electronics, IoT, software, mobile, AI and Edge AI together to build intelligent, connected and purpose-driven systems.",
  keywords: [
    "Technology and Engineering Solutions Company",
    "Embedded Engineering Services",
    "Custom Software Engineering",
    "IoT Development Solutions",
    "AI and Machine Learning Solutions",
    "Edge AI Development",
    "Product Development and Prototyping",
    "Embedded Systems Development",
    "Embedded Systems Company",
    "IoT Development",
    "IoT Device Development",
    "IoT Solutions",
    "Firmware Development",
    "Edge AI",
    "TinyML",
    "Mobile Application Development",
    "Embedded AI",
    "Product Engineering",
    "IoT Product Development",
    "Connected Devices",
    "Smart Device Development",
    "AI at the Edge",
  ],
  openGraph: {
    title: "360Invo — Engineering Intelligent Solutions for a Connected World",
    description:
      "Embedded engineering, IoT, software, mobile, AI and Edge AI — engineered as one connected system.",
    url: siteUrl,
    siteName: "360Invo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "360Invo — Engineering Intelligent Solutions for a Connected World",
    description:
      "Embedded engineering, IoT, software, mobile, AI and Edge AI — engineered as one connected system.",
  },
  // Google Search Console ownership verification. Not a secret — the token is
  // published in the page head by design.
  verification: {
    google: "kJbFfzK83iAFuQ3bkOxwxB0PDvaMaGt6shfV9J2PPK0",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Declares the site itself as an entity, distinct from the organization.
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "360Invo",
    url: siteUrl,
    publisher: { "@id": `${siteUrl}/#organization` },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "360Invo",
    url: siteUrl,
    logo: `${siteUrl}/logo.jpg`,
    description:
      "360Invo is a technology and product engineering company specializing in embedded systems, IoT devices, mobile applications, Edge AI, and TinyML.",
    slogan: "Engineering Intelligent Solutions for a Connected World.",
    email: siteConfig.email,
    telephone: siteConfig.phone,
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.email,
      telephone: siteConfig.phone,
      contactType: "customer service",
    },
    // Only emitted once the identity is confirmed in data/site.ts. No
    // credentials, employers or qualifications are asserted here.
    // Ties this site to its other public profiles — a brand-search signal.
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(founder.name
      ? {
          founder: {
            "@type": "Person",
            name: founder.name,
            ...(founder.designation ? { jobTitle: founder.designation } : {}),
            ...(founder.photo ? { image: `${siteUrl}${founder.photo}` } : {}),
          },
        }
      : {}),
  };

  return (
    // suppressHydrationWarning: the inline script below adds the `js` class to
    // <html> before React hydrates, so the client className intentionally
    // differs from the server's. This suppresses the warning for THIS element's
    // attributes only -- it does not extend to any descendant.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/*
          Marks the document as JS-capable before first paint so the scroll-reveal
          hidden state in globals.css can apply without a flash. Content is visible
          by default, so if this never runs the page still renders in full.
          The timer is a safety net: if the main bundle fails to hydrate, reveal
          everything rather than leaving the page blank.
        */}
        {/* Default matches the dark theme; ThemeToggle rewrites it on change. */}
        <meta name="theme-color" content="#080b12" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.add('js');" +
              // Theme is resolved before first paint so there is no flash of
              // the wrong palette. Stored choice wins; otherwise follow the
              // device, defaulting to dark when it expresses no preference.
              "try{var s=localStorage.getItem('360invo-theme');" +
              "var t=s==='light'||s==='dark'?s:" +
              "(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');" +
              "d.setAttribute('data-theme',t);" +
              "var m=document.querySelector('meta[name=\\'theme-color\\']');" +
              "if(m)m.setAttribute('content',t==='light'?'#f5f7fa':'#080b12');" +
              "}catch(e){d.setAttribute('data-theme','dark');}" +
              "setTimeout(function(){d.classList.add('reveal-all')},2500);",
          }}
        />
      </head>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationSchema, websiteSchema]).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
        <MotionProvider>
          <a
            href="#main-content"
            className="fixed left-2 top-2 z-[100] -translate-y-24 rounded bg-emerald-fill px-4 py-2 text-sm font-semibold text-on-emerald transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <GrainOverlay />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
