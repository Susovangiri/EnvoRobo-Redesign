
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import Header from "@/components/Header";
import BackToTop from "@/components/BackToTop";
import { CartProvider } from "@/context/CartContext";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Agentation } from "agentation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "EnvoRobo - Advanced GPS Tracking & Fleet Management Solutions",
    template: "%s | EnvoRobo",
  },
  description:
    "EnvoRobo delivers real-time GPS tracking, remote engine lock, and fuel monitoring. B2B customizable fleet management software and white-label GPS apps.",

  metadataBase: new URL("https://envorobo.com"),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "EnvoRobo - Advanced GPS Tracking & Fleet Management Solutions",
    description:
      "EnvoRobo delivers real-time GPS tracking, remote engine lock, and fuel monitoring. B2B customizable fleet management software and white-label GPS apps.",
    url: "https://envorobo.com",
    siteName: "EnvoRobo",
    images: [
      {
        url: "/assets/Hero%20Section.png",
        width: 1200,
        height: 630,
        alt: "EnvoRobo - Smart Car Accessories",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "EnvoRobo - The Revolution of Innovation",
    description:
      "EnvoRobo — The Revolution of Innovation. Products, solutions and articles about smart car accessories.",
    images: ["/assets/Hero%20Section.png"],
    site: "@envorobo",
    creator: "@yourname",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: ["/logo/favicon.ico", "/logo/favicon-32x32.png"],
    apple: "/logo/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${inter.className} min-h-screen bg-white text-slate-900`}
      >
        <CartProvider>
          {/* Global Header - shared by every route */}
          <Header />

          {/* Page content starts below the fixed Header */}
          <main className="min-h-screen pt-[var(--header-height)]">
            {children}
          </main>
        </CartProvider>

        <BackToTop />

        {process.env.NODE_ENV === "development" && <Agentation />}

        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics
            gaId={process.env.NEXT_PUBLIC_GA_ID}
          />
        )}

        {/* Microsoft Clarity Tracking */}
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){
                  (c[a].q=c[a].q||[]).push(arguments)
                };
                t=l.createElement(r);
                t.async=1;
                t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];
                y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "ztxtnnmj5p");
            `,
          }}
        />
      </body>
    </html>
  );
}
