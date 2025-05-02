import { QueryClient } from "@tanstack/react-query";
import { metadataApiClient } from "./apiClients";
import { NFTMetadata, Token } from "./interfaces";

async function fetchMetadataBulk(queryClient: QueryClient, queryKey: string[], queryData: Token[]) {
  await queryClient.prefetchQuery({
    queryKey: ["metaDataBulk", queryKey],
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
