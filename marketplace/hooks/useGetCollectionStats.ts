import fetchGraphData from "@/fetchers/helpers/fetchGraphdata";
import { useQuery } from "@tanstack/react-query";

interface CollectionStats {
  totalItemSold: string;
  totalItemAuctioned: string;
  totalCollectionVolume: string;
  totalActiveListings: string;
  totalActiveAuctions: string;
}

export default function useGetCollectionStats(collectionId: string) {
  const graphQuery = `
        query GetCollectionStats($collectionId: String!){
            collection(id: $collectionId){
                totalItemsSold
                totalItemsAuctioned
                totalCollectionVolume
                totalActiveListings
                totalActiveAuctions
            }
        }
    `;

  return useQuery({
    queryKey: ["collection", "stats", collectionId],
    queryFn: () => fetchGraphData<CollectionStats>(graphQuery, { collectionId }, "collection"),
  });
}
