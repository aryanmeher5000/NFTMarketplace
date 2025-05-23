import useContractInteraction from "./useContractInteraction";

const useCancelAuction = (nftAddress: string, tokenId: string) =>
  useContractInteraction("listing", [nftAddress, BigInt(tokenId)], "cancelAuction");

export default useCancelAuction;
