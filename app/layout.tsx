import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, Pixelify_Sans } from "next/font/google";
import "./globals.css";
import { CurrencyProvider } from "../src/context/CurrencyContext";
import Navbar from "../src/components/Navbar";
import Footer from "../src/components/Footer";
import AnimationController from "../src/components/AnimationController";
import JsonLd from "../src/components/JsonLd";
import { SITE_URL, SITE_NAME, OG_IMAGE, organizationLd, websiteLd } from "../src/lib/seo";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const pixel = Pixelify_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-pixel" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "TreeMC Host – Minecraft, Game Server & VPS Hosting in India",
  description:
    "TreeMC Host: Minecraft and game server hosting, cloud VPS, Windows RDP, Discord bot and web hosting. Servers in India, Dubai, Germany, Singapore, USA and Canada.",
  applicationName: SITE_NAME,
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }] },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
  manifest: "/manifest.webmanifest",
  appleWebApp: { title: SITE_NAME, statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

export const viewport: Viewport = {
  themeColor: "#050a14",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${pixel.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var t=localStorage.getItem("treemc_theme");var isDark=t!=="light";if(isDark){d.classList.add("dark");d.style.backgroundColor="#050a14";d.style.colorScheme="dark";}else{d.style.backgroundColor="#f6f7f9";d.style.colorScheme="light";}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <CurrencyProvider>
          <AnimationController />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CurrencyProvider>
      </body>
    </html>
  );
}
