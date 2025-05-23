import useContractInteraction from "./useContractInteraction";

function useBuyItem(nftAddress: string, tokenId: string, nftPrice: string) {
  return useContractInteraction("listing", [nftAddress, BigInt(tokenId)], "listItem", nftPrice);
}

export default useBuyItem;
