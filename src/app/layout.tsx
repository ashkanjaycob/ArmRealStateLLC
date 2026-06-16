import type { Metadata } from "next";
import { Playfair_Display, Inter, Vazirmatn } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arm Real Estate | Premium Yerevan Properties",
  description: "Bilingual (English/Persian) luxury real estate platform in Yerevan, Armenia. Discover exclusive apartments, villas, and penthouses in Kentron, Arabkir, and Cascade.",
  keywords: ["Arm Real Estate", "Yerevan real estate", "Armenia luxury properties", "Cascade penthouse", "Kentron apartments", "املاک ایروان", "خرید خانه در ارمنستان"],
  authors: [{ name: "Arm Real Estate LLC" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} ${vazir.variable} antialiased bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
