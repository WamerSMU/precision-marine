import type { Metadata } from "next";
import { Lora, Source_Sans_3 } from "next/font/google";
import { BUSINESS } from "@/config/business";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  /*
    Makes every canonical and every metadata URL resolve absolute. Sourced
    from config so the site origin is stated once, and shared with the
    sitemap, robots.txt, and the home page JSON-LD.
  */
  metadataBase: new URL(BUSINESS.url),
  title: "Precision Marine | Mobile Marine Service in Chicago",
  description:
    "Precision Marine — mobile and dockside service across Chicago and Chicagoland. Toilet systems, electrical, engine diagnostics, generators, and upholstery.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
