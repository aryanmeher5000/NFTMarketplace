import { useState } from "react";
import { usePublicClient, useWriteContract } from "wagmi";
import { simulateContract } from "viem/actions";
import listingContractAbi from "@/lib/marketplaceListingAbi.json";
import auctionContractAbi from "@/lib/marketplaceAuctionAbi.json";
import { parseEther } from "viem";
import invalidateQueries from "@/lib/invalidateQueries";

function useContractInteraction({
  contractType,
  args,
  functionName,
  functionValue = undefined,
  queryKeysToInvalidate = undefined,
}: {
  contractType: "listing" | "auction";
  args: (string | bigint)[];
  functionName: string;
  functionValue?: string;
  queryKeysToInvalidate?: (string | string[])[];
}) {
  const publicClient = usePublicClient();
  const [simulationError, setSimulationError] = useState<Error | null>(null);

  const isDev = process.env.NODE_ENV === "development";
  const listingAddress = isDev
    ? process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_DEV
    : process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_PROD;
  const auctionAddress = isDev
    ? process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS_DEV
    : process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS_PROD;

  const address: `0x{string}` | undefined =
    contractType === "listing" ? (listingAddress as `0x{string}`) : (auctionAddress as `0x{string}`);
  const abi = contractType === "listing" ? listingContractAbi : auctionContractAbi;

  const value = functionValue ? parseEther(functionValue) : undefined;

  const { writeContract, data: hash, error: writeError, isPending, isSuccess, isError, reset } = useWriteContract();

  const targetAction = async () => {
    setSimulationError(null);

    try {
      if (!address) throw new Error("Contract address not found");
      if (!publicClient) throw new Error("Public client not available");

      const simulationResult = await simulateContract(publicClient, { address, abi, functionName, args, value });

      writeContract(simulationResult.request);
      if (queryKeysToInvalidate) invalidateQueries(queryKeysToInvalidate);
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
    targetAction,
    hash,
    error: simulationError || writeError,
    isPending,
    isSuccess,
    isError: isError || !!simulationError,
    reset: resetAll,
  };
}

export default useContractInteraction;
