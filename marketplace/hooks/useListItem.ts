import { parseEther } from "viem";
import useContractInteraction from "./useContractInteraction";

const useListItem = (nftAddress: string, tokenId: string, nftPrice: string) =>
  useContractInteraction("listing", [nftAddress, BigInt(tokenId), parseEther(nftPrice)], "listItem");

export default useListItem;
