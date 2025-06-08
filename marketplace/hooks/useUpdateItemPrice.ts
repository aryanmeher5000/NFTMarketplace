import { parseEther } from "viem";
import useContractInteraction from "./useContractInteraction";

const useUpdateItemPrice = (nftAddress: string, tokenId: string, newPrice: string) =>
  useContractInteraction({
    contractType: "auction",
    args: [nftAddress, BigInt(tokenId), parseEther(newPrice)],
    functionName: "updateItemPrice",
    queryKeysToInvalidate: ["dashboard", "activity", "listing", "listingBulk"],
  });

export default useUpdateItemPrice;
