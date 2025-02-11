import { ethers } from "hardhat";

export default async function deployAuction() {
  try {
    console.log("Deploying ERC721 contract...");

    const [deployer] = await ethers.getSigners();
    console.log(`Using deployer address: ${deployer.address}`);

    // Deploy contract
    const MintingContractFactory = await ethers.getContractFactory("ERC721_Implementation", deployer);
    const mint = await MintingContractFactory.deploy();

    console.log("Waiting for deployment confirmation...");
    await mint.waitForDeployment();

    // Get deployment transaction receipt
    const deploymentTx = await mint.deploymentTransaction();
    const receipt = await deploymentTx?.wait();

    if (receipt?.status === 1) {
      console.log(`NFT Marketplace Auction deployed successfully at: ${await mint.getAddress()}`);
      console.log(`Deployment transaction hash: ${receipt.hash}`);
    } else {
      console.error("Deployment failed: Transaction reverted.");
      return;
    }

    return mint;
  } catch (error) {
    console.error("Error during deployment:", error);
    process.exit(1);
  }
}

deployAuction();
