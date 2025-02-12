import { ethers } from "hardhat";
import listingABI from "../artifacts/contracts/ERC721_Implementation.sol/ERC721_Implementation.json";

export async function mintNFT() {
  const [deployer] = await ethers.getSigners();

  const { SEPOLIA_TESTNET_RPC_URL, SEPOLIA_ACCOUNT_PRIVATE_KEY } = process.env;
  const provider = ethers.getDefaultProvider(SEPOLIA_TESTNET_RPC_URL);
  const signer = new ethers.Wallet(SEPOLIA_ACCOUNT_PRIVATE_KEY || "", provider);

  const minting = new ethers.Contract("0x59e9e60f6Ce4113e759b41F60E7F1E89Ddf5a045", listingABI.abi, signer);

  try {
    console.log("Minting...");
    const tx = await minting.mint(deployer.address);
    const receipt = await tx.wait();
    console.log("Minted...");

    console.log("Transaction hahs: ", receipt.hash);

    console.log(receipt.logs);
    console.log(receipt.data);
  } catch (err) {
    console.log(err);
  }
}

mintNFT();
