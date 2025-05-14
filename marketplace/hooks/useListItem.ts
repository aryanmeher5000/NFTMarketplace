import { useWriteContract, useSimulateContract, useChainId } from "wagmi";
import { parseEther } from "viem";
import { abi as listingContractAbi } from "@/lib/marketplaceListingAbi.json";

function useListItem(nftAddress: string, tokenId: string, nftPrice: string) {
  const chainId = useChainId();

  const currEnv = process.env.NODE_ENV;
  const listingContractAddress =
    currEnv === "development"
      ? process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_DEV
      : process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_PROD;

  const { data: simulateData, error: simulateError } = useSimulateContract({
    address: listingContractAddress as `0x${string}`,
    abi: listingContractAbi,
    functionName: "listItem",
    args: [nftAddress, BigInt(tokenId), parseEther(nftPrice)],
    chainId,
    query: {
      enabled: Boolean(listingContractAddress && nftAddress && tokenId && nftPrice),
    },
  });
  const { writeContract, data: hash, error: writeError, isPending, isSuccess, isError, reset } = useWriteContract();

  const listItem = () => {
    if (simulateData?.request) {
      writeContract(simulateData.request);
    }
  };

  return {
    listItem,
    hash,
    error: simulateError || writeError,
    isPending,
    isSuccess,
    isError,
    reset,
  };
}

export default useListItem;
