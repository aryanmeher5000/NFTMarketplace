"use client";

import { AuctionData } from "@/fetchers/helpers/interfaces";
import useSettleAuctionImmediately from "@/hooks/useSettleAuctionImmediately";
import { FaEthereum } from "react-icons/fa6";
import { formatEther, zeroAddress } from "viem";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

const SettleAuctionImmediately = ({ auction }: { auction: AuctionData }) => {
  const { highestBidder, highestBid, nftAddress, tokenId } = auction;

  const hasABid: boolean = highestBidder !== zeroAddress;
  const highestBidVal = formatEther(BigInt(highestBid));

  const {
    targetAction: settleAuction,
    error,
    isError,
    isPending,
    isSimulating,
    isSuccess,
    reset,
  } = useSettleAuctionImmediately(nftAddress, tokenId);

  return (
    <ConfirmationPopupTemplate
      title="Settle Immediately"
      buttonStyle="updateButton"
      buttonText="Settle Immediately"
      data={auction}
      MainComponent={
        <>
          <div className="text-center">
            {!hasABid ? (
              <p className="text text-red-500 text-sm font-medium">Cannot settle, auction has no active bids!</p>
            ) : (
              <p className="truncate text-lg font-bold">
                <span className="text-xs text-muted-foreground font-normal">Highest Bid: </span>
                {highestBidVal} <FaEthereum className="inline-block" />
              </p>
            )}
          </div>

          <Separator className="my-2" />

          {hasABid && (
            <p className="text-center text-sm text-muted-foreground font-bold">
              Settle for: {highestBidVal} <FaEthereum className="inline-block" />
            </p>
          )}

          <Button
            className="w-full baseButton updateButton"
            disabled={isPending || isError || !hasABid}
            onClick={settleAuction}
          >
            Settle Auction Immediately
          </Button>
        </>
      }
      retryFn={reset}
      isSuccess={isSuccess}
      isSimulating={isSimulating}
      error={error}
      isLoading={isPending}
    />
  );
};

export default SettleAuctionImmediately;
