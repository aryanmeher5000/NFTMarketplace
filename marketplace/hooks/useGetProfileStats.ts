import fetchGraphData from "@/fetchers/helpers/fetchGraphdata";
import { useQuery } from "@tanstack/react-query";

interface UserStats {
  totalActiveListings: string;
  totalActiveAuctions: string;
  totalItemsSold: string;
  totalItemsAuctioned: string;
  totalFailedListings: string;
  totalFailedAuctions: string;
}

export default function useGetProfileStats(profileId: string) {
  const graphQuery = `
        query GetProfileStats($profileId: String!){
            user(id: $profileId){
                totalActiveListings
                totalActiveAuctions
                totalItemsSold
                totalItemsAuctioned
                totalFailedListings
                totalFailedAuctions
            }
        }
    `;

  return useQuery({
    queryKey: ["profile", "stats", profileId],
    queryFn: () => fetchGraphData<UserStats>(graphQuery, { profileId }, "user"),
  });
}
