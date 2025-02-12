import { ethers } from "hardhat";
import mintingABI from "../artifacts/contracts/ERC721_Implementation.sol/ERC721_Implementation.json";
import listingABI from "../artifacts/contracts/NFT_Marketplace_Listing.sol/NFT_Marketplace_Listings.json";

export async function listNft() {
  const { SEPOLIA_TESTNET_RPC_URL, SEPOLIA_ACCOUNT_PRIVATE_KEY } = process.env;
  const provider = ethers.getDefaultProvider(SEPOLIA_TESTNET_RPC_URL);
  const signer = new ethers.Wallet(SEPOLIA_ACCOUNT_PRIVATE_KEY || "", provider);

  const minter = new ethers.Contract("0x59e9e60f6Ce4113e759b41F60E7F1E89Ddf5a045", mintingABI.abi, signer);
  const lister = new ethers.Contract("0xC1F249d5A4623ccf86c9153F52d551ADD934eE64", listingABI.abi, signer);

  try {
    // console.log("Approving...");
    // await minter.approve("0xC1F249d5A4623ccf86c9153F52d551ADD934eE64", 1);
    // console.log("Approved...");

    console.log("Listing...");
    const tx = await lister.listItem("0x59e9e60f6Ce4113e759b41F60E7F1E89Ddf5a045", 1, ethers.parseEther("0.001"));
    const receipt = await tx.wait();
    console.log("Listed...");

    console.log("Transaction hash: ", receipt.hash);

    console.log(receipt.logs);
    console.log(receipt.data);
  } catch (err) {
    console.log(err);
  }
}

listNft();
