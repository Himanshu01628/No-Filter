import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "No Filter Juice | Animated Fruit Juice Storefront",
  description:
    "Explore a fruit juice storefront concept with animated flavor discovery, product storytelling, and an interactive sample cart.",
  openGraph: {
    type: "website",
    title: "No Filter Juice | Animated Fruit Juice Storefront",
    description:
      "A Next.js fruit juice website concept featuring animated product stories, flavor discovery, and a sample cart.",
  },
  twitter: {
    card: "summary",
    title: "No Filter Juice | Animated Fruit Juice Storefront",
    description:
      "A Next.js fruit juice website concept with animated product stories and flavor discovery.",
  },
};

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import AnimationEngine from "@/components/ui/AnimationEngine";

import LoadingScreen from "@/components/LoadingScreen";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans selection:bg-mango-500 selection:text-white bg-foreground">
        <AnimationEngine />
        <CartProvider>
          <LoadingScreen />
          <Navbar />
          <CartDrawer />
          <main className="flex-grow flex flex-col relative z-10">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
