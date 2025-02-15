import { ethers } from "hardhat";
import contract from "../artifacts/contracts/ERC721_Implementation.sol/ERC721_Implementation.json";

async function mintNFT() {
  const [deployer] = await ethers.getSigners();
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const contractAbi = contract.abi;

  const connected = new ethers.Contract(contractAddress, contractAbi, deployer);
  const tx = await connected.mint(deployer);
  await tx.wait();
  console.log("Minted");
}

mintNFT();
