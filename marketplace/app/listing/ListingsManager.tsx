"use client";

import CardGrid from "@/components/CardGrid";
import { fetchListingBulk, InputParams } from "@/fetchers/fetchListingBulk";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import ListingCard from "./ListingCard";

const ListingsManager = ({ queryKey }: { queryKey: string[] }) => {
  const queryParams = useSearchParams();
  const searchParams: InputParams = Object.fromEntries(queryParams.entries());

  const { data: listings, error, refetch } = useQuery({ queryKey, queryFn: () => fetchListingBulk(searchParams) });
  console.log(listings);

  return (
    <CardGrid
      DisplayCard={ListingCard}
      displayData={listings?.["itemListeds"]}
      totalActiveItems={listings?.marketplace?.totalActiveListings}
      error={error}
      refetch={refetch}
      sortOptionsType="listing"
    />
  );
};

export default ListingsManager;
