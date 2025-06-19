"use client";

import CancelAuction from "@/components/CancelAuction";
import DataNotFound from "@/components/DataNotFound";
import DisplayInsights from "@/components/DisplayInsights";
import DisplayPreviousBids from "@/components/DisplayPreviousBids";
import ItemBasicInfoDisplay from "@/components/ItemBasicInfoDisplay";
import MakeBid from "@/components/MakeBid";
import SettleAuctionImmediately from "@/components/SettleAuctionImmediately";
import Timer from "@/components/Timer";
import { Separator } from "@/components/ui/separator";
import { fetchAuction } from "@/fetchers/fetchAuction";
import { AuctionData } from "@/fetchers/helpers/interfaces";
import { useQuery } from "@tanstack/react-query";
import { FaEthereum } from "react-icons/fa";
import { formatEther, zeroAddress } from "viem";
import { useAccount } from "wagmi";

const AuctionInfoDisplay = ({ auctionId }: { auctionId: string }) => {
  const { data: auction } = useQuery({
    queryKey: ["auction", auctionId],
    queryFn: () => fetchAuction(auctionId),
  });
  const hasBid = auction?.highestBidder !== zeroAddress;

  if (!auction) return <DataNotFound />;

  return (
    <ItemBasicInfoDisplay
      data={auction}
      MainComponent={<DisplayAuctionInfo auction={auction} />}
      ExtraComponent={
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground mb-4"></p>
          {hasBid && (
            <div>
              <p className="text-muted-foreground text-sm mb-4">Previous Bids</p>
              <DisplayPreviousBids
                nftAddress={auction.nftAddress}
                tokenId={auction.tokenId}
                txHash={auction.transactionHash}
              />

              <Separator className="mt-4" />
            </div>
          )}

          <DisplayInsights nftAddress={auction.nftAddress} tokenId={auction.tokenId} sellerId={auction.seller} />
        </div>
      }
    />
  );
};

export function DisplayAuctionInfo({ auction }: { auction: AuctionData }) {
  const { highestBid, highestBidder, startingPrice, endTime } = auction;
  const hasBid = auction?.highestBidder !== zeroAddress;
  const { address } = useAccount();

  return (
    <div className="space-y-4">
      <div className="w-full flex flex-col md:flex-row gap-4 text-center">
        <Timer targetTime={Number(endTime)} />

        <div className="bg-card rounded-md p-6 flex flex-col items-center w-full">
          <p className="text-muted-foreground mb-4 text-sm font-medium">Auction Overview</p>

          <div className="flex flex-col gap-3 w-full">
            <div className="flex justify-between text-muted-foreground">
              <span>Starting Price</span>
              <span className="text-foreground font-bold flex items-center gap-1">
                {formatEther(BigInt(startingPrice))} <FaEthereum />
              </span>
            </div>

            <Separator />

            {hasBid ? (
              <>
                <div className="flex justify-between text-muted-foreground">
                  <span>Highest Bid</span>
                  <span className="text-foreground font-bold flex items-center gap-1">
                    {formatEther(BigInt(highestBid))} <FaEthereum />
                  </span>
                </div>

                <div className="text-xs truncate text-left">
                  <span className="font-medium text-muted-foreground">Highest Bidder: </span>
                  {highestBidder}
                </div>
              </>
            ) : (
              <p className="text-muted-foreground text-center">No Bids Yet</p>
            )}
          </div>
        </div>
      </div>
      <Separator />
      <div>
        <p className="text-muted-foreground mb-4">Bid on this Item</p>

        <MakeBid auction={auction} />
      </div>
      {address && address.toLowerCase() === auction.seller.toLowerCase() && (
        <>
          <Separator />

          <div>
            <p className="text-muted-foreground mb-4">Admin Actions</p>

            <div className="flex gap-2">
              <CancelAuction auction={auction} /> <SettleAuctionImmediately auction={auction} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default AuctionInfoDisplay;
