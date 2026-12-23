import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CurrencyProvider } from "../src/context/CurrencyContext";
import Navbar from "../src/components/Navbar";
import Footer from "../src/components/Footer";
import JsonLd from "../src/components/JsonLd";
import { SITE_URL, SITE_NAME, OG_IMAGE, organizationLd, websiteLd } from "../src/lib/seo";

const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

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
    <html lang="en" className={`${sans.variable} dark`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            // Dark is the default. Light only when the visitor has chosen it.
            __html: `(function(){try{if(localStorage.getItem("treemc_theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <CurrencyProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CurrencyProvider>
      </body>
    </html>
  );
}
