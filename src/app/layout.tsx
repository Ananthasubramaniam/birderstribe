import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://birderstribe.in"),
  title: {
    default: "BirdersTribe | Birdwatching & Nature Community in Chennai",
    template: "%s | BirdersTribe",
  },
  description:
    "BirdersTribe is a Chennai-based birdwatching and nature community. Join bird walks, nature explorations, citizen science, and conservation-minded experiences. Discover. Observe. Connect. Conserve.",
  keywords: [
    "BirdersTribe",
    "birdwatching Chennai",
    "bird walks Chennai",
    "nature community Chennai",
    "citizen science",
    "bird conservation",
    "nature walks",
  ],
  openGraph: {
    title: "BirdersTribe | Discover. Observe. Connect. Conserve.",
    description:
      "A Chennai-based community for birdwatching, nature exploration, and conservation-minded action.",
    type: "website",
    locale: "en_IN",
    siteName: "BirdersTribe",
  },
  twitter: {
    card: "summary_large_image",
    title: "BirdersTribe",
    description:
      "Birdwatching, nature exploration, and conservation-minded community in Chennai.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-full bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-forest focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
