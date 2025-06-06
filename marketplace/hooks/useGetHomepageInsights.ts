import fetchGraphData from "@/fetchers/helpers/fetchGraphdata";
import { MarketplaceInsights } from "@/fetchers/helpers/interfaces";
import { useQuery } from "@tanstack/react-query";

export default function useGetHomepageInsights() {
  const id = "aryanmeher_nft_marketplace";

  const graphQuery = `
    query GetHomepageInsight($id: String!) {
      marketplace(id: $id) {
        totalActiveListings
        totalActiveAuctions
        totalVolume
        totalUsers
        totalCollections
      }
    }
  `;

  const keyName = "marketplace";

  return useQuery({
    queryKey: ["homepage", "insights", id],
    queryFn: async () => await fetchGraphData<MarketplaceInsights>(graphQuery, { id }, keyName),
    staleTime: 5 * 60 * 1000,
  });
}
