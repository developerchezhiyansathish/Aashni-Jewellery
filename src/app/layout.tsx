import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { HeaderWrapper } from "@/components/layout/header-wrapper";
import { CartSidebar } from "@/components/cart/cart-sidebar";
import { WishlistSidebar } from "@/components/wishlist/wishlist-sidebar";
import { Toaster } from "react-hot-toast";
import { Toaster as ShadcnToaster } from "@/components/ui/toaster";
import { ChatbotProvider } from "@/components/ui/chatbot-provider";
import HeaderNew from "@/components/layout/headernew";
import Footer from "@/components/layout/footernew";
import AuthProvider from "@/components/providers/AuthProvider";
import "./globals.css";
import "./tailwind.css";

/* GOOGLE FONTS SETUP */

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aashni - Premium Jewelry Collection",
    template: "%s | Aashni",
  },
  description:
    "Discover exquisite handcrafted jewelry pieces that blend traditional artistry with contemporary elegance. Premium gold, diamond, and gemstone collections.",
  keywords: [
    "jewelry",
    "premium jewelry",
    "gold jewelry",
    "diamond jewelry",
    "handcrafted jewelry",
    "luxury accessories",
    "bridal jewelry",
    "engagement rings",
    "necklaces",
    "earrings",
    "bracelets",
    "Indian jewelry",
  ],
  authors: [{ name: "Aashni Jewelry" }],
  creator: "Aashni Jewelry",
  metadataBase: new URL("https://aashni.com"),
  openGraph: {
    title: "Aashni - Premium Jewelry Collection",
    description:
      "Discover exquisite handcrafted jewelry pieces that blend traditional artistry with contemporary elegance.",
    url: "https://aashni.com",
    siteName: "Aashni Jewelry",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Aashni Jewelry Collection",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aashni - Premium Jewelry Collection",
    description:
      "Discover exquisite handcrafted jewelry pieces that blend traditional artistry with contemporary elegance.",
    images: ["/og-image.jpg"],
    creator: "@aashni_jewelry",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/fav-icon-aashini.webp",
    shortcut: "/images/fav-icon-aashini.webp",
    apple: "/images/fav-icon-aashini.webp",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${montserrat.variable}`}
    >
      <body className="min-h-screen antialiased">
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
          >
            <ChatbotProvider>
              <div className="relative flex min-h-screen flex-col">
                <HeaderNew />
                <main className="flex-1">{children}</main>
                <Footer />
              </div>

              <CartSidebar />
              <WishlistSidebar />

              <Toaster
                position="bottom-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: "#F8F6F0",
                    color: "#0A0A0A",
                    border: "1px solid #D4AF37",
                  },
                }}
              />

              <ShadcnToaster />
            </ChatbotProvider>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
