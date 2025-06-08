import useContractInteraction from "./useContractInteraction";

const useSettleAuctionImmediately = (nftAddress: string, tokenId: string) =>
  useContractInteraction({
    contractType: "auction",
    args: [nftAddress, BigInt(tokenId)],
    functionName: "settleAuctionImmediately",
    queryKeysToInvalidate: ["dashboard", "activity", "auction", "auctionBulk"],
  });

export default useSettleAuctionImmediately;
