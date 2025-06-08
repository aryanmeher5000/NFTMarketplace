import DataNotFound from "@/components/DataNotFound";
import { prefetchAuctioned } from "@/fetchers/fetchAuctioned";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import AuctionedInfoDisplay from "./AuctionedInfoDisplay";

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
