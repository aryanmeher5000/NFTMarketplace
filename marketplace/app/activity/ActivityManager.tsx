"use client";

import CardGrid from "@/components/CardGrid";
import ActivityCard from "./ActivityCard";
import { fetchTransactionHistory, queryToKeynameMap } from "@/fetchers/fetchTransactionHistory";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

const extraFilters = [
  { label: "Listing", value: "listing" },
  { label: "Auction Started", value: "auction" },
  { label: "Relistings", value: "relisting" },
  { label: "Delisting", value: "delisting" },
  { label: "Price Updations", value: "price_update" },
  { label: "Canceled Auctions", value: "cancel_auction" },
  { label: "Bought Items", value: "bought" },
  { label: "Bids Made", value: "bids" },
];

const ActivityManager = ({ queryKey, profileId }: { queryKey: string[]; profileId: string }) => {
  const params = useSearchParams();
  const queryType = params.get("queryType") || "listing";
  const { data, error, refetch } = useQuery({
    queryKey,
    queryFn: () => fetchTransactionHistory(profileId, Object.fromEntries(params)),
  });

  //Here if queryType is wrong data will be null and if querytype wrong keyname wont be assigned
  let keyName;
  if (Object.keys(queryToKeynameMap).includes(queryType))
    keyName = queryToKeynameMap[queryType as keyof typeof queryToKeynameMap];

  return (
    <CardGrid
      DisplayCard={ActivityCard}
      displayData={data ? data?.[keyName!] : data}
      error={error}
      refetch={refetch}
      extraFiltersName="queryType"
      extraFilters={extraFilters}
    />
  );
};

export default ActivityManager;
