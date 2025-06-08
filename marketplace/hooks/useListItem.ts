import { parseEther } from "viem";
import useContractInteraction from "./useContractInteraction";

const useListItem = (nftAddress: string, tokenId: string, nftPrice: string) =>
  useContractInteraction({
    contractType: "listing",
    args: [nftAddress, BigInt(tokenId), parseEther(nftPrice)],
    functionName: "listItem",
    queryKeysToInvalidate: ["dashboard", "activity", "listing", "listingBulk"],
  });

export default useListItem;
