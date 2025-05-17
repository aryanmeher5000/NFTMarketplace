"use client";

import ItemBasicInfoDisplay from "@/components/ItemBasicInfoDisplay";
import { fetchListing, ListingData } from "@/fetchers/fetchListing";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { formatEther } from "viem";
import BuyItem from "../BuyItem";
import { FaEthereum } from "react-icons/fa6";
import { Separator } from "@/components/ui/separator";
import UpdateItemPrice from "../UpdateItemPrice";

const ListingInfoDisplay = () => {
  const { id } = useParams<{ id: string }>();
  const { data: listing } = useQuery({
    queryKey: ["listing", id],
    queryFn: () => fetchListing(id),
  });

  if (!listing) return;

  return <ItemBasicInfoDisplay data={listing} MainComponent={<BuyItemAdminActions listing={listing} />} />;
};

function BuyItemAdminActions({ listing }: { listing: ListingData }) {
  return (
    <div>
      <div>
        <p className="text-muted-foreground text-sm mb-4">Buy This For</p>
        <div className="border-2 border-border bg-card p-4 w-full lg:w-[50%] rounded-lg">
          <div className="flex items-center justify-center font-bold text-4xl mb-2">
            <p>{formatEther(BigInt(listing.price))}</p>
            <FaEthereum />
          </div>
          <BuyItem />
        </div>
      </div>

      <Separator className="my-4" />

      <div>
        <p className="text-muted-foreground text-sm mb-4">Admin Actions</p>

        <div className="flex items-center gap-4 w-full">
          <UpdateItemPrice />

          <UpdateItemPrice />
        </div>
      </div>
    </div>
  );
}

export default ListingInfoDisplay;
