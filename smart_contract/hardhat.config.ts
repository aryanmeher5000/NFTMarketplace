import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "@nomicfoundation/hardhat-ethers";
require("dotenv").config();
import "chai";

const sepoliaRpcUrl = process.env.SEPOLIA_TESTNET_RPC_URL || "";
const sepoliaPrivateKey = process.env.SEPOLIA_ACCOUNT_PRIVATE_KEY || "";

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  networks: {
    hardhat: {
      chainId: 31337,
    },
    localhost: {
      chainId: 31337,
      url: "http://127.0.0.1:8545/",
      accounts: {
        mnemonic: "test test test test test test test test test test test junk",
      },
    },
    sepolia: {
      chainId: 11155111,
      url: sepoliaRpcUrl,
      accounts: [sepoliaPrivateKey],
    },
  },
};

export default config;
