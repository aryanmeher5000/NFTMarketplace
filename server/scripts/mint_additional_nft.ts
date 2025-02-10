import { ethers } from "hardhat";
import contractAbi from "../artifacts/contracts/MockERC721.sol/MockERC721.json";

async function add_listing() {
  const [deployer, seller] = await ethers.getSigners();

  const connectSeller = new ethers.Contract("0x5fbdb2315678afecb367f032d93f642f64180aa3", contractAbi.abi, seller);
  await connectSeller.mint(seller);
}

add_listing();
