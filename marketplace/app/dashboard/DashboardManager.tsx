"use client";

import CardGrid from "@/components/CardGrid";
import { CONFIGS, fetchDashboardBulk } from "@/fetchers/fetchDashboard";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import DashboardCard from "./DashboardCard";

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
  );
};

export default DashboardManager;
