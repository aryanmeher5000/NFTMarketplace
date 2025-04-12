import { ethers } from "hardhat";
import { mint_nft } from "./03-mint_nft";

async function listing_list_nft() {
  try {
    const { nft_address, token_id } = await mint_nft();
    if (token_id == -1) {
      console.log("Invalid token ID!", token_id);
      process.exit(0);
    }

    const [signer] = await ethers.getSigners();
    const listing_contract = await ethers.getContractAt(
      "Marketplace_Listing",
      "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512",
      signer
    );

    const nft_price = ethers.parseEther("1"); // 1 ETH
    const tx = await listing_contract.listItem(nft_address, token_id, nft_price);
    const receipt = await tx.wait();

    if (!receipt?.logs) {
      console.log("Transaction Failed!");
      process.exit(0);
    }

    //Decode events to find if success
    for (let i = 0; i < receipt.logs.length; i++) {
      const event_desc = listing_contract.interface.parseLog({
        topics: receipt.logs[i].topics,
        data: receipt.logs[i].data,
      });

      console.log(`Event: ${event_desc?.name}`, event_desc?.args);
    }
  } catch (error) {
    console.log("Transaction Reverted or Something Failed!");
    console.log(error);
    process.exit(0);
  }
}

listing_list_nft();
