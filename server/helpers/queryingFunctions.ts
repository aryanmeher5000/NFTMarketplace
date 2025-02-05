import { NFT } from "../models/nft";

export async function addItem(nftAddress: string, tokenId: number, seller: string, price: number, royaltyAmount: BigInt) {
  await NFT.create({
    nftAddress,
    tokenId,
    seller,
    price,
    royaltyAmount,
  });
}

export function updateItem() {}

export function deleteItem() {}
