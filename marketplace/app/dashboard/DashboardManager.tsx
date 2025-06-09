"use client";

import CardGrid from "@/components/CardGrid";
import { CONFIGS, fetchDashboardBulk } from "@/fetchers/fetchDashboard";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import DashboardCard from "./DashboardCard";
import { useGetDashboardStats } from "@/hooks/useGetDashboardStats";
import DisplayStats from "@/components/DisplayStats";
import { Separator } from "@/components/ui/separator";

const extraFilters = [
  { label: "Listings", value: "activeListings" },
  { label: "Auctions", value: "activeAuctions" },
  { label: "Listings Sold", value: "sold" },
  { label: "Auctioned NFT's", value: "auctionsSettled" },
  { label: "Ended Auctions", value: "auctionsEnded" },
  { label: "Delisted NFT's", value: "delistings" },
  { label: "Canceled Auctions", value: "auctionsCanceled" },
  { label: "Failed Listings", value: "listingsFailed" },
  { label: "Failed Auctions", value: "auctionsFailed" },
  { label: "Listings Bought", value: "boughtListings" },
  { label: "Auctions Bought", value: "boughtAuctions" },
];

const DashboardManager = ({ queryKey, profileId }: { queryKey: string[]; profileId: string }) => {
  const params = useSearchParams();
  const queryType = params.get("queryType") || "activeListings";
  const sortOptionsType = queryType === "auctionStarted" ? "auction" : "listing";

  const { data, error, refetch } = useQuery({
    queryKey,
    queryFn: () => fetchDashboardBulk(profileId, Object.fromEntries(params)),
  });

  let keyName, countField;
  if (Object.keys(CONFIGS).includes(queryType)) [keyName, , countField] = CONFIGS[queryType as keyof typeof CONFIGS];

  return (
    <div>
      <CardGrid
        DisplayCard={DashboardCard}
        displayData={data ? data[keyName!] : data}
        totalActiveItems={data?.user?.[countField as keyof typeof data.user]}
        sortOptionsType={sortOptionsType}
        error={error}
        refetch={refetch}
        extraFilters={extraFilters}
        extraFiltersName="queryType"
      />

      <DisplayDashboardStats profileId={profileId} />
    </div>
  );
};

function DisplayDashboardStats({ profileId }: { profileId: string }) {
  const { data, isLoading, error, refetch } = useGetDashboardStats(profileId);
  const userStats = data?.["user"];

  if (!userStats) return null;

  return (
    <div className="p-4 border rounded-md mt-4 space-y-2">
      <p className="text-center text-muted-foreground">Your Stats</p>

      <Separator />

      <DisplayStats
        stats={{ ...userStats }}
        isLoading={isLoading}
        error={error}
        refetch={refetch}
        trustScoreData={{ ...userStats }}
      />
    </div>
  );
}

export default DashboardManager;
