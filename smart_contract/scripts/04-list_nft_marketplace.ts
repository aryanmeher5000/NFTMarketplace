import { ethers } from "hardhat";

async function list_nft_marketplace() {
  const [seller] = await ethers.getSigners();

  const mintingContractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const mintingContract = await ethers.getContractAt("Erc721_Mock", mintingContractAddress, seller);
  const listing_contract_address = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
  const tokenId = 1n;

  const txApproval = await mintingContract.approve(listing_contract_address, tokenId);
  const approvalReceipt = await txApproval.wait();
  console.log(approvalReceipt);

  const nftAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const nft_price = ethers.parseEther("1");

  const listing = await ethers.getContractAt("Marketplace_Listing", listing_contract_address, seller);
  const tx = await listing.listItem(nftAddress, tokenId, nft_price);
  const receipt = await tx.wait();

  console.log(receipt);
  process.exit(1);
}

list_nft_marketplace();
