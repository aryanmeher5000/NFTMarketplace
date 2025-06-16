import approvalAbi from "@/lib/approvalAbi.json";
import { useState } from "react";
import { simulateContract } from "viem/actions";
import { usePublicClient, useWriteContract } from "wagmi";

const CONFIG = {
  listing: {
    dev: process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_DEV as `0x${string}`,
    prod: process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_PROD as `0x${string}`,
  },
  auction: {
    dev: process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS_DEV as `0x${string}`,
    prod: process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS_PROD as `0x${string}`,
  },
};

function useApproveItem(nftAddress: string, tokenId: string, approveContract: "listing" | "auction") {
  const publicClient = usePublicClient();
  const [simulationError, setSimulationError] = useState<Error | null>(null);
  const env = process.env.NODE_ENV === "development" ? "dev" : "prod";
  const approvalAddress = CONFIG[approveContract][env];

  const { writeContract, data: hash, error: writeError, isPending, isSuccess, isError, reset } = useWriteContract();

  const approveItem = async () => {
    setSimulationError(null);

    try {
      if (!approvalAddress) throw new Error("Contract address not found");
      if (!publicClient) throw new Error("Public client not available");

      const simulationResult = await simulateContract(publicClient, {
        address: nftAddress as `0x${string}`,
        abi: approvalAbi,
        functionName: "approve",
        args: [approvalAddress, BigInt(tokenId)],
      });

      writeContract(simulationResult.request);
    } catch (err) {
      setSimulationError(err instanceof Error ? err : new Error(String(err)));
    }
  };

  const resetAll = () => {
    reset();
    setSimulationError(null);
  };

  return {
    approveItem,
    hash,
    error: simulationError || writeError,
    isPending,
    isSuccess,
    isError: isError || !!simulationError,
    reset: resetAll,
  };
}

export default useApproveItem;
