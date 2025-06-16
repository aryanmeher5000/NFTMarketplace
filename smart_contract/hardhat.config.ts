import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "@nomicfoundation/hardhat-ethers";
require("dotenv").config();
import "chai";

const localhostRpcUrl = process.env.RPC_PROVIDER_DEV || "";

const testnetRpcUrl = process.env.RPC_PROVIDER_PROD || "";
const testnetPrivateKey = process.env.TESTNET_PRIVATE_KEY || "";

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  networks: {
    localhost: {
      chainId: 31337,
      url: localhostRpcUrl,
      mining: {
        auto: true,
        interval: 1000,
      },
      accounts: {
        mnemonic: "test test test test test test test test test test test junk",
      },
    },
    sepolia: {
      chainId: 11155111,
      url: testnetRpcUrl,
      accounts: [testnetPrivateKey],
    },
  },
};

export default config;
