"use client";

import { useState, useEffect } from "react";
import useBidOnAuction from "@/hooks/useBidOnAuction";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { AuctionData } from "@/fetchers/helpers/interfaces";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { FaEthereum } from "react-icons/fa6";
import { formatEther, zeroAddress } from "viem";
import { Input } from "./ui/input";

const MakeBid = ({ auction }: { auction: AuctionData }) => {
  const [bidInputValue, setBidInputValue] = useState<string>("");
  const [bidError, setBidError] = useState<string>("");

  const { highestBidder, highestBid, startingPrice, seller, nftAddress, tokenId } = auction;

  const hasABid: boolean = highestBidder !== zeroAddress;

  const basePriceInEth = hasABid ? Number(formatEther(BigInt(highestBid))) : Number(formatEther(BigInt(startingPrice)));

  const minBid = hasABid ? basePriceInEth + basePriceInEth * 0.005 : basePriceInEth;

  useEffect(() => {
    if (!bidInputValue) {
      setBidInputValue(minBid.toString());
    }
  }, [minBid, bidInputValue]);

  const bidAmountForHook =
    bidInputValue && !isNaN(Number(bidInputValue)) && Number(bidInputValue) >= minBid ? bidInputValue : minBid.toString(); // Use minBid as safe default

  const {
    targetAction: makeBid,
    error,
    isPending,
    isSimulating,
    isSuccess,
    reset,
  } = useBidOnAuction(nftAddress, tokenId, bidAmountForHook);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setBidInputValue(value);

    // Clear error when user starts typing
    if (bidError) {
      setBidError("");
    }
  };

  const validateAndMakeBid = () => {
    const currentVal = bidInputValue.trim();

    if (!currentVal) {
      setBidError("Please enter a bid amount!");
      return;
    }

    if (isNaN(Number(currentVal))) {
      setBidError("Please enter a valid number!");
      return;
    }

    if (Number(currentVal) < minBid) {
      setBidError(`Bid must be at least ${minBid.toFixed(6)} ETH!`);
      return;
    }

    setBidError("");
    makeBid();
  };

  return (
    <ConfirmationPopupTemplate
      title="Bid on this Item"
      buttonStyle="buyButton"
      buttonText="Make a Bid"
      data={auction}
      MainComponent={
        <>
          <div className="flex flex-wrap justify-evenly items-center font-bold text-lg w-full gap-2">
            <div className="flex-1 min-w-[40%] overflow-hidden">
              <p className="truncate" title={formatEther(BigInt(startingPrice)) + " ETH"}>
                <span className="text-xs text-muted-foreground font-normal">Start Price: </span>
                {formatEther(BigInt(startingPrice))} <FaEthereum className="inline-block" />
              </p>
            </div>

            <div className="flex-1 min-w-[40%] overflow-hidden">
              <p className="truncate" title={hasABid ? formatEther(BigInt(highestBid)) + " ETH" : "No bids yet"}>
                <span className="text-xs text-muted-foreground font-normal">Highest Bid: </span>
                {hasABid ? formatEther(BigInt(highestBid)) : "No Bids"} {hasABid && <FaEthereum className="inline-block" />}
              </p>
            </div>
          </div>

          <Separator className="my-2" />

          <p className="text-xs truncate text-center" title={seller}>
            <span className="text-muted-foreground">Seller: </span>
            {seller}
          </p>

          <Separator className="my-2" />

          <div className="flex flex-col items-center gap-2 w-full">
            <Input
              type="number"
              step="0.001"
              placeholder="Bidding Amount in ETH"
              min={minBid}
              value={bidInputValue}
              onChange={handleInputChange}
              className="w-full"
            />
            <p className="text-sm text-muted-foreground text-center">
              Min Bid: <span className="text-foreground font-bold">{minBid.toFixed(6)} ETH</span>{" "}
              {hasABid && "(0.5% Increase)"}
            </p>
            {bidError && <p className="text-red-500 text-sm">{bidError}</p>}
          </div>

          <Button
            className="w-full baseButton buyButton"
            disabled={isPending || isSimulating || !!bidError || !bidInputValue || Number(bidInputValue) < minBid}
            onClick={validateAndMakeBid}
          >
            {isPending || isSimulating ? "Processing..." : "Make a Bid"}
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

export default MakeBid;
