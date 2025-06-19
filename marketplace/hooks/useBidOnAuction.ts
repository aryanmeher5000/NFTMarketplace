import { parseEther } from "viem";
import useContractInteraction from "./useContractInteraction";

const useBidOnAuction = (nftAddress: string, tokenId: string, bidAmount: string) =>
  useContractInteraction({
    contractType: "auction",
    args: [nftAddress, BigInt(tokenId)],
    functionName: "makeBid",
    functionValue: parseEther(bidAmount).toString(),
    queryKeysToInvalidate: ["activity", "auction", "auctionBulk"],
  });

export default useBidOnAuction;
