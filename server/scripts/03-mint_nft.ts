import { ethers } from "hardhat";

export async function mint_nft(): Promise<{ nft_address: string; token_id: number }> {
  const zero_address = ethers.ZeroAddress;
  try {
    console.log("Minting NFT...");

    const [signer] = await ethers.getSigners();
    const minting_contract = await ethers.getContractAt("Erc721_Mock", "0x5FbDB2315678afecb367f032d93F642f64180aa3", signer);

    const signerAddress = await signer.getAddress();
    console.log(`Using signer address ${signerAddress}`);

    const tx = await minting_contract.mint(signerAddress);
    const receipt = await tx.wait();
    const nft_address = await minting_contract.getAddress();

    if (!receipt?.logs || receipt.logs.length === 0) {
      console.log("Minting NFT Transaction failed!");
      return { nft_address: zero_address, token_id: -1 };
    }

    const event = minting_contract.interface.parseLog({
      topics: receipt.logs[0].topics,
      data: receipt.logs[0].data,
    });

    const token_id = event?.args?.tokenId ?? -1;

    return { nft_address, token_id };
  } catch (error) {
    console.log("Minting NFT transaction failed!");
    console.error(error);
    return { nft_address: zero_address, token_id: -1 };
  }
}
