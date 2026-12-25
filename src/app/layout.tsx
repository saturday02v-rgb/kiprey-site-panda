
import Header from "../components/Header";
import Footer from "../components/Footer";
import type { Metadata } from "next";
import { Geist_Mono, Quicksand } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: "500",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tina Kiprey | Artist",
  description: "Original paintings by Tina Kiprey.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${quicksand.variable} ${geistMono.variable}`}>
      <body className={quicksand.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
