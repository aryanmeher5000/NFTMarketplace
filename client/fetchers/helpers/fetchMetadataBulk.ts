import { QueryClient } from "@tanstack/react-query";
import { metadataApiClient } from "./apiClients";
import { NFTMetadata, Token } from "./interfaces";

async function fetchMetadataBulk(queryClient: QueryClient, queryData: Token[]) {
  await queryClient.prefetchQuery({
    queryKey: [queryData],
    queryFn: async () => {
      const res = await metadataApiClient.post<{ nfts: NFTMetadata[] }>(
        "/getNFTMetadataBatch",
        { tokens: queryData },
        {
          headers: { "Content-Type": "application/json", Accept: "application/json" },
        }
      );

      if (!res || !res.data) throw Error("Error fetching metadata in bulk form Alchemy!");

      return res.data;
    },
  });
}

export default fetchMetadataBulk;
