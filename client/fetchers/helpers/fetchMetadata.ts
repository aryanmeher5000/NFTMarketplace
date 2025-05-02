import { QueryClient } from "@tanstack/react-query";
import { metadataApiClient } from "./apiClients";
import { NFTMetadata } from "./interfaces";

async function fetchMetadata(queryClient: QueryClient, queryKey: string[], nftAddress: string, tokenId: string) {
  await queryClient.prefetchQuery({
    queryKey: ["metaData", ...queryKey],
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
  });
}

export default fetchMetadata;
