import type { Metadata } from "next";
import { Nunito, Geist } from 'next/font/google';
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import { NextIntlClientProvider } from "next-intl";
import Footer from "@/components/layout/Footer";
import {ReactNode} from "react";
import LoadingScreen from "@/components/layout/LoadingScreen";
import LenisProvider from "@/components/layout/LenisProvider";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // choose weights you need
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mohamed-gara.netlify.app"),
  title: {
    default: "Mohamed Gara – Full-Stack Software developer",
    template: "%s | Mohamed Gara", // pages only set the first part
  },
  description:
      "Mohamed Gara, full-stack developer from Tunisia. 2+ years at international companies. Websites, booking and AI. Open to remote, onsite, freelance or full-time.",
  openGraph: {
    title:"Mohamed Gara",
    description:
        "Mohamed Gara, full-stack developer from Tunisia. 2+ years at international companies. Websites, booking and AI. Open to remote, onsite, freelance or full-time.",
    type: "website",
    siteName: "Mohamed Gara",
    url: "https://mohamed-gara.netlify.app",
    locale: "en_US",
    images: [
      {
        url: "https://mohamed-gara.netlify.app/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Platform preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Gara – Full-Stack Software Developer",
    description:
        "Mohamed Gara, full-stack developer from Tunisia. 2+ years at international companies. Websites, booking and AI. Open to remote, onsite, freelance or full-time.",
    images: ["https://mohamed-gara.netlify.app/og-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" data-theme="mytheme" className={cn("font-sans", geist.variable)}>
      <body
        className={`${nunito.variable} antialiased p-0 m-0`}
      >
        <NextIntlClientProvider>
          <LenisProvider >
            <LoadingScreen />
            <Navigation />
            {children}
            <Footer />
          </LenisProvider >
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
