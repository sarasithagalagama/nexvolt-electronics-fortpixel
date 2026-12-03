import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchOverlay } from "@/components/search/SearchOverlay";
import { QuickViewModal } from "@/components/products/QuickViewModal";
import { CompareTray } from "@/components/comparison/CompareTray";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexvolt.fortpixel.com"),
  title: {
    default: "NEXVOLT — Technology & Electronics | Power your next.",
    template: "%s | NEXVOLT",
  },
  description:
    "NEXVOLT is a premium electronics and technology e-commerce platform featuring flagship audio, smartphones, wearables, computing, and interactive comparison tools. Designed & Developed by FortPixel.",
  openGraph: {
    title: "NEXVOLT — Technology & Electronics",
    description: "Power your next. Explore next-generation audio, smartphones, wearables, and computing.",
    url: "https://nexvolt.fortpixel.com/",
    siteName: "NEXVOLT",
    type: "website",
    images: ["/og/nexvolt-og.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#0B0D10] text-[#F7F8FA] antialiased">
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <SearchOverlay />
        <QuickViewModal />
        <CompareTray />
      </body>
    </html>
  );
}
