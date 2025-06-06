"use client";

import { RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { PropsWithChildren } from "react";
import { WagmiProvider } from "wagmi";
import { createConfig, http } from "wagmi";
import { mainnet, sepolia, type Chain } from "wagmi/chains";
import { injected, metaMask, walletConnect, coinbaseWallet } from "wagmi/connectors";

// Define custom Hardhat chain
const hardhat: Chain = {
  id: 31337,
  name: "Hardhat",
  nativeCurrency: {
    name: "Blyat",
    symbol: "SB",
    decimals: 18,
  },
  rpcUrls: {
    default: { http: ["http://127.0.0.1:8545"] },
    public: { http: ["http://127.0.0.1:8545"] },
  },
  blockExplorers: {
    default: { name: "Hardhat", url: "http://localhost:8545" },
  },
  testnet: true,
};

// Validate WalletConnect Project ID
const projectId = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID;
if (!projectId) throw new Error("Provide Wallet Connect project_id!");

// Setup wagmi config manually
export const config = createConfig({
  chains: [mainnet, sepolia, hardhat],
  connectors: [
    injected(),
    metaMask(),
    coinbaseWallet({ appName: "art_ocean" }),
    walletConnect({ projectId, showQrModal: true }),
  ],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http("https://eth-sepolia.g.alchemy.com/v2/..."),
    [hardhat.id]: http("http://127.0.0.1:8545"),
  },
  ssr: true,
});

// Custom Provider wrapper
const WalletProvider = ({ children }: PropsWithChildren) => {
  return (
    <WagmiProvider config={config}>
      <RainbowKitProvider>{children}</RainbowKitProvider>
    </WagmiProvider>
  );
};

export default WalletProvider;
