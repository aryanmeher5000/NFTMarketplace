import useContractInteraction from "./useContractInteraction";

function useBuyItem(nftAddress: string, tokenId: string, nftPrice: string) {
  return useContractInteraction({
    contractType: "listing",
    args: [nftAddress, BigInt(tokenId)],
    functionName: "listItem",
    functionValue: nftPrice,
    queryKeysToInvalidate: ["dashboard", "activity", "listing", "listingBulk"],
  });
}

export default useBuyItem;
