import { ethers } from "hardhat";

export default async function deployListing() {
  try {
    console.log("Deploying NFT Marketplace Listing...");

    const [deployer] = await ethers.getSigners();
    console.log(`Using deployer address: ${deployer.address}`);

    // Deploy contract
    const ListingContractFactory = await ethers.getContractFactory("NFT_Marketplace_Listings", deployer);
    const listing = await ListingContractFactory.deploy(200); //2% BPS

    console.log("Waiting for deployment confirmation...");
    await listing.waitForDeployment();

    // Get deployment transaction receipt
    const deploymentTx = await listing.deploymentTransaction();
    const receipt = await deploymentTx?.wait();

    if (receipt?.status === 1) {
      console.log(`NFT Marketplace Listing deployed successfully at: ${await listing.getAddress()}`);
      console.log(`Deployment transaction hash: ${receipt.hash}`);
    } else {
      console.error("Deployment failed: Transaction reverted.");
    }

    return listing;
  } catch (error) {
    console.error("Error during deployment:", error);
    process.exit(1);
  }
}

deployListing();
