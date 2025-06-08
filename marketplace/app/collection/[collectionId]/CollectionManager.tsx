"use client";

import AuctionCard from "@/app/auction/AuctionCard";
import ListingCard from "@/app/listing/ListingCard";
import CardGrid from "@/components/CardGrid";
import DataUnavailableMessage from "@/components/DataUnavailableMessage";
import ErrorMessage from "@/components/ErrorMessage";
import ImgWithFallback from "@/components/ImgWithFallback";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Separator } from "@/components/ui/separator";
import { fetchCollectionBulk } from "@/fetchers/fetchCollectionBulk";
import { AuctionData, ListingData } from "@/fetchers/helpers/interfaces";
import useGetCollectionMetadata from "@/hooks/useGetCollectionMetadata";
import useGetCollectionStats from "@/hooks/useGetCollectionStats";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

type QueryType = "listing" | "auction";

const extraFilters = [
  { label: "Listings", value: "listing" },
  { label: "Auction", value: "auction" },
];

const CollectionManager = ({ queryKey, collectionId }: { queryKey: string[]; collectionId: `0x${string}` }) => {
  const searchParams = useSearchParams();

  const queryType = (searchParams.get("queryType") as QueryType) || "listing";
  const page = searchParams.get("page") || "1";

  const { data, error, refetch } = useQuery({
    queryKey,
    queryFn: () => fetchCollectionBulk(collectionId, { page, queryType }),
  });

  return (
    <div>
      <DisplayCollectionMetadata collectionId={collectionId} />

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

function DisplayCollectionMetadata({ collectionId }: { collectionId: `0x${string}` }) {
  const { data, error, isLoading, refetch } = useGetCollectionMetadata(collectionId);
  const { data: collectionData } = useGetCollectionStats(collectionId);
  const collectionStats = collectionData?.["collection"];

  if (error) return <ErrorMessage message="Error fetching collection metadata!" refetch={refetch} />;
  if (isLoading) return <LoadingSpinner />;
  if (!data) return <DataUnavailableMessage message="Collection metadata unavailable!" />;

  const displayName = data.name || data.openseaMetadata?.collectionName || "Unnamed Collection";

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

  const formatStatValue = (key: string, value: string): string => {
    const number = Number(value);
    if (key === "totalCollectionVolume") return `${number.toLocaleString()} ETH`;
    return number.toLocaleString();
  };

  return (
    <section className="flex flex-col items-center bg-card rounded-lg p-4 mb-4">
      {/* Collection Header */}
      <div className="flex flex-col lg:flex-row gap-6 mb-6">
        <div className="flex items-center gap-4">
          <ImgWithFallback imgSrc={data.openseaMetadata?.imageUrl} style="w-16 h-16 rounded-lg object-cover border" />

          <div className="text-left">
            <h1 className="text-2xl sm:text-3xl font-bold break-words">{displayName}</h1>
            {data.symbol && (
              <span className="inline-block mt-1 px-2 py-0.5 bg-primary/10 text-primary font-semibold text-sm rounded-full">
                {data.symbol}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      {data.openseaMetadata?.description && (
        <p className="text-muted-foreground text-sm mb-6 leading-relaxed max-w-3xl">
          {data.openseaMetadata.description.length > 150
            ? `${data.openseaMetadata.description.substring(0, 150)}...`
            : data.openseaMetadata.description}
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ad dicta iste, alias laudantium nemo veritatis at
          similique excepturi cum eaque, maxime laborum molestiae exercitationem repellat praesentium, quo tenetur atque
          quas. Officia consequuntur minus sequi ipsa aspernatur. Quae rem quis quia numquam delectus laudantium illo earum
          accusantium, odit, mollitia placeat voluptas officiis! Maxime repellat accusamus quibusdam officia incidunt vitae
          adipisci beatae.
        </p>
      )}

      <Separator className="my-4" />

      <p className="font-bold text-sm max-w-full truncate">
        <span className="text-muted-foreground">Contract Address: </span>
        {data.address}
      </p>

      <Separator className="my-4" />

      {/* Collection Stats */}
      {collectionStats && (
        <div className="pt-6 w-full">
          <h3 className="text-lg font-semibold mb-4 text-center">Collection Statistics</h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {Object.entries(collectionStats).map(([key, value]) => (
              <div key={key} className="bg-muted/30 rounded-lg p-4 text-center hover:bg-muted/50 transition-colors">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                  {formatStatLabel(key)}
                </p>
                <p className="text-xl font-bold text-foreground">{formatStatValue(key, value)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default CollectionManager;
