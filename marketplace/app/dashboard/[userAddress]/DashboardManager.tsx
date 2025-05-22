"use client";

import CardGrid from "@/components/CardGrid";
import SearchFilters from "@/components/SearchFilters";
import { fetchDashboardBulk, paramToQueryMap } from "@/fetchers/fetchDashboard";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useAccount } from "wagmi";
import DashboardCard from "./DashboardCard";
import DataNotAvailable from "@/components/DataNotAvailable";

const queryTypeToKeyName: { [key: string]: string } = {
  activeListings: "totalActiveListings",
  activeAuctionss: "totalActiveAuctions",
  listingsFailed: "totalFailedListings",
  auctionsFailed: "totalFailedAuctions",
  sold: "totalItemsSold",
  auctionsSettled: "totalItemsAuctioned",
  boughtListings: "totalListingsBought",
  boughtAuctins: "totalAuctionsWon",
};

const DashboardManager = ({ queryKey }: { queryKey: string[] }) => {
  const { address } = useAccount();
  const srchParams = useSearchParams();
  const queryType: string = srchParams.get("queryType") || "activeListings";

  const filterOptions = [
    { label: "Time", value: "time" },
    ...(queryType && ["activeListings", "delistings", "listingsFailed", "sold", "boughtListings"].includes(queryType)
      ? [{ label: "End Time", value: "endtime" }]
      : []),
    { label: "Price", value: "price" },
  ];

  const { data } = useQuery({
    queryKey,
    queryFn: () => fetchDashboardBulk(address!, Object.fromEntries(srchParams)),
  });
  const key = paramToQueryMap[queryType as keyof typeof paramToQueryMap];

  if (!data) return <DataNotAvailable />;
  return (
    <div>
      <SearchFilters sortOptions={filterOptions} />
      <CardGrid
        DisplayCard={DashboardCard}
        displayData={data[key?.keyName]}
        totalActiveItems={data?.user?.[queryTypeToKeyName[queryType] as keyof typeof data.user]}
      />
    </div>
  );
};

export default DashboardManager;
