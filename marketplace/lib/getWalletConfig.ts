import { createConfig, http } from "wagmi";
import { Chain, sepolia } from "wagmi/chains";
import { coinbaseWallet, injected, metaMask, walletConnect } from "wagmi/connectors";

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
  testnet: true,
};

const alchemyApiKey = process.env.NEXT_PUBLIC_ALCHEMY_API_KEY;
const projectId = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID;
if (!projectId) throw new Error("Provide Wallet Connect project_id!");

export const config = createConfig({
  chains: [sepolia, hardhat],
  connectors: [
    injected(),
    metaMask(),
    coinbaseWallet({ appName: "art_ocean" }),
    walletConnect({ projectId, showQrModal: true }),
  ],
  transports: {
    [sepolia.id]: http(`https://eth-sepolia.g.alchemy.com/v2/${alchemyApiKey}`),
    [hardhat.id]: http("http://127.0.0.1:8545"),
  },
  ssr: true,
});

const getWalletConfig = () => config;

export default getWalletConfig;
