"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ListingData } from "@/fetchers/helpers/interfaces";
import { FaEthereum } from "react-icons/fa6";
import { formatEther } from "viem";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import useBuyItem from "@/hooks/useBuyItem";

const BuyItem = ({ listing }: { listing: ListingData }) => {
  const {
    targetAction: buyItem,
    error,
    isError,
    isSuccess,
    isSimulating,
    isPending,
    reset,
  } = useBuyItem(listing.nftAddress, listing.tokenId, listing.price);

  return (
    <ConfirmationPopupTemplate
      title="Buy Item"
      data={listing}
      buttonText="Buy This Item"
      buttonStyle="buyButton"
      isSuccess={isSuccess}
      isLoading={isPending}
      isSimulating={isSimulating}
      error={error}
      retryFn={reset}
      MainComponent={
        <>
          <div className="flex items-center justify-center font-bold text-xl">
            <p>{formatEther(BigInt(listing.price))}</p>
            <FaEthereum />
          </div>

          <Separator className="my-4" />

          <p className="text-xs truncate text-center">
            <span className="text-muted-foreground">Seller: </span>
            {listing.seller}
          </p>

          <Separator className="my-4" />

          <Button className="w-full baseButton buyButton" disabled={isPending || isError} onClick={buyItem}>
            Buy Item
          </Button>
        </>
      }
    />
  );
};

export default BuyItem;
