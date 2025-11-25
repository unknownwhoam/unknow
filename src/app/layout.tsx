import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import Footer from "@/components/Fotter";
import Header from "@/components/Header";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Royal Game",
  description: "Royal Game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir="rtl" lang="en">
      <body
        className={`${vazirmatn.variable} antialiased`}
      >
        <Header />

        <AppProviders>{children}</AppProviders>
        <Footer />

      </body>
    </html>
  );
}
