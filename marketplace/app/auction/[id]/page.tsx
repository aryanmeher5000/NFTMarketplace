import { prefetchAuction } from "@/fetchers/fetchAuction";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import AuctionInfoDisplay from "./AuctionInfoDisplay";

const Auction = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ auctionTransactionHash: string }>;
}) => {
  const { id } = await params;
  const { auctionTransactionHash } = await searchParams;

  const { queryKey, queryClient } = clientKeyCreator("auction", { auctionTransactionHash }, { id });
  await prefetchAuction(queryClient, queryKey, id, auctionTransactionHash);

  return (
    <HydrationProvider queryClient={queryClient}>
      <AuctionInfoDisplay queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default Auction;
