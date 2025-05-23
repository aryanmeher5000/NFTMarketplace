import useContractInteraction from "./useContractInteraction";

const useBidOnAuction = (nftAddress: string, tokenId: string, bidAmount: string) =>
  useContractInteraction("auction", [nftAddress, BigInt(tokenId)], "makeBid", bidAmount);

export default useBidOnAuction;
