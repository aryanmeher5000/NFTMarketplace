import useContractInteraction from "./useContractInteraction";

const useRelistItem = (nftAddress: string, tokenId: string) =>
  useContractInteraction({
    contractType: "listing",
    args: [nftAddress, BigInt(tokenId)],
    functionName: "relistItem",
    queryKeysToInvalidate: ["dashboard", "activity", "listing", "listingBulk"],
  });

export default useRelistItem;
