import { QueryClient } from "@tanstack/react-query";
import { metadataApiClient } from "./apiClients";
import { NFTMetadata } from "./interfaces";

async function fetchMetadata(
  queryClient: QueryClient,
  nftAddress: string,
  tokenId: string,
  endpoint: "listing" | "auction",
  id: string,
  type: "live" | "bought" | "sold" | "failed"
) {
  await queryClient.prefetchQuery({
    queryKey: ["metaData", endpoint, type, id],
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
