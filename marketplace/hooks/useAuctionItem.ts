import { parseEther } from "viem";
import useContractInteraction from "./useContractInteraction";

const useAuctionItem = (nftAddress: string, tokenId: string, startingPrice: string, endTime: string) =>
  useContractInteraction({
    contractType: "auction",
    args: [nftAddress, BigInt(tokenId), parseEther(startingPrice), BigInt(endTime)],
    functionName: "auctionItem",
    queryKeysToInvalidate: ["dashboard", "activity", "auction", "auctionBulk"],
  });

export default useAuctionItem;
