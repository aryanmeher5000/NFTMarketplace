"use client";

import CardGrid from "@/components/CardGrid";
import SearchFilters from "@/components/SearchFilters";
import DataNotAvailable from "@/components/DataNotAvailable";
import { CONFIGS, fetchDashboardBulk } from "@/fetchers/fetchDashboard";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useAccount } from "wagmi";
import DashboardCard from "./DashboardCard";

const LISTING_TYPES = ["activeListings", "delistings", "listingsFailed", "sold", "boughtListings"];

const DashboardManager = ({ queryKey }: { queryKey: string[] }) => {
  const { address } = useAccount();
  const params = useSearchParams();
  const queryType = params.get("queryType") || "activeListings";
  const [keyName, , countField] = CONFIGS[queryType as keyof typeof CONFIGS];

  const sortOptions = [
    { label: "Time", value: "time" },
    ...(LISTING_TYPES.includes(queryType) ? [{ label: "End Time", value: "endtime" }] : []),
    { label: "Price", value: "price" },
  ];

  const { data } = useQuery({
    queryKey,
    queryFn: () => fetchDashboardBulk(address!, Object.fromEntries(params)),
  });

  if (!data) return <DataNotAvailable />;

  return (
    <div>
      <SearchFilters sortOptions={sortOptions} />
      <CardGrid
        DisplayCard={DashboardCard}
        displayData={data[keyName]}
        totalActiveItems={data.user?.[countField as keyof typeof data.user]}
      />
    </div>
  );
};

export default DashboardManager;
