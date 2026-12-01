import type { Metadata } from "next";
import localFont from "next/font/local";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";

const clashDisplay = localFont({
  src: "./fonts/ClashDisplay-Variable.woff2",
  variable: "--font-clash",
  weight: "200 700",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = "https://vercel.com/allan-muli/allan-muli-portfolio/DhkiLxxZkH5qyYD77QCcGmDrg5mX";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Allan Muli | Developer Portfolio",
  description: "Portfolio of Allan Muli, aspiring software engineer and web developer.",
  openGraph: {
    title: "Allan Muli | Developer Portfolio",
    description: "Portfolio of Allan Muli, aspiring software engineer and web developer.",
    url: "/",
    siteName: "Allan Muli",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Allan Muli | Developer Portfolio",
    description: "Portfolio of Allan Muli, aspiring software engineer and web developer.",
  },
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
      data-scroll-behavior="smooth"
      className={`motion-safe:scroll-smooth ${clashDisplay.variable} ${spaceGrotesk.variable}`}
    >
      <body className="bg-background font-body text-foreground antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
