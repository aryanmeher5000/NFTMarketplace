import { useWriteContract, useSimulateContract, useChainId } from "wagmi";
import { abi as listingContractAbi } from "@/lib/marketplaceListingAbi.json";

function useDelistItem(nftAddress: string, tokenId: string) {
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
    args: [nftAddress, BigInt(tokenId)],
    chainId,
    query: {
      enabled: Boolean(listingContractAddress && nftAddress && tokenId),
    },
  });
  const { writeContract, data: hash, error: writeError, isPending, isSuccess, isError, reset } = useWriteContract();

  const delistItem = () => {
    if (simulateData?.request) {
      writeContract(simulateData.request);
    }
  };

  return {
    delistItem,
    hash,
    error: simulateError || writeError,
    isPending,
    isSuccess,
    isError,
    reset,
  };
}

export default useDelistItem;
