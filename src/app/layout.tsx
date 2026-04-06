import type { Metadata } from "next";
import { Allura, Cormorant_Garamond, Manrope } from "next/font/google";
import BackgroundGradientGlow from "@/components/ui/background-gradient-glow";
import "./globals.css";

const sansFont = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const serifFont = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const scriptFont = Allura({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Emma & Gabriel | Mariage en Provence",
  description: "Site de mariage elegant pour partager les informations, le programme et le RSVP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${sansFont.variable} ${serifFont.variable} ${scriptFont.variable} h-full antialiased`}
    >
      <body className="relative min-h-full isolate flex flex-col">
        <BackgroundGradientGlow className="fixed inset-0" />
        <div className="relative z-10 flex min-h-full flex-col">{children}</div>
      </body>
    </html>
  );
}
