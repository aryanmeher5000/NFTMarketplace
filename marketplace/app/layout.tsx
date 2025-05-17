import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import { Toaster } from "sonner";
import "@rainbow-me/rainbowkit/styles.css";
import QueryClientProvider from "@/providers/QueryClientProvider";
import WalletProvider from "@/providers/WalletProvider";
import "./globals.css";
import ReactQueryDevtoolsConfig from "@/components/DevtoolsProvider";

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
          {/* <WalletProvider> */}
          <nav>
            <Navbar />
          </nav>

          <div className="h-[65px] w-full" />

          <main className="p-4 bg-background">{children}</main>

          <Toaster />
          {/* </WalletProvider> */}
        </QueryClientProvider>
      </body>
    </html>
  );
}
