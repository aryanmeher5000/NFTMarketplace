"use client";

import { http, WagmiProvider } from "wagmi";
import { mainnet, sepolia } from "wagmi/chains";
import { getDefaultConfig, RainbowKitProvider, darkTheme } from "@rainbow-me/rainbowkit";
import { PropsWithChildren } from "react";

const projectId = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID;
if (!projectId) throw Error("Provide Wallet Connect project_id!");

const config = getDefaultConfig({
  appName: "art_ocean",
  projectId: projectId,
  chains: [mainnet, sepolia],
  transports: {
    [sepolia.id]: http("https://eth-sepolia.g.alchemy.com/v2/..."),
  },
  ssr: true,
});

const WalletProvider = ({ children }: PropsWithChildren) => {
  return (
    <WagmiProvider config={config}>
      <RainbowKitProvider theme={darkTheme()}>{children}</RainbowKitProvider>
    </WagmiProvider>
  );
};

export default WalletProvider;
