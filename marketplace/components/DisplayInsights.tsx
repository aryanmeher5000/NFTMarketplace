"use client";

import useGetInsights, {
  AuctionInsight,
  AuctionInsightResponse,
  ListingInsight,
  ListingInsightResponse,
} from "@/hooks/useGetInsights";
import { useState } from "react";
import { FaEthereum } from "react-icons/fa6";
import { formatEther } from "viem";
import DisplayTrustScore from "./DisplayTrustScore";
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

  if (isLoading) return <LoadingSpinner loadingText="Fetching Insights..." />;
  if (error) return <ErrorMessage message="Error fetching insights, please try again later!" refetch={refetch} />;

  return (
    <div className="space-y-4">
      <p className="text-muted-foreground text-sm">Insights</p>

      {sellerId && <DisplayTrustScore data={data?.user} />}

      {/* Always show the toggle buttons */}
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

      {/* Show content or empty state message */}
      {cleanedData.length > 0 ? (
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
      ) : (
        <div className="text-center py-8 text-muted-foreground">No {queryType}s found for this NFT.</div>
      )}
    </div>
  );
};

export default DisplayInsights;
