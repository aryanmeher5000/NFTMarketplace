import invalidateQueries from "@/lib/invalidateQueries";
import auctionContractAbi from "@/lib/marketplaceAuctionAbi.json";
import listingContractAbi from "@/lib/marketplaceListingAbi.json";
import { useEffect } from "react";
import { parseEther } from "viem";
import { useSimulateContract, useWriteContract } from "wagmi";

const CONFIG = {
  listing: {
    dev: { address: process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_DEV as `0x${string}`, abi: listingContractAbi },
    prod: { address: process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_PROD as `0x${string}`, abi: listingContractAbi },
  },
  auction: {
    dev: { address: process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS_DEV as `0x${string}`, abi: auctionContractAbi },
    prod: { address: process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS_PROD as `0x${string}`, abi: auctionContractAbi },
  },
};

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
  const env = process.env.NODE_ENV === "development" ? "dev" : "prod";
  const value = functionValue ? parseEther(functionValue) : undefined;
  const { address, abi } = CONFIG[contractType][env];

  const {
    data: simulationData,
    error: simulationError,
    isLoading: isSimulating,
    refetch: refetchSimulation,
  } = useSimulateContract({ address, abi, functionName, args, value, query: { enabled: !!address && args.length > 0 } });

  const { writeContract, data: hash, error: writeError, isPending, isSuccess, isError, reset } = useWriteContract();

  useEffect(() => {
    if (isSuccess && queryKeysToInvalidate) invalidateQueries(queryKeysToInvalidate);
  }, [isSuccess, queryKeysToInvalidate]);

  const targetAction = async () => {
    if (simulationData?.request) {
      writeContract(simulationData.request);
    } else {
      // If simulation data is not available, refetch it first
      const result = await refetchSimulation();
      if (result.data?.request) {
        writeContract(result.data.request);
      }
    }
  };

  const resetAll = () => {
    reset();
  };

  return {
    targetAction,
    hash,
    error: simulationError || writeError,
    isPending: isPending,
    isSuccess,
    isError: isError || !!simulationError,
    reset: resetAll,
    simulationData,
    isSimulating,
    refetchSimulation,
  };
}

export default useContractInteraction;
