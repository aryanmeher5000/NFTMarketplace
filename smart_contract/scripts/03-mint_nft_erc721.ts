import { ethers } from "hardhat";
import minting_contract_abi from "../artifacts/contracts/Erc721_Mock.sol/Erc721_Mock.json";

async function mint_nft() {
  const contract_address = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const [owner] = await ethers.getSigners();
  const owner_address = await owner.getAddress();
  const minting_contract = await ethers.getContractAt("Erc721_Mock", contract_address, owner);

  const tx = await minting_contract.mint(owner_address);
  const receipt = await tx.wait();

  console.log(receipt);
}

mint_nft();
