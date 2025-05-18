import { abi as auctionContractAbi } from "@/lib/marketplaceAuctionAbi.json";
import { useState } from "react";
import { parseEther } from "viem";
import { simulateContract } from "viem/actions";
import { usePublicClient, useWriteContract } from "wagmi";

function useBidOnAuction(nftAddress: string, tokenId: string, bidAmount: string) {
  const publicClient = usePublicClient();
  const [simulationError, setSimulationError] = useState<Error | null>(null);

  const currEnv = process.env.NODE_ENV;
  const auctionContractAddress =
    currEnv === "development"
      ? process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS_DEV
      : process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS_PROD;

  const { writeContract, data: hash, error: writeError, isPending, isSuccess, isError, reset } = useWriteContract();

  const makeBid = async () => {
    try {
      setSimulationError(null);

      if (!auctionContractAddress) throw new Error("Contract address not found");
      if (!publicClient) throw new Error("Public client not available");

      const simulationResult = await simulateContract(publicClient, {
        address: auctionContractAddress as `0x${string}`,
        abi: auctionContractAbi,
        functionName: "makeBid",
        args: [nftAddress, BigInt(tokenId)],
        value: parseEther(bidAmount),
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
    makeBid,
    hash,
    error: simulationError || writeError,
    isPending,
    isSuccess,
    isError: isError || !!simulationError,
    reset: resetAll,
  };
}

export default useBidOnAuction;
