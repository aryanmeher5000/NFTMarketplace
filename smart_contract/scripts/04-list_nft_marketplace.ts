import { ethers } from "hardhat";

async function list_nft_marketplace() {
  const [seller] = await ethers.getSigners();

  const mintingContractAddress = "0x4B920EDfF56aAD93ED158BcFe105e075D53ec8fD";
  const mintingContract = await ethers.getContractAt("Erc721_Mock", mintingContractAddress, seller);
  const listing_contract_address = "0x7ddf7F103C1563a6C4a138D30EbcD6F775D93b2A";
  const tokenId = 1n;

  const txApproval = await mintingContract.approve(listing_contract_address, tokenId);
  const approvalReceipt = await txApproval.wait();
  console.log(approvalReceipt);

  const nftAddress = "0x4B920EDfF56aAD93ED158BcFe105e075D53ec8fD";
  const nft_price = ethers.parseEther("1");

  const listing = await ethers.getContractAt("Marketplace_Listing", listing_contract_address, seller);
  const tx = await listing.listItem(nftAddress, tokenId, nft_price);
  const receipt = await tx.wait();

  console.log(receipt);
  process.exit(1);
}

list_nft_marketplace();
