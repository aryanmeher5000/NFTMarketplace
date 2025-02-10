import { ethers } from "hardhat";

export default async function deployAuction() {
  try {
    console.log("Deploying NFT Marketplace Auction...");

    const [deployer] = await ethers.getSigners();
    console.log(`Using deployer address: ${deployer.address}`);

    // Deploy contract
    const AuctionContractFactory = await ethers.getContractFactory("NFT_Marketplace_Auctions", deployer);
    const auction = await AuctionContractFactory.deploy(5184000, 500, 400, 1200); //2 months 5%-Increment 4%-Platfrom_Fee 20min-AutomationInterval

    console.log("Waiting for deployment confirmation...");
    await auction.waitForDeployment();

    // Get deployment transaction receipt
    const deploymentTx = await auction.deploymentTransaction();
    const receipt = await deploymentTx?.wait();

    if (receipt?.status === 1) {
      console.log(`NFT Marketplace Auction deployed successfully at: ${await auction.getAddress()}`);
      console.log(`Deployment transaction hash: ${receipt.hash}`);
    } else {
      console.error("Deployment failed: Transaction reverted.");
    }

    return auction;
  } catch (error) {
    console.error("Error during deployment:", error);
    process.exit(1);
  }
}

deployAuction();
