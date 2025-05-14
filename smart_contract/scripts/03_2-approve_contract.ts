import { ethers } from "hardhat";

async function mint_nft() {
  const contract_address = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const listingContractAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
  const [owner] = await ethers.getSigners();
  const minting_contract = await ethers.getContractAt("Erc721_Mock", contract_address, owner);

  const tx = await minting_contract.approve(listingContractAddress, 1n);
  const receipt = await tx.wait();

  console.log(receipt);
}

mint_nft();
