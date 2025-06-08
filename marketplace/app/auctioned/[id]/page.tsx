import DataNotFound from "@/components/DataNotFound";
import { prefetchAuctioned } from "@/fetchers/fetchAuctioned";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import AuctionedInfoDisplay from "./AuctionedInfoDisplay";
import { Metadata } from "next";

const Auctioned = async ({ params }: { params: Promise<{ id?: string }> }) => {
  const { id } = await params;
  if (!id) return <DataNotFound />;
  const { queryKey, queryClient } = clientKeyCreator("auctioned", {}, { id });

  await prefetchAuctioned(queryClient, queryKey, id);

  return (
    <HydrationProvider queryClient={queryClient}>
      <AuctionedInfoDisplay queryKey={queryKey} auctionedId={id} />
    </HydrationProvider>
  );
};

export default Auctioned;

export const metadata: Metadata = {
  title: "Auctioned Items | Art Ocean",
  description: "Explore detailed information about auctioned NFTs on Art Ocean.",
  keywords: ["NFT auctions", "auctioned items", "digital art", "Art Ocean"],
};
