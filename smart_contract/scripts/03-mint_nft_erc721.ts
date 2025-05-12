import { ethers } from "hardhat";
import minting_contract_abi from "../artifacts/contracts/Erc721_Mock.sol/Erc721_Mock.json";

async function mint_nft() {
  const contract_address = "0x4B920EDfF56aAD93ED158BcFe105e075D53ec8fD";
  const owner_address = "0x5dCEf0151F26D3d2700186BE938Bd8f25a32C0a6";
  const [owner] = await ethers.getSigners();
  const minting_contract = await ethers.getContractAt("Erc721_Mock", contract_address, owner);

  const tx = await minting_contract.mint(owner_address);
  const receipt = await tx.wait(3);

  console.log(receipt);
}

mint_nft();
