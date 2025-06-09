import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import QueryClientProvider from "@/providers/QueryClientProvider";
import WalletProvider from "@/providers/WalletProvider";
import "./globals.css";
import ReactQueryDevtoolsConfig from "@/components/DevtoolsProvider";
import { Metadata } from "next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <QueryClientProvider>
          <ReactQueryDevtoolsConfig />
          <WalletProvider>
            <nav>
              <Navbar />
            </nav>

            <div className="h-[65px] w-full" />

            <main className="p-4 bg-background">{children}</main>
          </WalletProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  title: "Art Ocean | Curated NFT Marketplace for Collectors & Creators",
  description:
    "Discover, buy, sell, or auction unique digital assets on Art Ocean — the NFT marketplace built for trust, transparency, and community-driven insights.",

  keywords: [
    "NFT marketplace",
    "buy NFTs",
    "sell NFTs",
    "digital art",
    "crypto art",
    "NFT auctions",
    "NFT insights",
    "blockchain collectibles",
    "Art Ocean",
    "trusted NFT platform",
  ],
  icons: { icon: "/artOceanLogo.svg" },
};
