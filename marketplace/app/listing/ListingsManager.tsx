"use client";

import CardGrid from "@/components/CardGrid";
import { fetchListingBulk, InputParams } from "@/fetchers/fetchListingBulk";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import ListingCard from "./ListingCard";

const ListingsManager = ({ queryKey }: { queryKey: string[] }) => {
  const queryParams = useSearchParams();
  const searchParams: InputParams = Object.fromEntries(queryParams.entries());

  const { data: listings } = useQuery({ queryKey, queryFn: () => fetchListingBulk(searchParams) });

  if (!listings) return;

  return <CardGrid DisplayCard={ListingCard} displayData={listings} />;
};

export default ListingsManager;
