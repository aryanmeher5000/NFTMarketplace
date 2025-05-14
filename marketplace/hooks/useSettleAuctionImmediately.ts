import { useWriteContract, useSimulateContract, useChainId } from "wagmi";
import { abi as auctionContractAbi } from "@/lib/marketplaceAuctionAbi.json";

function useSettleAuctionImmediately(nftAddress: string, tokenId: string) {
  //get the current chainId
  const chainId = useChainId();

  //get the current environemt and accordingly the address
  const currEnv = process.env.NODE_ENV;
  const auctionContractAddress =
    currEnv === "development"
      ? process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS_DEV
      : process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS_PROD;

  //first simulate the call to check for any reverts or errors and get gas estimations
  const { data: simulateData, error: simulateError } = useSimulateContract({
    address: auctionContractAddress as `0x${string}`,
    abi: auctionContractAbi,
    functionName: "settleAuctionImmediately",
    args: [nftAddress, BigInt(tokenId)],
    chainId,
    query: {
      enabled: Boolean(auctionContractAddress && nftAddress && tokenId),
    },
  });

  //this is the actual function that will call the contract
  const { writeContract, data: hash, error: writeError, isPending, isSuccess, isError, reset } = useWriteContract();

  //use this function on click maybe
  const settleImmediately = () => {
    if (simulateData?.request) {
      writeContract(simulateData.request);
    }
  };

  return {
    settleImmediately,
    hash,
    error: simulateError || writeError,
    isPending,
    isSuccess,
    isError,
    reset,
  };
}

export default useSettleAuctionImmediately;
