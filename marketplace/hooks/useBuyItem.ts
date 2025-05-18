import { abi as listingContractAbi } from "@/lib/marketplaceListingAbi.json";
import { useState } from "react";
import { parseEther } from "viem";
import { simulateContract } from "viem/actions";
import { usePublicClient, useWriteContract } from "wagmi";

function useBuyItem(nftAddress: string, tokenId: string, nftPrice: string) {
  const publicClient = usePublicClient();
  const [simulationError, setSimulationError] = useState<Error | null>(null);

  const currEnv = process.env.NODE_ENV;
  const listingContractAddress =
    currEnv === "development"
      ? process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_DEV
      : process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_PROD;

  const { writeContract, data: hash, error: writeError, isPending, isSuccess, isError, reset } = useWriteContract();

  const buyItem = async () => {
    try {
      setSimulationError(null);

      if (!listingContractAddress) throw new Error("Contract address not found");
      if (!publicClient) throw new Error("Public client not available");

      const simulationResult = await simulateContract(publicClient, {
        address: listingContractAddress as `0x${string}`,
        abi: listingContractAbi,
        functionName: "buyItem",
        args: [nftAddress, BigInt(tokenId)],
        value: parseEther(nftPrice),
      });

      writeContract(simulationResult.request);
    } catch (err) {
      console.error("Simulation failed:", err);
      setSimulationError(err instanceof Error ? err : new Error(String(err)));
    }
  };

  const resetAll = () => {
    reset();
    setSimulationError(null);
  };

  return {
    buyItem,
    hash,
    error: simulationError || writeError,
    isPending,
    isSuccess,
    isError: isError || !!simulationError,
    reset: resetAll,
  };
}

export default useBuyItem;
