"use client";

import { glowUp } from "@/components/animations";
import DataNotFound from "@/components/DataNotFound";
import DisplayInsights from "@/components/DisplayInsights";
import ItemBasicInfoDisplay from "@/components/ItemBasicInfoDisplay";
import { fetchAuctioned } from "@/fetchers/fetchAuctioned";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaEthereum } from "react-icons/fa6";
import { formatEther } from "viem";

const AuctionedInfoDisplay = ({ queryKey, auctionedId }: { queryKey: string[]; auctionedId: string }) => {
  const { data: auctioned } = useQuery({ queryKey, queryFn: () => fetchAuctioned(auctionedId) });

  if (!auctioned) return <DataNotFound />;

  return (
    <ItemBasicInfoDisplay
      data={auctioned}
      MainComponent={
        <motion.div className="space-y-4 max-w-full" initial="hidden" animate="visible" variants={glowUp}>
          <Link
            href={`/profile/${auctioned?.highestBidder}?queryType=listing`}
            className="text-muted-foreground text-sm mt-3 truncate hover:underline"
          >
            Highest Bidder: <span className="text-foreground font-bold">{auctioned?.seller}</span>
          </Link>

          <p className="font-bold text-lg">
            <span className="text-sm text-muted-foreground font-normal">Highest Bid: </span>
            {formatEther(BigInt(auctioned?.highestBid))} <FaEthereum className="inline-block" />
          </p>

          <p className="font-bold text-lg">
            <span className="text-sm text-muted-foreground font-normal">Starting Price: </span>
            {formatEther(BigInt(auctioned?.startingPrice))} <FaEthereum className="inline-block" />
          </p>
        </motion.div>
      }
      ExtraComponent={
        <DisplayInsights nftAddress={auctioned?.nftAddress} tokenId={auctioned?.tokenId} sellerId={auctioned?.seller} />
      }
    />
  );
};

export default AuctionedInfoDisplay;
