"use client";

import useGetInsights, {
  AuctionInsight,
  AuctionInsightResponse,
  ListingInsight,
  ListingInsightResponse,
  UserStats,
} from "@/hooks/useGetInsights";
import { useState } from "react";
import { FaEthereum } from "react-icons/fa6";
import { formatEther } from "viem";
import ErrorMessage from "./ErrorMessage";
import LineGraph from "./LineGraph";
import LoadingSpinner from "./LoadingSpinner";
import { ChartConfig } from "./ui/chart";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";

type QueryType = "listing" | "auction";

interface CleanedDataItem {
  id: string;
  seller: string;
  buyer: string;
  price: string;
  date: string;
}

const getCleanedData = (
  data: ListingInsightResponse | AuctionInsightResponse | undefined,
  queryType: "listing" | "auction"
): CleanedDataItem[] => {
  if (!data) return [];

  const items =
    queryType === "listing" ? (data as ListingInsightResponse).itemSolds : (data as AuctionInsightResponse).auctionSettleds;

  if (!Array.isArray(items)) return [];

  return items.map((item) => {
    const date = new Date(Number(item.blockTimestamp) * 1000).toDateString();

    return {
      id: item.id,
      seller: item.seller,
      buyer: queryType === "listing" ? (item as ListingInsight).buyer : (item as AuctionInsight).highestBidder,
      price: formatEther(
        BigInt(queryType === "listing" ? (item as ListingInsight).price : (item as AuctionInsight).highestBid)
      ),
      date,
    };
  });
};

const chartConfig: ChartConfig = {
  price: {
    label: "Sold at (ETH)",
    color: "hsl(var(--chart-2))",
  },
};

const DisplayInsights = ({ nftAddress, tokenId, sellerId }: { nftAddress: string; tokenId: string; sellerId?: string }) => {
  const [queryType, setQueryType] = useState<QueryType>("listing");
  const { data, error, isLoading, refetch } = useGetInsights(queryType, nftAddress, tokenId, sellerId);

  const cleanedData = getCleanedData(data, queryType);

  if (isLoading) <LoadingSpinner loadingText="Fetching Insights..." />;
  if (error) return <ErrorMessage message="Error fetching insights, please try again later!" refetch={refetch} />;

  return (
    <div className="p-4 space-y-4">
      <div className="flex gap-2 items-center">
        {(["listing", "auction"] as QueryType[]).map((type) => (
          <button
            key={type}
            className={`text-sm px-2 py-1 rounded-md cursor-pointer font-bold transition-colors ${
              queryType === type ? "bg-option-selected" : "bg-option hover:bg-option-selected"
            }`}
            onClick={() => setQueryType(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      <DisplayTrustScore sellerId={sellerId} data={data?.user} />

      {cleanedData.length > 0 && (
        <>
          <LineGraph chartConfig={chartConfig} xAxisDataKey="date" linedataKey="price" chartData={cleanedData} />

          <Table className="bg-card rounded-md">
            <TableCaption>{`A list of previous ${queryType.toUpperCase()}s`}</TableCaption>
            <TableHeader>
              <TableRow className="text-sm hover:bg-transparent">
                <TableHead className="text-left">Seller</TableHead>
                <TableHead>Buyer</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="text-right">Date</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {cleanedData.map(({ id, seller, buyer, price, date }) => (
                <TableRow key={id} className="hover:bg-transparent">
                  <TableCell className="text-xs text-left truncate font-bold" title={seller}>
                    {seller}
                  </TableCell>
                  <TableCell className="text-xs truncate font-bold" title={buyer}>
                    {buyer}
                  </TableCell>
                  <TableCell className="text-xs truncate">
                    <span className="flex items-center gap-1">
                      {price} <FaEthereum className="inline-block" />
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-right truncate" title={date}>
                    {date}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}
    </div>
  );
};

function DisplayTrustScore({ sellerId, data }: { sellerId?: string; data?: UserStats }) {
  if (!sellerId || !data) return null;

  const totalFailedListings = parseInt(data.totalFailedListings || "0", 10);
  const totalFailedAuctions = parseInt(data.totalFailedAuctions || "0", 10);
  const totalItemsSold = parseInt(data.totalItemsSold || "0", 10);
  const totalItemsAuctioned = parseInt(data.totalItemsAuctioned || "0", 10);

  const totalAttempts = totalItemsSold + totalItemsAuctioned;
  const totalFailures = totalFailedListings + totalFailedAuctions;

  const trustRate = totalAttempts > 0 ? (((totalAttempts - totalFailures) / totalAttempts) * 100).toFixed(2) : "N/A";

  return (
    <div className="bg-card p-4 rounded-md w-fit">
      <p className="mb-2 text-muted-foreground text-sm">Seller Trust Rate</p>
      <p className="text-lg font-bold  text-green-500">{trustRate}%</p>
    </div>
  );
}

export default DisplayInsights;
