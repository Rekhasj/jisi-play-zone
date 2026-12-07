import type { Metadata, Viewport } from "next";
import { Baloo_2, Baloo_Tammudu_2, Fredoka } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({ subsets: ["latin", "latin-ext"], variable: "--font-baloo", weight: ["600", "700", "800"] });
// Telugu side of the print pamphlet only (not preloaded, so the website does not download it).
const tammudu = Baloo_Tammudu_2({ subsets: ["telugu", "latin"], variable: "--font-telugu", weight: ["500", "600", "700", "800"], preload: false });
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://jisiplayzone.com"),
  title: "JiSi Play Zone | Indoor Soft Play & Party Hall in Kuppam",
  description:
    "Kuppam's indoor soft play zone for kids aged 1–12: ball pool, slides, trampoline, sandpit, car & bike rides, and a party hall for birthdays, baby showers, naming ceremonies & family get-togethers. Book on WhatsApp.",
  // bump ?v= whenever the icon changes so browsers drop the cached one
  icons: { icon: "/jisi.svg?v=4" },
  openGraph: {
    title: "JiSi Play Zone, Kuppam",
    description: "Indoor soft play for kids and a party hall for every celebration. Book on WhatsApp.",
    images: [{ url: "/share.png", width: 1080, height: 1080 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f766e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${baloo.variable} ${fredoka.variable} ${tammudu.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
