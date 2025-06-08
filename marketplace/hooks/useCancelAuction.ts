import useContractInteraction from "./useContractInteraction";

const useCancelAuction = (nftAddress: string, tokenId: string) =>
  useContractInteraction({
    contractType: "listing",
    args: [nftAddress, BigInt(tokenId)],
    functionName: "cancelAuction",
    queryKeysToInvalidate: ["dashboard", "activity", "auction", "auctionBulk"],
  });

export default useCancelAuction;
