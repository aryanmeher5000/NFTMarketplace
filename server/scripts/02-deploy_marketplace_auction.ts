import { ethers } from "hardhat";

export default async function deployListing() {
  try {
    console.log("Deploying NFT Marketplace Auction Contract...");

    const [deployer] = await ethers.getSigners();
    console.log(`Using deployer address: ${deployer.address}`);

    // Deploy contract
    const platformFee = 25; //2.5%
    const minBidIncrementPercentage = 5; // 0.5%
    const minAuctionInterval = 18000; // 5 Hours
    const maxAuctionInterval = 7776000; // 3 Months
    const automationInterval = 900; // 15 Mins
    const minContractBalance = ethers.parseEther("0.5"); // 0.5 Ether
    const MarketplaceAuctionContractFactory = await ethers.getContractFactory("Marketplace_Auction", deployer);
    const marketplaceAuction = await MarketplaceAuctionContractFactory.deploy(
      platformFee,
      minBidIncrementPercentage,
      minAuctionInterval,
      maxAuctionInterval,
      automationInterval,
      minContractBalance
    );

    console.log("Waiting for deployment confirmation...");
    await marketplaceAuction.waitForDeployment();

    // Get deployment transaction receipt
    const deploymentTx = marketplaceAuction.deploymentTransaction();
    const receipt = await deploymentTx?.wait();

    if (receipt?.status === 1) {
      console.log(`Auction Contract deployed successfully at: ${await marketplaceAuction.getAddress()}`);
      console.log(`Deployment transaction hash: ${receipt.hash}`);
    } else {
      console.error("Deployment failed: Transaction reverted.");
    }

    return marketplaceAuction;
  } catch (error) {
    console.error("Error during deployment:", error);
    process.exit(1);
  }
}

deployListing();
