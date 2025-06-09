import fetchGraphData from "@/fetchers/helpers/fetchGraphdata";
import { useQuery } from "@tanstack/react-query";
import { UserStats } from "./useGetInsights";

interface DashboardStats extends UserStats {
  totalActiveListings: string;
  totalActiveAuctions: string;
  totalListingsBought: string;
  totalAuctionsWon: string;
  totalAmountEarned: string;
}

const keyName = "user";
const graphQuery = `
    query GetUserStats($profileId: String!){
        ${keyName}(id: $profileId){
            totalActiveListings
            totalActiveAuctions
            totalFailedListings
            totalFailedAuctions
            totalListingsBought
            totalAuctionsWon
            totalAmountEarned
            totalItemsSold
            totalItemsAuctioned
        }
    }
`;

export const useGetDashboardStats = (profileId: string) =>
  useQuery({
    queryKey: ["dashboard", "userStats"],
    queryFn: () => fetchGraphData<DashboardStats>(graphQuery, { profileId }, keyName),
  });
