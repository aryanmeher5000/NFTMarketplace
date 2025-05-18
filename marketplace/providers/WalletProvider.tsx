"use client";

import useGetCurrentTheme from "@/hooks/useGetCurrentTheme";
import { connectorsForWallets, darkTheme, getDefaultWallets, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { PropsWithChildren } from "react";
import { createConfig, http, WagmiProvider } from "wagmi";
import { mainnet, sepolia, type Chain } from "wagmi/chains";

const hardhat: Chain = {
  id: 31337,
  name: "Hardhat",
  nativeCurrency: {
    name: "Blyat",
    symbol: "BT",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["http://127.0.0.1:8545"],
    },
    public: {
      http: ["http://127.0.0.1:8545"],
    },
  },
  blockExplorers: {
    default: { name: "Hardhat", url: "http://localhost:8545" },
  },
  testnet: true,
};

const projectId = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID;
if (!projectId) throw Error("Provide Wallet Connect project_id!");

const { wallets } = getDefaultWallets();
const connectors = connectorsForWallets([...wallets], {
  projectId,
  appName: "art_ocean",
});

export const config = createConfig({
  chains: [mainnet, sepolia, hardhat],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http("https://eth-sepolia.g.alchemy.com/v2/..."),
    [hardhat.id]: http("http://127.0.0.1:8545"),
  },
  connectors,
  ssr: true,
});

const WalletProvider = ({ children }: PropsWithChildren) => {
  const theme = useGetCurrentTheme();

  return (
    <WagmiProvider config={config}>
      <RainbowKitProvider theme={theme[0] === "dark" ? darkTheme() : null}>{children}</RainbowKitProvider>
    </WagmiProvider>
  );
};

export default WalletProvider;
