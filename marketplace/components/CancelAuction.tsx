"use client";

import { AuctionData } from "@/fetchers/helpers/interfaces";
import useCancelAuction from "@/hooks/useCancelAuction";
import { FaEthereum } from "react-icons/fa6";
import { formatEther, zeroAddress } from "viem";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

const CancelAuction = ({ auction }: { auction: AuctionData }) => {
  const { highestBidder, startingPrice, nftAddress, tokenId } = auction;

  const hasABid: boolean = highestBidder !== zeroAddress;

  const {
    targetAction: cancelAuction,
    error,
    isError,
    isPending,
    isSimulating,
    isSuccess,
    reset,
  } = useCancelAuction(nftAddress, tokenId);

  return (
    <ConfirmationPopupTemplate
      title="Cancel Auction"
      buttonStyle="deleteButton"
      buttonText="Cancel Auction"
      data={auction}
      retryFn={reset}
      isSuccess={isSuccess}
      error={error}
      isLoading={isPending}
      isSimulating={isSimulating}
      MainComponent={
        <>
          <div className="text-center">
            {hasABid ? (
              <p className="text text-red-500 text-sm font-medium">
                This item has an active bid, this auction cannot be canceled!
              </p>
            ) : (
              <p className="truncate text-lg font-bold" title={formatEther(BigInt(startingPrice)) + " ETH"}>
                <span className="text-xs text-muted-foreground font-normal">Start Price: </span>
                {formatEther(BigInt(startingPrice))} <FaEthereum className="inline-block" />
              </p>
            )}
          </div>

          <Separator className="my-2" />

          <Button
            className="w-full baseButton deleteButton"
            disabled={isPending || isError || hasABid}
            onClick={cancelAuction}
          >
            Cancel Auction
          </Button>
        </>
      }
    />
  );
};

export default CancelAuction;
