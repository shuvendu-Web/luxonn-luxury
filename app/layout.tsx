import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LUXONN | Luxury Real Estate",
  description: "World-class premium luxury real estate.",
  openGraph: {
    title: "LUXONN | Luxury Real Estate",
    description: "World-class premium luxury real estate.",
    url: "https://luxonn.com",
    siteName: "LUXONN",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Luxonn Premium Real Estate",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUXONN | Luxury Real Estate",
    description: "World-class premium luxury real estate.",
    images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop"],
  },
};

import { NotificationProvider } from "./context/NotificationContext";
import ScrollToTop from "./components/ScrollToTop";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bebas.variable}`}>
      <body className="antialiased min-h-screen">
        <NotificationProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <ScrollToTop />
        </NotificationProvider>
      </body>
    </html>
  );
}
