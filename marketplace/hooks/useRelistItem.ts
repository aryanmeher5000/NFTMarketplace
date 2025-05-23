import useContractInteraction from "./useContractInteraction";

const useRelistItem = (nftAddress: string, tokenId: string) =>
  useContractInteraction("listing", [nftAddress, BigInt(tokenId)], "relistItem");

export default useRelistItem;
