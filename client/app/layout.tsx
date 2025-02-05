import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import WalletContextProvider from "@/WalletContextProvider";
import { Toaster } from "sonner";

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
      <WalletContextProvider>
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased dark`}>
          <Navbar />
          <main className="p-4">{children}</main>
          <Toaster />
        </body>
      </WalletContextProvider>
    </html>
  );
}
