import { InputParams, prefetchAuctionBulk } from "@/fetchers/fetchAuctionBulk";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import AuctionsManager from "./AuctionsManager";
import { Metadata } from "next";

const Auctions = async ({ searchParams }: { searchParams: Promise<InputParams> }) => {
  const srchParams = await searchParams;
  const { queryKey, queryClient } = clientKeyCreator("auctionBulk", searchParams);

  await prefetchAuctionBulk(queryClient, queryKey, srchParams);

  return (
    <HydrationProvider queryClient={queryClient}>
      <AuctionsManager queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default Auctions;

export const metadata: Metadata = {
  title: "NFT Auctions | Art Ocean Marketplace",
  description:
    "Participate in live NFT auctions on Art Ocean. Discover rare digital collectibles, bid securely, and track market trends — all in one trusted platform.",
  keywords: [
    "NFT auctions",
    "live NFT bidding",
    "digital collectibles",
    "crypto art",
    "NFT marketplace",
    "trusted NFT platform",
    "Art Ocean",
    "NFT bids",
    "blockchain auctions",
  ],
};
