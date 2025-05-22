"use client";

import CardGrid from "@/components/CardGrid";
import { fetchListingBulk, InputParams } from "@/fetchers/fetchListingBulk";
import { useSearchParams } from "next/navigation";
import ListingCard from "./ListingCard";
import SearchFilters from "@/components/SearchFilters";
import { useQuery } from "@tanstack/react-query";

const sortOptions = [
  { label: "Interval", value: "time" },
  { label: "Price", value: "price" },
];

const ListingsManager = ({ queryKey }: { queryKey: string[] }) => {
  const queryParams = useSearchParams();
  const searchParams: InputParams = Object.fromEntries(queryParams.entries());

  const { data: listings } = useQuery({ queryKey, queryFn: () => fetchListingBulk(searchParams) });
  console.log(listings);

  if (!listings) return;

  return (
    <div>
      <SearchFilters sortOptions={sortOptions} />

      <CardGrid
        DisplayCard={ListingCard}
        displayData={listings["itemListeds"]}
        totalActiveItems={listings.marketplace?.totalActiveListings}
      />
    </div>
  );
};

export default ListingsManager;
