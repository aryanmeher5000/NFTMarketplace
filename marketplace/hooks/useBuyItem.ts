import useContractInteraction from "./useContractInteraction";

function useBuyItem(nftAddress: string, tokenId: string, nftPrice: string) {
  return useContractInteraction({
    contractType: "listing",
    args: [nftAddress, BigInt(tokenId)],
    functionName: "buyItem",
    functionValue: nftPrice,
    queryKeysToInvalidate: ["dashboard", "activity", "listing", "listingBulk"],
  });
}

export default useBuyItem;
