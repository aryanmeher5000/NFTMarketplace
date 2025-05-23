import { parseEther } from "viem";
import useContractInteraction from "./useContractInteraction";

const useUpdateItemPrice = (nftAddress: string, tokenId: string, newPrice: string) =>
  useContractInteraction("auction", [nftAddress, BigInt(tokenId), parseEther(newPrice)], "updateItemPrice");

export default useUpdateItemPrice;
