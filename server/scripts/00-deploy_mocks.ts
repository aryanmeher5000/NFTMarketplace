import { ethers } from "hardhat";

export async function deploy_mocks() {
  //Get signers
  const [signer] = await ethers.getSigners();

  //Get the contract
  const Mock721 = await ethers.getContractFactory("MockERC721", { signer });
  const erc721 = await Mock721.deploy();
  erc721.waitForDeployment();

  return erc721;
}
