import { ethers } from "hardhat";

export default async function deploy_mocks() {
  try {
    console.log("Deploying ERC721 Mock Contract...");

    const [deployer] = await ethers.getSigners();
    console.log(`Using deployer address: ${deployer.address}`);

    // Deploy the ERC721 mock contract
    const Mock721Factory = await ethers.getContractFactory("Erc721_Mock", deployer);
    const erc721 = await Mock721Factory.deploy();

    console.log("Waiting for deployment confirmation...");
    await erc721.waitForDeployment();

    // Get deployment transaction receipt
    const deploymentTx = erc721.deploymentTransaction();
    const receipt = await deploymentTx?.wait();

    if (receipt?.status === 1) {
      console.log(`ERC721 Mock Contract deployed successfully at: ${await erc721.getAddress()}`);
      console.log(`Deployment transaction hash: ${receipt.hash}`);
    } else {
      console.error("Deployment failed: Transaction reverted.");
    }

    return erc721;
  } catch (error) {
    console.error("Error during mock contract deployment:", error);
    process.exit(1);
  }
}

deploy_mocks();
