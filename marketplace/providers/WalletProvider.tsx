"use client";

import getWalletConfig from "@/lib/getWalletConfig";
import { PropsWithChildren } from "react";
import { WagmiProvider } from "wagmi";

// Custom Provider wrapper
const WalletProvider = ({ children }: PropsWithChildren) => {
  const config = getWalletConfig();

  return <WagmiProvider config={config}>{children}</WagmiProvider>;
};

export default WalletProvider;
