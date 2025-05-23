"use client";

import { ListingData } from "@/fetchers/helpers/interfaces";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { formatEther } from "viem";
import { useRef, useState } from "react";
import useUpdateItemPrice from "@/hooks/useUpdateItemPrice";

const UpdateItemPrice = ({ listing }: { listing: ListingData }) => {
  const newPriceRef = useRef<HTMLInputElement>(null);
  const [newPriceError, setNewPriceError] = useState<string | null>(null);

  const {
    targetAction: updateItemPrice,
    error,
    isError,
    isSuccess,
    isPending,
    reset,
  } = useUpdateItemPrice(listing.nftAddress, listing.tokenId, newPriceRef.current?.value || "");

  function onClickHandler() {
    const value = newPriceRef.current?.value?.trim();

    if (!value || value === "" || value === "0") {
      setNewPriceError("Provide a valid new price!");
      return;
    }
    updateItemPrice();
  }
  return (
    <ConfirmationPopupTemplate
      title="Update Item Price"
      buttonText="Update Price"
      buttonStyle="updateButton"
      data={listing}
      error={error}
      isSuccess={isSuccess}
      isLoading={isPending}
      retryFn={reset}
      MainComponent={
        <div>
          <p className="text-sm mb-2 ml-2">
            <span className="text-muted-foreground">Current Price: </span>
            <span className="font-bold">{formatEther(BigInt(listing.price))} ETH</span>
          </p>

          <Input placeholder="Enter New Price" type="number" ref={newPriceRef} onChange={() => setNewPriceError(null)} />
          {newPriceError && <p className="text-center text-xs text-red-500 mt-1">{newPriceError}</p>}

          <Separator className="my-4" />

          <Button
            className="w-full baseButton updateButton"
            onClick={onClickHandler}
            disabled={isError || isPending || !!newPriceError}
          >
            Update Item Price
          </Button>
        </div>
      }
    />
  );
};

export default UpdateItemPrice;
