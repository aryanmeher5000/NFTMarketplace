import CardTemplate from "@/components/CardTemplate";
import { AuctionData, BasicMetadata, BasicNFTData, ListingData } from "@/fetchers/helpers/interfaces";
import getQueryClient from "@/lib/getQueryClient";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import DelistItem from "@/components/DelistItem";
import UpdateItemPrice from "@/components/UpdateItemPrice";
import CancelAuction from "@/components/CancelAuction";
import SettleAuctionImmediately from "@/components/SettleAuctionImmediately";
import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import { slideIn } from "@/components/animations";
import { formatEther } from "viem";
import { FaEthereum } from "react-icons/fa6";
import { Button } from "@/components/ui/button";

interface DashboardListingData extends BasicNFTData {
  price: string;
  metadata?: BasicMetadata;
}

interface DashboardAuctionData extends BasicNFTData {
  startingPrice?: string;
  highestBid?: string;
  metadata?: BasicMetadata;
}

const QUERY_CONFIGS = {
  activeListings: { route: (id: string) => `/listing/${id}`, queryKey: (id: string) => ["listing", id], isListing: true },
  delistings: {
    route: (_: string, nftAddress: string, tokenId: string) => `/token/${nftAddress}/${tokenId}`,
    queryKey: (_: string, nftAddress: string, tokenId: string) => ["token", nftAddress, tokenId],
    isListing: true,
  },
  listingsFailed: {
    route: (_: string, nftAddress: string, tokenId: string) => `/failedListing/${nftAddress}/${tokenId}`,
    queryKey: (_: string, nftAddress: string, tokenId: string) => ["token", nftAddress, tokenId],
    isListing: true,
  },
  sold: { route: (id: string) => `/sold/${id}`, queryKey: (id: string) => ["sold", id], isListing: true },
  boughtListings: { route: (id: string) => `/sold/${id}`, queryKey: (id: string) => ["sold", id], isListing: true },
  activeAuctions: { route: (id: string) => `/auction/${id}`, queryKey: (id: string) => ["auction", id], isListing: false },
  auctionsSettled: {
    route: (id: string) => `/auctioned/${id}`,
    queryKey: (id: string) => ["auctioned", id],
    isListing: false,
  },
  auctionsCanceled: {
    route: (_: string, nftAddress: string, tokenId: string) => `/token/${nftAddress}/${tokenId}`,
    queryKey: (_: string, nftAddress: string, tokenId: string) => ["token", nftAddress, tokenId],
    isListing: false,
  },
  auctionsEnded: {
    route: (_: string, nftAddress: string, tokenId: string) => `/token/${nftAddress}/${tokenId}`,
    queryKey: (_: string, nftAddress: string, tokenId: string) => ["token", nftAddress, tokenId],
    isListing: false,
  },
  auctionsFailed: {
    route: (id: string) => `/failedAuction/${id}`,
    queryKey: (id: string) => ["failedAuction", id],
    isListing: false,
  },
  boughtAuctions: {
    route: (id: string) => `/auctioned/${id}`,
    queryKey: (id: string) => ["auctioned", id],
    isListing: false,
  },
} as const;

const DashboardCard = ({ data }: { data: DashboardListingData | DashboardAuctionData }) => {
  const { id, nftAddress, tokenId } = data;
  const searchParams = useSearchParams();
  const queryType = searchParams.get("queryType");
  const { push } = useRouter();

  if (!queryType || !(queryType in QUERY_CONFIGS)) {
    return <p className="w-full p-4 text-center text-lg">Please select a valid Query!</p>;
  }

  const config = QUERY_CONFIGS[queryType as keyof typeof QUERY_CONFIGS];
  const queryClient = getQueryClient();

  const route = config.route(id, nftAddress, tokenId);
  const queryKey = config.queryKey(id, nftAddress, tokenId);

  const onClick = () => {
    queryClient.setQueryData(queryKey, data);
    push(route);
  };

  const getExtraComponent = () => {
    const btnClass = "w-full px-2 pb-2";

    switch (queryType) {
      case "activeListings":
        return (
          <div className={`${btnClass} flex gap-2`}>
            <UpdateItemPrice listing={data as ListingData} />
            <DelistItem listing={data as ListingData} />
          </div>
        );
      case "delistings":
        return (
          <Button className={`${btnClass} sellButton`} onClick={() => push("/create")}>
            Relist Item
          </Button>
        );
      case "activeAuctions":
        return (
          <div className={`${btnClass} flex gap-2`}>
            <CancelAuction auction={data as AuctionData} />
            <SettleAuctionImmediately auction={data as AuctionData} />
          </div>
        );
      case "auctionsCanceled":
      case "auctionsEnded":
        return (
          <Button className={`${btnClass} sellButton`} onClick={() => push("/create")}>
            Reauction Item
          </Button>
        );
      case "boughtAuctions":
        return (
          <Button className={`${btnClass} sellButton`} onClick={() => push("/create")}>
            Auction Item
          </Button>
        );
      default:
        return null;
    }
  };

  const CardComponent = config.isListing ? (
    <BasicListingInfoDisplay listing={data as DashboardListingData} />
  ) : (
    <BasicAuctionInfoDisplay auction={data as DashboardAuctionData} />
  );

  return <CardTemplate onClick={onClick} CardContent={CardComponent} ExtraButtons={getExtraComponent()} />;
};

function ItemInfoDisplay({ name, collectionName, price }: { name?: string; collectionName?: string; price?: string }) {
  return (
    <motion.div className="flex flex-col p-2 space-y-2 font-bold" initial="hidden" animate="visible" variants={slideIn}>
      <div className="flex flex-row justify-between items-center font-bold">
        <p className={`truncate ${price ? "max-w-[75%]" : "max-w-[100%]"}`}>{name || "(Item Name Unavailable)"}</p>
        {price && (
          <div className="flex flex-row gap-1 items-center truncate max-w-[25%]">
            <p className="truncate">{formatEther(BigInt(price))}</p>
            <FaEthereum />
          </div>
        )}
      </div>
      <Separator />
      <p className="text-sm truncate max-w-full">{collectionName || "(Collection Name Unavailable)"}</p>
    </motion.div>
  );
}

function BasicListingInfoDisplay({ listing }: { listing: DashboardListingData }) {
  return (
    <ItemInfoDisplay
      name={listing.metadata?.raw.metadata.name}
      collectionName={listing.metadata?.collection?.name || listing.metadata?.contract.name}
      price={listing.price}
    />
  );
}

export function BasicAuctionInfoDisplay({ auction }: { auction: DashboardAuctionData }) {
  const price = auction.highestBid && Number(auction.highestBid) > 0 ? auction.highestBid : auction.startingPrice;

  return (
    <ItemInfoDisplay
      name={auction.metadata?.raw.metadata.name}
      collectionName={auction.metadata?.collection?.name || auction.metadata?.contract.name}
      price={price}
    />
  );
}

export default DashboardCard;
