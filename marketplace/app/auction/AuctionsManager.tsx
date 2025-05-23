"use client";

import CardGrid from "@/components/CardGrid";
import { fetchAuctionBulk, InputParams } from "@/fetchers/fetchAuctionBulk";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import AuctionCard from "./AuctionCard";
import DataNotAvailable from "@/components/DataNotAvailable";

const AuctionsManager = ({ queryKey }: { queryKey: string[] }) => {
  const queryParams = useSearchParams();
  const searchParams: InputParams = Object.fromEntries(queryParams.entries());

  const { data: auctions, error, refetch } = useQuery({ queryKey, queryFn: () => fetchAuctionBulk(searchParams) });

  if (!auctions) return <DataNotAvailable />;

  return (
    <CardGrid
      DisplayCard={AuctionCard}
      displayData={auctions["auctionStarteds"]}
      totalActiveItems={auctions?.marketplace?.totalActiveAuctions}
      error={error}
      refetch={refetch}
      sortOptionsType="auction"
    />
  );
};

export default AuctionsManager;
