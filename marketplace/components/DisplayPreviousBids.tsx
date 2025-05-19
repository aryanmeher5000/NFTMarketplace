"use client";

import useGetPreviousBids from "@/hooks/useGetPreviousBids";
import LineGraph from "./LineGraph";
import { ChartConfig } from "./ui/chart";
import { formatEther } from "viem";
import { Loader2 } from "lucide-react";
import { Button } from "./ui/button";

const DisplayPreviousBids = ({ nftAddress, tokenId, txHash }: { nftAddress: string; tokenId: string; txHash: string }) => {
  const { data, error, isLoading, refetch } = useGetPreviousBids(nftAddress, tokenId, txHash);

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
        No previous bids found.
      </div>
    );
  }

  const cleanedData = data.map((bid) => ({
    ...bid,
    highestBid: Number(formatEther(BigInt(bid.highestBid))),
    blockTimestamp: new Date(Number(bid.blockTimestamp) * 1000).toLocaleDateString(),
  }));

  const chartConfig: ChartConfig = {
    highestBid: {
      label: "Bid (ETH)",
      color: "hsl(var(--chart-2))",
    },
  };

  return (
    <LineGraph chartConfig={chartConfig} xAxisDataKey="blockTimestamp" linedataKey="highestBid" chartData={cleanedData} />
  );
};

export default DisplayPreviousBids;
