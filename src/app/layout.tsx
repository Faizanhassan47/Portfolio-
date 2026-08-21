import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/lib/smooth-scroll";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Muhammad Faizan — Full-Stack & Mobile Developer",
  description:
    "Muhammad Faizan is a full-stack & mobile application developer specializing in React Native, Expo, Node.js/Express, MongoDB, enterprise platforms, real-time GPS telemetry, and custom WordPress solutions.",
  keywords: [
    "Muhammad Faizan",
    "Full-Stack Developer",
    "React Native Developer",
    "Expo SDK",
    "Node.js",
    "Express.js",
    "MongoDB",
    "WordPress Developer",
    "Islamabad Developer",
    "Enterprise Mobile Platforms",
    "Digital Product Builder"
  ],
  authors: [{ name: "Muhammad Faizan", url: "https://www.linkedin.com/in/m-faizan-dev" }],
  creator: "Muhammad Faizan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://faizan-portfolio.dev",
    title: "Muhammad Faizan — Full-Stack & Mobile Developer",
    description:
      "React Native & Expo mobile platforms, full-stack JavaScript architectures, enterprise portals, and business automation systems.",
    siteName: "Muhammad Faizan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Faizan — Full-Stack & Mobile Developer",
    description:
      "React Native & Expo mobile platforms, full-stack JavaScript architectures, and enterprise portals.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Faizan",
  jobTitle: "Full-Stack & Mobile Developer",
  email: "faizanhassan47@gmail.com",
  telephone: "(+92) 310460472",
  url: "https://faizan-portfolio.dev",
  sameAs: [
    "https://www.linkedin.com/in/m-faizan-dev",
    "https://github.com/Faizanhassan47",
    "https://www.researchgate.net/profile/Muhammad-Hassan-329"
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "HITEC University, Taxila, Pakistan"
  },
  knowsAbout: [
    "React Native",
    "Expo SDK",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "WordPress & WooCommerce",
    "PHP",
    "Socket.IO",
    "TanStack Query",
    "Zustand",
    "Cloudflare Turnstile",
    "Firebase Cloud Messaging"
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "Pakistan"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable} dark`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="bg-[#090909] text-[#F1EFE8] font-sans antialiased selection:bg-[#FF4D1C] selection:text-[#090909]">
        <SmoothScroll>
          <CustomCursor />
          <Navigation />
          <div className="min-h-screen flex flex-col justify-between">
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
