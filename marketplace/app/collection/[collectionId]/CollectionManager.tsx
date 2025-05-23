"use client";

import AuctionCard from "@/app/auction/AuctionCard";
import ListingCard from "@/app/listing/ListingCard";
import CardGrid from "@/components/CardGrid";
import DataNotFound from "@/components/DataNotFound";
import DataUnavailableMessage from "@/components/DataUnavailableMessage";
import ErrorMessage from "@/components/ErrorMessage";
import ImgWithFallback from "@/components/ImgWithFallback";
import LoadingSpinner from "@/components/LoadingSpinner";
import { fetchCollectionBulk } from "@/fetchers/fetchCollectionBulk";
import { AuctionData, ListingData } from "@/fetchers/helpers/interfaces";
import useGetCollectionMetadata from "@/hooks/useGetCollectionMetadata";
import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams } from "next/navigation";

interface CollectionStats {
  totalItemSold: string;
  totalItemAuctioned: string;
  totalCollectionVolume: string;
  totalActiveListings: string;
  totalActiveAuctions: string;
}

type QueryType = "listing" | "auction";

const extraFilters = [
  { label: "Listings", value: "listing" },
  { label: "Auction", value: "auction" },
];

const CollectionManager = ({ queryKey }: { queryKey: string[] }) => {
  const params = useParams<{ collectionId: `0x${string}` }>();
  const searchParams = useSearchParams();

  const queryType = (searchParams.get("queryType") as QueryType) || "listing";
  const page = searchParams.get("page") || "1";
  const collectionId = params.collectionId;

  const { data, error, refetch } = useQuery({
    queryKey,
    queryFn: () => fetchCollectionBulk(collectionId, { page }, queryType),
  });

  if (!collectionId || !["listing", "auction"].includes(queryType)) return <DataNotFound />;

  return (
    <div>
      {queryType === "listing" ? (
        <CardGrid
          DisplayCard={ListingCard}
          displayData={data?.["itemListeds"] as ListingData[]}
          totalActiveItems={data?.collection?.totalActiveListings}
          error={error}
          refetch={refetch}
          sortOptionsType="listing"
          extraFilters={extraFilters}
          extraFiltersName="queryType"
        />
      ) : (
        <CardGrid
          DisplayCard={AuctionCard}
          displayData={data?.["auctionStarteds"] as AuctionData[]}
          totalActiveItems={data?.collection?.totalActiveAuctions}
          error={error}
          refetch={refetch}
          sortOptionsType="listing"
          extraFilters={extraFilters}
          extraFiltersName="queryType"
        />
      )}
    </div>
  );
};

function DisplayCollectionMetadata({
  collectionId,
  collectionStats,
}: {
  collectionId: `0x${string}`;
  collectionStats?: CollectionStats;
}) {
  const { data, error, isLoading, refetch } = useGetCollectionMetadata(collectionId);

  if (error) return <ErrorMessage message="Error fetching collection metadata!" refetch={refetch} />;
  if (isLoading) return <LoadingSpinner />;
  if (!data) return <DataUnavailableMessage message="Collection metadata unavailable!" />;

  const displayName = data?.name || data?.openseaMetadata?.collectionName || "Unnamed Collection";

  // Format stat labels for better readability
  const formatStatLabel = (key: string): string => {
    const labelMap: Record<string, string> = {
      totalItemSold: "Items Sold",
      totalItemAuctioned: "Items Auctioned",
      totalCollectionVolume: "Total Volume",
      totalActiveListings: "Active Listings",
      totalActiveAuctions: "Active Auctions",
    };
    return labelMap[key] || key.replace(/([A-Z])/g, " $1").trim();
  };

  // Format stat values for better display
  const formatStatValue = (key: string, value: string): string => {
    if (key === "totalCollectionVolume" && !isNaN(Number(value))) {
      return `${Number(value).toLocaleString()} ETH`;
    }
    return Number(value).toLocaleString();
  };

  return (
    <div className="bg-card rounded-lg p-6 mb-6 shadow-sm border">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row gap-6 mb-6">
        {/* Collection Image and Basic Info */}
        <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
          <div className="relative">
            <ImgWithFallback
              imgSrc={data?.openseaMetadata?.imageUrl}
              style="w-14 h-14 rounded-lg object-cover border-2 border-border"
            />
          </div>

          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-bold mb-3 break-words">{displayName}</h1>

            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
              {data?.symbol && (
                <span className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary font-semibold rounded-full text-sm">
                  {data.symbol}
                </span>
              )}

              {data?.openseaMetadata?.floorPrice && (
                <span className="inline-flex items-center px-3 py-1 bg-green-500/10 text-green-600 font-semibold rounded-full text-sm">
                  Floor: {data.openseaMetadata.floorPrice} ETH
                </span>
              )}
            </div>

            {data?.openseaMetadata?.description && (
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed max-w-md">
                {data.openseaMetadata.description.length > 150
                  ? `${data.openseaMetadata.description.substring(0, 150)}...`
                  : data.openseaMetadata.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {collectionStats && (
        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Collection Statistics</h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {Object.entries(collectionStats).map(([key, value]) => (
              <div
                key={key}
                className="bg-muted/30 rounded-lg p-4 text-center hover:bg-muted/50 transition-colors duration-200"
              >
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  {formatStatLabel(key)}
                </p>
                <p className="text-xl sm:text-2xl font-bold text-foreground">{formatStatValue(key, value)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {(data?.openseaMetadata?.totalSupply || data?.openseaMetadata?.createdDate) && (
        <div className="border-t pt-4 mt-6">
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            {data?.openseaMetadata?.totalSupply && (
              <span>
                Total Supply:{" "}
                <span className="font-medium text-foreground">
                  {Number(data.openseaMetadata.totalSupply).toLocaleString()}
                </span>
              </span>
            )}
            {data?.openseaMetadata?.createdDate && (
              <span>
                Created:{" "}
                <span className="font-medium text-foreground">
                  {new Date(data.openseaMetadata.createdDate).toLocaleDateString()}
                </span>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CollectionManager;
