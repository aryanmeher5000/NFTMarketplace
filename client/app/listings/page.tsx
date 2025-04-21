"use server";
import CardGrid from "@/components/CardGrid";
import ListingCard from "./ListingCard";
import fetchListingBulk from "@/fetchers/fetchListingBulk";
import { Listing } from "@/fetchers/helpers/interfaces";

const NFTListings = async ({ searchParams }: { searchParams: Promise<{ page?: string }> }) => {
  const params = await searchParams;
  const data = await fetchListingBulk({ page: parseInt(params?.page || "1") });

  console.log(data);

  return <CardGrid<Listing> DisplayCard={ListingCard} displayData={data} />;
};

export default NFTListings;
