import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./smooth-scroll";
import CardSpotlight from "./card-spotlight";
import SmokeBackground from "./smoke-background";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tr0j4nW01F",
  description: "Cybersecurity write-ups, labs, and notes by Tr0j4nW01F.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background">
        <SmoothScroll />
        <CardSpotlight />
        <SmokeBackground />
        {children}
      </body>
    </html>
  );
}
