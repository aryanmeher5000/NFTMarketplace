"use client";

import CardGrid from "@/components/CardGrid";
import DataNotAvailable from "@/components/DataNotAvailable";
import { CONFIGS, fetchDashboardBulk } from "@/fetchers/fetchDashboard";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useAccount } from "wagmi";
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

const DashboardManager = ({ queryKey }: { queryKey: string[] }) => {
  const { address } = useAccount();
  const params = useSearchParams();
  const queryType = params.get("queryType") || "activeListings";
  const [keyName, , countField] = CONFIGS[queryType as keyof typeof CONFIGS];
  const sortOptionsType = queryType === "auctionsStarted" ? "auction" : "listing";

  const { data, error, refetch } = useQuery({
    queryKey,
    queryFn: () => fetchDashboardBulk(address!, Object.fromEntries(params)),
  });

  if (!data) return <DataNotAvailable />;

  return (
    <CardGrid
      DisplayCard={DashboardCard}
      displayData={data[keyName]}
      totalActiveItems={data.user?.[countField as keyof typeof data.user]}
      sortOptionsType={sortOptionsType}
      error={error}
      refetch={refetch}
      extraFilters={extraFilters}
      extraFiltersName="queryType"
    />
  );
};

export default DashboardManager;
