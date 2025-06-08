import { prefetchAuctioned } from "@/fetchers/fetchAuctioned";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import AuctionedInfoDisplay from "./AuctionedInfoDisplay";

const Auctioned = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const { queryKey, queryClient } = clientKeyCreator("auctioned", {}, { id });

  await prefetchAuctioned(queryClient, queryKey, id);

  return (
    <HydrationProvider queryClient={queryClient}>
      <AuctionedInfoDisplay queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default Auctioned;
