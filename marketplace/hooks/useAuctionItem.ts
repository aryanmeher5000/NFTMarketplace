import { parseEther } from "viem";
import useContractInteraction from "./useContractInteraction";

const useAuctionItem = (nftAddress: string, tokenId: string, startingPrice: string, endTime: string) =>
  useContractInteraction(
    "auction",
    [nftAddress, BigInt(tokenId), parseEther(startingPrice), BigInt(endTime)],
    "auctionItem"
  );

export default useAuctionItem;
