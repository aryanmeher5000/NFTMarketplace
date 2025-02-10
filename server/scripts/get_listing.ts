import { ethers } from "hardhat";
import contractAbi from "../artifacts/contracts/NFT_Marketplace_Listing.sol/NFT_Marketplace_Listings.json";

async function add_listing() {
  const [deployer] = await ethers.getSigners();

  const connectSeller = new ethers.Contract("0xe7f1725e7734ce288f8367e1bb143e90bb3f0512", contractAbi.abi, deployer);
  const res = await connectSeller.getListing("0x5fbdb2315678afecb367f032d93f642f64180aa3", 2);

  console.log(res);
}

add_listing();
