import type { Metadata } from "next";
import { Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { UtilityBar } from "@/components/UtilityBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OrganizationJsonLd } from "@/components/JsonLd";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ilendingcarloanrefinancing.com"),
  title: {
    default: "iLending — Auto Loan Refinancing | Save an average of $148/mo",
    template: "%s | iLending",
  },
  description:
    "iLending takes your auto loan to 50+ lenders and brings back terms they won't publish. Check your rate with no credit score impact. Average client saves $148 a month.",
  applicationName: "iLending",
  authors: [{ name: "iLending" }],
  openGraph: {
    type: "website",
    siteName: "iLending",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${publicSans.variable} ${plexMono.variable}`}>
      <body>
        <OrganizationJsonLd />
        <UtilityBar />
        <Header />
        <main id="main" style={{ minHeight: "60vh" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
