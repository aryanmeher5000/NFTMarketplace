import fetchNFTMetadata from "@/fetchers/helpers/fetchNFTMetadata";
import { useQuery } from "@tanstack/react-query";
import { isAddress } from "viem";

export default function useGetNFTMetadata(nftAddress: string, tokenId: string) {
  return useQuery({
    queryKey: ["nftMetadata"],
    queryFn: () => fetchNFTMetadata(nftAddress, tokenId),
    enabled: !!nftAddress && !!tokenId && isAddress(nftAddress),
  });
}
