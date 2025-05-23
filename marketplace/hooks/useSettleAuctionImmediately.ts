import useContractInteraction from "./useContractInteraction";

const useSettleAuctionImmediately = (nftAddress: string, tokenId: string) =>
  useContractInteraction("auction", [nftAddress, BigInt(tokenId)], "settleAuctionImmediately");

export default useSettleAuctionImmediately;
