"use client";

import PriceInput, { checkValidPrice } from "@/app/create/PriceInput";
import { ListingData } from "@/fetchers/helpers/interfaces";
import useUpdateItemPrice from "@/hooks/useUpdateItemPrice";
import { useState } from "react";
import { formatEther } from "viem";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

const UpdateItemPrice = ({ listing }: { listing: ListingData }) => {
  const [newPrice, setNewPrice] = useState<string>("");
  const [newPriceError, setNewPriceError] = useState<string | null>(null);

  const {
    targetAction: updateItemPrice,
    error,
    isError,
    isSuccess,
    isPending,
    isSimulating,
    reset,
  } = useUpdateItemPrice(listing.nftAddress, listing.tokenId, newPrice);

  function onClickHandler() {
    if (!checkValidPrice(newPrice)) {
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
      isSimulating={isSimulating}
      retryFn={reset}
      MainComponent={
        <div>
          <p className="text-sm mb-2 ml-2">
            <span className="text-muted-foreground">Current Price: </span>
            <span className="font-bold">{formatEther(BigInt(listing.price))} ETH</span>
          </p>
          <PriceInput setPrice={setNewPrice} />{" "}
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
