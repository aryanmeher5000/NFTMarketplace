import { useWriteContract, useSimulateContract, useChainId } from "wagmi";
import { parseEther } from "viem";
import { abi as listingContractAbi } from "@/lib/marketplaceListingAbi.json";

function useBuyItem(nftAddress: string, tokenId: string, nftPrice: string) {
  //get the current chainId
  const chainId = useChainId();

  //get the current environemt and accordingly the address
  const currEnv = process.env.NODE_ENV;
  const listingContractAddress =
    currEnv === "development"
      ? process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_DEV
      : process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_PROD;

  //first simulate the call to check for any reverts or errors and get gas estimations
  const { data: simulateData, error: simulateError } = useSimulateContract({
    address: listingContractAddress as `0x${string}`,
    abi: listingContractAbi,
    functionName: "buyItem",
    args: [nftAddress, BigInt(tokenId)],
    chainId,
    value: parseEther(nftPrice),
    query: {
      enabled: Boolean(listingContractAddress && nftAddress && tokenId && nftPrice),
    },
  });

  //this is the actual function that will call the contract
  const { writeContract, data: hash, error: writeError, isPending, isSuccess, isError, reset } = useWriteContract();

  //use this function on click maybe
  const buyItem = () => {
    if (simulateData?.request) {
      writeContract(simulateData.request);
    }
  };

  return {
    buyItem,
    hash,
    error: simulateError || writeError,
    isPending,
    isSuccess,
    isError,
    reset,
  };
}

export default useBuyItem;
