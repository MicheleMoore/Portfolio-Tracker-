import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Space_Grotesk, Syne } from "next/font/google";
import "@/app/globals.css";

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display"
});

const body = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "OP Mainnet Wallet Radar",
  description: "A sharper OP Mainnet tracker for EVM wallets, tokens, collectibles and transaction flow."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
