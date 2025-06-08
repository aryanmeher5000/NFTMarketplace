import useContractInteraction from "./useContractInteraction";

const useDelistItem = (nftAddress: string, tokenId: string) =>
  useContractInteraction({
    contractType: "listing",
    args: [nftAddress, BigInt(tokenId)],
    functionName: "delistItem",
    queryKeysToInvalidate: ["dashboard", "activity", "listing", "listingBulk"],
  });

export default useDelistItem;
