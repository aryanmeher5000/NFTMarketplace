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

const DashboardCard = ({ data }: { data: DashboardListingData | DashboardAuctionData }) => {
  const { id, nftAddress, tokenId } = data;
  const searchParams = useSearchParams();
  const queryType = searchParams.get("queryType");
  const { push } = useRouter();

  const style = "w-full px-2 pb-2";

  const queryMap: {
    [key: string]: {
      route: string;
      queryKey: string[];
      ExtraComponent?: React.ReactNode;
      isListing?: boolean;
    };
  } = {
    activeListings: {
      route: `/listing/${id}`,
      queryKey: ["listing", id],
      isListing: true,
      ExtraComponent: (
        <div className={`${style} flex gap-2`}>
          <UpdateItemPrice listing={data as ListingData} />
          <DelistItem listing={data as ListingData} />
        </div>
      ),
    },
    delistings: {
      route: `/token/${nftAddress}/${tokenId}`,
      queryKey: ["token", nftAddress, tokenId],
      isListing: true,
      ExtraComponent: (
        <Button className={`${style} sellButton`} onClick={() => push("/create")}>
          Relist Item
        </Button>
      ),
    },
    listingsFailed: {
      route: `/failedListing/${nftAddress}/${tokenId}`,
      queryKey: ["token", nftAddress, tokenId],
      isListing: true,
    },
    sold: {
      route: `/sold/${id}`,
      queryKey: ["sold", id],
      isListing: true,
    },
    boughtListings: {
      route: `/sold/${id}`,
      queryKey: ["sold", id],
      isListing: true,
    },
    activeAuctions: {
      route: `/auction/${id}`,
      queryKey: ["auction", id],
      isListing: false,
      ExtraComponent: (
        <div className={`${style} flex gap-2`}>
          <CancelAuction auction={data as AuctionData} />
          <SettleAuctionImmediately auction={data as AuctionData} />
        </div>
      ),
    },
    auctionsSettled: {
      route: `/auctioned/${id}`,
      queryKey: ["auctioned", id],
      isListing: false,
    },
    auctionsCanceled: {
      route: `/token/${nftAddress}/${tokenId}`,
      queryKey: ["token", nftAddress, tokenId],
      isListing: false,
      ExtraComponent: (
        <Button className={`${style} sellButton`} onClick={() => push("/create")}>
          Reauction Item
        </Button>
      ),
    },
    auctionsFailed: {
      route: `/failedAuction/${id}`,
      queryKey: ["failedAuction", id],
      isListing: false,
    },
    boughtAuctions: {
      route: `/auctioned/${id}`,
      queryKey: ["auctioned", id],
      isListing: false,
      ExtraComponent: (
        <Button className={`${style} sellButton`} onClick={() => push("/create")}>
          Auction Item
        </Button>
      ),
    },
  } as const;

  if (!queryType || !(queryType in queryMap)) {
    return <p className="w-full p-4 text-center text-lg">Please select a valid Query!</p>;
  }

  const queryClient = getQueryClient();
  const { route, queryKey, ExtraComponent, isListing } = queryMap[queryType];

  const onClick = () => {
    queryClient.setQueryData(queryKey, data);
    push(route);
  };

  const CardComponent = isListing ? (
    <BasicListingInfoDisplay listing={data as DashboardListingData} />
  ) : (
    <BasicAuctionInfoDisplay auction={data as DashboardAuctionData} />
  );

  return <CardTemplate onClick={onClick} CardContent={CardComponent} ExtraButtons={ExtraComponent} />;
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
