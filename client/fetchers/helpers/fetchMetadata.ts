import { QueryClient } from "@tanstack/react-query";
import { metadataApiClient } from "./apiClients";
import { NFTMetadata } from "./interfaces";

async function fetchMetadata(id: string, queryClient: QueryClient, nftAddress: string, tokenId: string) {
  await queryClient.prefetchQuery({
    queryKey: ["metadata", id],
    queryFn: async () => {
      const res = await metadataApiClient.get<NFTMetadata>("/getNFTMetadata", {
        params: { nftAddress, tokenId },
        headers: { "Content-Type": "application/json", Accept: "application/json" },
      });

      if (!res || !res.data) {
        console.log(res);
        throw Error("Error fetching Metadata from Alchemy!");
      }

      return res.data;
    },
    retry: 2, // Retry 2 times after initial fetch
    retryDelay: 1000 * 5, // 5 Seconds
    staleTime: 1000 * 60 * 5, // 5 Mins
  });
}

export default fetchMetadata;
