"use client";

import CardGrid from "@/components/CardGrid";
import { fetchListingBulk, InputParams } from "@/fetchers/fetchListingBulk";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import ListingCard from "./ListingCard";

const ListingsManager = ({ queryKey }: { queryKey: string[] }) => {
  console.log(queryKey);
  const pageParams: InputParams = useParams();
  const { data } = useQuery({ queryKey, queryFn: () => fetchListingBulk(pageParams) });

  if (!data) return;

  return <CardGrid DisplayCard={ListingCard} displayData={data} />;
};

export default ListingsManager;
