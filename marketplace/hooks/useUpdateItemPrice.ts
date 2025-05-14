import { useWriteContract, useSimulateContract, useChainId } from "wagmi";
import { abi as listingContractAbi } from "@/lib/marketplaceListingAbi.json";
import { parseEther } from "viem";

function useDelistItem(nftAddress: string, tokenId: string, newPrice: string) {
  const chainId = useChainId();

  const currEnv = process.env.NODE_ENV;
  const listingContractAddress =
    currEnv === "development"
      ? process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_DEV
      : process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_PROD;

  const { data: simulateData, error: simulateError } = useSimulateContract({
    address: listingContractAddress as `0x${string}`,
    abi: listingContractAbi,
    functionName: "relistItem",
    args: [nftAddress, BigInt(tokenId), parseEther(newPrice)],
    chainId,
    query: {
      enabled: Boolean(listingContractAddress && nftAddress && tokenId && newPrice),
    },
  });
  const { writeContract, data: hash, error: writeError, isPending, isSuccess, isError, reset } = useWriteContract();

  const relistItem = () => {
    if (simulateData?.request) {
      writeContract(simulateData.request);
    }
  };

  return {
    relistItem,
    hash,
    error: simulateError || writeError,
    isPending,
    isSuccess,
    isError,
    reset,
  };
}

export default useDelistItem;
