import { ethers } from "hardhat";

export default async function deployMarketplace() {
  try {
    console.log("Deploying NFT Marketplace...");

    const [deployer] = await ethers.getSigners();
    console.log(`Using deployer address: ${deployer.address}`);

    // Deploy contract
    const MarketplaceContractFactory = await ethers.getContractFactory("NFT_Marketplace", deployer);
    const marketplace = await MarketplaceContractFactory.deploy();

    console.log("Waiting for deployment confirmation...");
    await marketplace.waitForDeployment();

    // Get deployment transaction receipt
    const deploymentTx = await marketplace.deploymentTransaction();
    const receipt = await deploymentTx?.wait();

    if (receipt?.status === 1) {
      console.log(`NFT Marketplace deployed successfully at: ${await marketplace.getAddress()}`);
      console.log(`Deployment transaction hash: ${receipt.hash}`);
    } else {
      console.error("Deployment failed: Transaction reverted.");
    }

    return marketplace;
  } catch (error) {
    console.error("Error during deployment:", error);
    process.exit(1);
  }
}

deployMarketplace();
