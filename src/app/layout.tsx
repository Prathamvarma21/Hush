import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Preloader } from "@/components/chrome/Preloader";
import { HeaderNav } from "@/components/chrome/HeaderNav";
import { CartDrawer } from "@/components/chrome/CartDrawer";
import { SearchOverlay } from "@/components/chrome/SearchOverlay";
import { Footer } from "@/components/chrome/Footer";
import { ToastBanner } from "@/components/chrome/ToastBanner";

const syne = localFont({
  src: [
    { path: "./fonts/syne-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/syne-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/syne-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = localFont({
  src: [
    {
      path: "./fonts/plus-jakarta-sans-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/plus-jakarta-sans-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/plus-jakarta-sans-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/plus-jakarta-sans-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

const instrument = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HUSH — Futuristic Luxury Designer Handbags",
  description:
    "Not Made to Blend In. Sculptural luxury leather and liquid-chrome handbags designed by HUSH.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${instrument.variable}`}
    >
      <body className="bg-white text-[#111111] antialiased selection:bg-[#DB859F] selection:text-white">
        <SmoothScrollProvider>
          <Preloader />
          <HeaderNav />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <ToastBanner />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
