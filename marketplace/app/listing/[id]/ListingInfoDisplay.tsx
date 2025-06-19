"use client";

import ItemBasicInfoDisplay from "@/components/ItemBasicInfoDisplay";
import { fetchListing } from "@/fetchers/fetchListing";
import { useQuery } from "@tanstack/react-query";
import { formatEther } from "viem";
import BuyItem from "../../../components/BuyItem";
import { FaEthereum } from "react-icons/fa6";
import { Separator } from "@/components/ui/separator";
import UpdateItemPrice from "../../../components/UpdateItemPrice";
import { ListingData } from "@/fetchers/helpers/interfaces";
import DelistItem from "@/components/DelistItem";
import DataNotFound from "@/components/DataNotFound";
import DisplayInsights from "@/components/DisplayInsights";
import { useAccount } from "wagmi";

const ListingInfoDisplay = ({ listingId }: { listingId: string }) => {
  const { data: listing } = useQuery({
    queryKey: ["listing", listingId],
    queryFn: () => fetchListing(listingId),
  });

  if (!listing) return <DataNotFound />;

  return (
    <ItemBasicInfoDisplay
      data={listing}
      MainComponent={<BuyItemAdminActions listing={listing} />}
      ExtraComponent={
        <div>
          <p className="mb-4 text-sm text-muted-foreground">Insights</p>
          <DisplayInsights nftAddress={listing.nftAddress} tokenId={listing.tokenId} sellerId={listing.seller} />
        </div>
      }
    />
  );
};

function BuyItemAdminActions({ listing }: { listing: ListingData }) {
  const { address } = useAccount();

  return (
    <div>
      <div>
        <p className="text-muted-foreground text-sm mb-4">Buy This For</p>
        <div className="border-2 border-border bg-card p-4 w-full lg:w-[50%] rounded-lg">
          <div className="flex items-center justify-center font-bold text-4xl mb-2">
            <p>{formatEther(BigInt(listing.price))}</p>
            <FaEthereum />
          </div>
          <BuyItem listing={listing} />
        </div>
      </div>

      <Separator className="my-4" />

      {address && address.toLowerCase() === listing.seller.toLowerCase() && (
        <div>
          <p className="text-muted-foreground text-sm mb-4">Admin Actions</p>

          <div className="flex items-center gap-4 w-full">
            <UpdateItemPrice listing={listing} />

            <DelistItem listing={listing} />
          </div>
        </div>
      )}
    </div>
  );
}

export default ListingInfoDisplay;
