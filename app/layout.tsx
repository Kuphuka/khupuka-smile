import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://smilewatiiphone.co.za"),
  title: {
    default: "Smile Wati iPhone — Premium iPhones at Affordable Prices",
    template: "%s | Smile Wati iPhone",
  },
  description:
    "Brand new, quality tested iPhones with nationwide delivery across South Africa. Shop iPhone X through iPhone 16 at trusted, affordable prices.",
  keywords: [
    "iPhone South Africa",
    "buy iPhone",
    "affordable iPhone",
    "brand new iPhone",
    "iPhone delivery South Africa",
  ],
  openGraph: {
    title: "Smile Wati iPhone — Premium iPhones at Affordable Prices",
    description:
      "Brand new, quality tested iPhones with nationwide delivery across South Africa.",
    type: "website",
    locale: "en_ZA",
    siteName: "Smile Wati iPhone",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smile Wati iPhone — Premium iPhones at Affordable Prices",
    description:
      "Brand new, quality tested iPhones with nationwide delivery across South Africa.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={inter.variable}>
      <body className="font-body bg-white text-ink antialiased">
        <Navbar />
        <main className="pt-16 md:pt-[72px]">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
