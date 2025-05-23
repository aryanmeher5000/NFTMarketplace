import useContractInteraction from "./useContractInteraction";

const useDelistItem = (nftAddress: string, tokenId: string) =>
  useContractInteraction("listing", [nftAddress, BigInt(tokenId)], "delistItem");

export default useDelistItem;
