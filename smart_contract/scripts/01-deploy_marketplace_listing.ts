import { ethers } from "hardhat";

export default async function deploy_marketplace() {
  try {
    console.log("Deploying NFT Marketplace Listing Contract...");

    const [deployer] = await ethers.getSigners();
    console.log(`Using deployer address: ${deployer.address}`);

    // Deploy contract
    const platformFee = 20; //2%
    const minContractBalance = ethers.parseEther("0.5"); // 0.5 ETH
    const MarketplaceListingContractFactory = await ethers.getContractFactory("Marketplace_Listing", deployer);
    const marketplaceListing = await MarketplaceListingContractFactory.deploy(platformFee, minContractBalance);

    console.log("Waiting for deployment confirmation...");
    await marketplaceListing.waitForDeployment();

    // Get deployment transaction receipt
    const deploymentTx = marketplaceListing.deploymentTransaction();
    const receipt = await deploymentTx?.wait();

    if (receipt?.status === 1) {
      console.log(`Listing Contract deployed successfully at: ${await marketplaceListing.getAddress()}`);
      console.log(`Deployment transaction hash: ${receipt.hash}`);
    } else {
      console.error("Listing Contract Deployment failed: Transaction reverted.");
    }

    return marketplaceListing;
  } catch (error) {
    console.error("Error during deployment:", error);
    process.exit(1);
  }
}

deploy_marketplace();
