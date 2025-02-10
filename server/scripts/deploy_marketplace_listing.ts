import { ethers } from "hardhat";

export async function deploy_marketplace_listing() {
  //Get signers
  const [signer] = await ethers.getSigners();

  //Get the contract
  const MarketplaceListingFactory = await ethers.getContractFactory("NFT_Marketplace_Listings", { signer });
  const marketplaceListing = await MarketplaceListingFactory.deploy(200);
  await marketplaceListing.waitForDeployment();

  return marketplaceListing;
}

deploy_marketplace_listing();
