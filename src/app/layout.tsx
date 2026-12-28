import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_CONFIG } from "@/data/site-config";
import "./globals.css";

const geistMono = localFont({
  src: "../../public/fonts/GeistMono-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-geist-mono",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "../../public/fonts/PlusJakartaSans-Variable.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-plus-jakarta",
  display: "swap",
});

const appleGaramond = localFont({
  src: [
    {
      path: "../../public/fonts/AppleGaramond-Light.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/AppleGaramond-LightItalic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-apple-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_CONFIG.meta.title,
  description: SITE_CONFIG.meta.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} ${plusJakartaSans.variable} ${appleGaramond.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
