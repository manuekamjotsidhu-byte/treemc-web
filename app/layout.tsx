import type { Metadata } from "next";
import { Inter, Instrument_Serif, Pixelify_Sans } from "next/font/google";
import "./globals.css";
import { CurrencyProvider } from "../src/context/CurrencyContext";
import Navbar from "../src/components/Navbar";
import Footer from "../src/components/Footer";
import AnimationController from "../src/components/AnimationController";
import ChristmasEffects from "../src/components/ChristmasEffects";
import JsonLd from "../src/components/JsonLd";
import { SITE_URL, SITE_NAME, OG_IMAGE, organizationLd, websiteLd } from "../src/lib/seo";

const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", variable: "--font-serif" });
const pixel = Pixelify_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", variable: "--font-pixel" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "TreeMC Host – Minecraft, Game Server & VPS Hosting in India",
  description:
    "TreeMC Host: Minecraft and game server hosting, cloud VPS, Windows RDP, Discord bot and web hosting. Servers in India, Dubai, Germany, Singapore, USA and Canada.",
  applicationName: SITE_NAME,
  alternates: { canonical: SITE_URL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }] },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${pixel.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var t=localStorage.getItem("treemc_theme");var isDark=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(isDark){d.classList.add("dark");d.style.backgroundColor="#080c14";d.style.colorScheme="dark";if(!t)localStorage.setItem("treemc_theme","dark");}else{d.style.backgroundColor="#f6f7f9";d.style.colorScheme="light";}}catch(e){}})();`,
          }}
        />
        <noscript>
          <style>{`.rv{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <CurrencyProvider>
          <AnimationController />
          <ChristmasEffects />
          <Navbar />
          <main className="relative z-[1] flex-1">{children}</main>
          <Footer />
        </CurrencyProvider>
      </body>
    </html>
  );
}
