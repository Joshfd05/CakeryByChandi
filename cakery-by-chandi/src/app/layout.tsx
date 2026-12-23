import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Cakery by Chandi | Custom Cakes, Wedding Structures & Shorteats — Wennappuwa, Sri Lanka",
  description:
    "Personal cake atelier of Ruvani Fernando in Wennappuwa, Sri Lanka. Custom cakes, wedding structures, sugar-craft, and shorteats. Inquiries via WhatsApp.",
};

export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: "#FDF1E2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-linen font-sans text-deep">{children}</body>
    </html>
  );
}
