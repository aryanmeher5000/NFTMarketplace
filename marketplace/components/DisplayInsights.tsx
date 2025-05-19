"use client";

import { useState } from "react";
import useGetInsights, { AuctionInsight, ListingInsight } from "@/hooks/useGetInsights";
import LineGraph from "./LineGraph";
import { ChartConfig } from "./ui/chart";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { FaEthereum } from "react-icons/fa6";
import { Button } from "./ui/button";
import { Loader2 } from "lucide-react";

type QueryType = "listing" | "auction";

interface CleanedDataItem {
  id: string;
  seller: string;
  buyer: string;
  nftPrice: number;
  date: string;
}

const DisplayInsights = ({ nftAddress, tokenId }: { nftAddress: string; tokenId: string }) => {
  const [queryType, setQueryType] = useState<QueryType>("listing");
  const { data, error, isLoading, refetch } = useGetInsights(nftAddress, tokenId, queryType);

  const getCleanedData = (): CleanedDataItem[] => {
    if (!data || !Array.isArray(data)) return [];

    const rawData = queryType === "listing" ? (data as ListingInsight[]) : (data as AuctionInsight[]);

    return rawData.map((item) => {
      const date = new Date(Number(item.blockTimestamp) * 1000).toDateString();

      return {
        id: item.id,
        seller: item.seller,
        buyer: queryType === "listing" ? (item as ListingInsight).buyer : (item as AuctionInsight).highestBidder,
        nftPrice: parseFloat(
          queryType === "listing" ? (item as ListingInsight).nftPrice : (item as AuctionInsight).highestBid
        ),
        date,
      };
    });
  };

  const cleanedData = getCleanedData();

  const chartConfig: ChartConfig = {
    nftPrice: {
      label: "Sold at (ETH)",
      color: "hsl(var(--chart-2))",
    },
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center w-full h-[20vh] bg-card p-4 rounded-md">
        <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center bg-card text-red-500 text-center w-full h-[20vh] p-4 rounded-md">
        Error loading previous bids.
        <Button className="baseButton deleteButton mt-2" onClick={() => refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex justify-center items-center bg-card font-semibold text-sm text-muted-foreground text-center w-full h-[20vh] p-4 rounded-md">
        This item hasnt been sold or auctioned yet on this marketplace.
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex gap-2 items-center">
        {(["listing", "auction"] as QueryType[]).map((type) => (
          <button
            key={type}
            className={`text-sm px-2 py-1 rounded-md cursor-pointer font-bold transition-colors ${
              queryType === type ? "bg-card border-2 border-primary" : "bg-secondary hover:bg-card"
            }`}
            onClick={() => setQueryType(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {cleanedData.length > 0 && (
        <LineGraph chartConfig={chartConfig} xAxisDataKey="date" linedataKey="nftPrice" chartData={cleanedData} />
      )}

      <Table className="bg-card rounded-md">
        <TableCaption>
          {cleanedData.length > 0 ? `A list of previous ${queryType.toUpperCase()}` : `No ${queryType} data available`}
        </TableCaption>
        <TableHeader>
          <TableRow className="text-sm hover:bg-transparent">
            <TableHead className="text-left">Seller</TableHead>
            <TableHead>Buyer</TableHead>
            <TableHead>Price</TableHead>
            <TableHead className="text-right">Date</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {cleanedData.length > 0 ? (
            cleanedData.map(({ id, seller, buyer, nftPrice, date }) => (
              <TableRow key={id} className="hover:bg-transparent">
                <TableCell className="text-xs text-left truncate font-bold" title={seller}>
                  {seller}
                </TableCell>
                <TableCell className="text-xs truncate font-bold" title={buyer}>
                  {buyer}
                </TableCell>
                <TableCell className="text-xs truncate">
                  <span className="flex items-center gap-1">
                    {nftPrice.toFixed(4)}
                    <FaEthereum className="inline-block" />
                  </span>
                </TableCell>
                <TableCell className="text-xs text-right truncate" title={date}>
                  {date}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-muted-foreground">
                No {queryType} data available
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default DisplayInsights;
