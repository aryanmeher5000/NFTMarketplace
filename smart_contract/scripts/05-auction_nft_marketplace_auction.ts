import { ethers } from "hardhat";

async function auction_nft_marketplace_auction() {
  const [seller] = await ethers.getSigners();

  const mintingContractAddress = "0x4B920EDfF56aAD93ED158BcFe105e075D53ec8fD";
  const mintingContract = await ethers.getContractAt("Erc721_Mock", mintingContractAddress, seller);
  const auction_contract_address = "0x2b1dFEFe93b8a0220c1aC9609Ae4ddbD32109b4E";
  const tokenId = 1n;

  const txApproval = await mintingContract.approve(auction_contract_address, tokenId);
  const approvalReceipt = await txApproval.wait();
  console.log(approvalReceipt);

  const nftAddress = "0x4B920EDfF56aAD93ED158BcFe105e075D53ec8fD";
  const nft_price = ethers.parseEther("1");

  const auction = await ethers.getContractAt("Marketplace_Auction", auction_contract_address, seller);
  const tx = await auction.auctionItem(nftAddress, tokenId, nft_price, 1751241600n);
  const receipt = await tx.wait();
  console.log(receipt);

  process.exit(1);
}

auction_nft_marketplace_auction();
