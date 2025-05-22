"use client";

import CardGrid from "@/components/CardGrid";
import { fetchAuctionBulk, InputParams } from "@/fetchers/fetchAuctionBulk";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import AuctionCard from "./AuctionCard";
import DataNotAvailable from "@/components/DataNotAvailable";
import SearchFilters from "@/components/SearchFilters";

const sortOptions = [
  { label: "Auction Deadline", value: "endTime" },
  { label: "Starting Price", value: "startingPrice" },
  { label: "Highest Bid", value: "highestBid" },
];

const AuctionsManager = ({ queryKey }: { queryKey: string[] }) => {
  const queryParams = useSearchParams();
  const searchParams: InputParams = Object.fromEntries(queryParams.entries());

  const { data: auctions } = useQuery({ queryKey, queryFn: () => fetchAuctionBulk(searchParams) });

  if (!auctions) return <DataNotAvailable />;

  return (
    <div>
      <SearchFilters sortOptions={sortOptions} />

      <CardGrid
        DisplayCard={AuctionCard}
        displayData={auctions["auctionStarteds"]}
        totalActiveItems={auctions?.marketplace?.totalActiveAuctions}
      />
    </div>
  );
};

export default AuctionsManager;
