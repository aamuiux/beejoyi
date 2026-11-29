import type { Metadata, Viewport } from "next";
import { Anek_Bangla } from "next/font/google";
import { MobileTabBar, SiteFooter } from "@/components/home/sections";
import { SiteHeader } from "@/components/home/site-header";
import { HomeProvider } from "@/lib/home-state";
import "./globals.css";

// Anek Bangla is the single typeface for the whole site (Bangla + Latin, variable weight and width).
const anek = Anek_Bangla({
  variable: "--font-anek",
  subsets: ["bengali", "latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "বিজয়ী (Beejoyi): শিক্ষার্থীদের কনটেস্ট, গেম আর সার্টিফিকেট",
  description:
    "প্রি-স্কুল থেকে এইচএসসি: বাংলাদেশের শিক্ষার্থীদের জন্য কনটেস্ট, গেম আর সার্টিফিকেট, এক জায়গায়।",
};

// "cover" lets iPhones report their safe areas, so the bottom bars clear the home indicator.
// Pinch-zoom stays allowed (accessibility); the page just never gets wider than the screen.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" className={`${anek.variable} h-full`}>
      <body className="min-h-full isolate">
        <HomeProvider>
          {/* iOS Safari ignores sideways clipping on <html>/<body>; a wrapper is what actually stops the page widening */}
          <div className="overflow-x-clip">
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
          <MobileTabBar />
        </HomeProvider>
      </body>
    </html>
  );
}
