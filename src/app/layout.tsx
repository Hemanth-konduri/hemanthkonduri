import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Header } from "@/components/Header";
import { QuickInfoDrawer } from "@/components/QuickInfoDrawer";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { SITE_INFO } from "@/data/portfolio";

const neueRegular = localFont({
  src: "./fonts/NeueMontreal-Regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-neue-regular",
  display: "swap",
});

const neueMedium = localFont({
  src: "./fonts/NeueMontreal-Medium.woff2",
  weight: "500",
  style: "normal",
  variable: "--font-neue-medium",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter-Regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_INFO.title,
  description: SITE_INFO.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${neueRegular.variable} ${neueMedium.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#1a5241] text-[#18231d]">
        <SmoothScrollProvider>
          <Preloader />
          <Header />
          <QuickInfoDrawer />
          {/* Main sliding card surface (z-3) sitting above fixed Footer (z-0) */}
          <div className="relative z-[3] rounded-b-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.28)] print:rounded-none print:shadow-none">
            <main>{children}</main>
          </div>
          {/* Spacer revealing fixed curtain Footer underneath */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-[1] h-[100svh] min-h-[600px] print:hidden"
          />
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
