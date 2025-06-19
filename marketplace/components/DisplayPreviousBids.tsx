"use client";

import useGetPreviousBids from "@/hooks/useGetPreviousBids";
import LineGraph from "./LineGraph";
import { ChartConfig } from "./ui/chart";
import { formatEther } from "viem";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";

const DisplayPreviousBids = ({ nftAddress, tokenId, txHash }: { nftAddress: string; tokenId: string; txHash: string }) => {
  const { data, error, isLoading, refetch } = useGetPreviousBids(nftAddress, tokenId, txHash);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage refetch={refetch} message="Error loading previous bids!" />;
  if (!data || data.length === 0) {
    return (
      <div className="flex justify-center items-center font-semibold text-sm text-muted-foreground text-center w-full h-[20vh] p-4 rounded-md">
        No previous bids found.
      </div>
    );
  }

  const cleanedData = data.map((bid) => ({
    ...bid,
    highestBid: Number(formatEther(BigInt(bid.newHighestBid))),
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
