"use client";

import { useRef, useState } from "react";
import useBidOnAuction from "@/hooks/useBidOnAuction";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { AuctionData } from "@/fetchers/helpers/interfaces";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { FaEthereum } from "react-icons/fa6";
import { formatEther, parseEther, zeroAddress } from "viem";
import { Input } from "./ui/input";

const MakeBid = ({ auction }: { auction: AuctionData }) => {
  const bidInpRef = useRef<HTMLInputElement>(null);
  const [bidError, setBidError] = useState<string>("");

  const { highestBidder, highestBid, startingPrice, seller, nftAddress, tokenId } = auction;

  const hasABid: boolean = highestBidder !== zeroAddress;

  const basePriceInEth = hasABid ? Number(formatEther(BigInt(highestBid))) : Number(formatEther(BigInt(startingPrice)));

  const minBid = hasABid
    ? basePriceInEth + basePriceInEth * 0.005 // 0.5% increase
    : basePriceInEth;

  const [bidAmount, setBidAmount] = useState<string>(minBid.toString());

  const {
    targetAction: makeBid,
    error,
    isError,
    isPending,
    isSimulating,
    isSuccess,
    reset,
  } = useBidOnAuction(nftAddress, tokenId, bidAmount);

  const onClickHandler = () => {
    const currentVal = bidInpRef.current?.value.trim();
    if (!currentVal || isNaN(Number(currentVal)) || Number(currentVal) < minBid) {
      setBidError("Enter valid bid amount!");
      return;
    }

    setBidAmount(parseEther(currentVal).toString());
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
          <div className="flex flex-wrap justify-between items-center font-bold text-lg w-full gap-2">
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
              step="0.1"
              placeholder="Bidding Amount in ETH"
              min={minBid}
              ref={bidInpRef}
              onChange={() => bidError && setBidError("")}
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
            disabled={isPending || isError || !!bidError}
            onClick={onClickHandler}
          >
            Make a Bid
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
