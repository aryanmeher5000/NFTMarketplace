import { prefetchAuctioned } from "@/fetchers/fetchAuctioned";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import AuctionedInfoDisplay from "./AuctionedInfoDisplay";
import { isAddress } from "viem";
import DataNotFound from "@/components/DataNotFound";

const Auctioned = async ({ params }: { params: Promise<{ id?: string }> }) => {
  const { id } = await params;
  if (!id || !isAddress(id)) return <DataNotFound />;
  const { queryKey, queryClient } = clientKeyCreator("auctioned", {}, { id });

  await prefetchAuctioned(queryClient, queryKey, id);

  return (
    <HydrationProvider queryClient={queryClient}>
      <AuctionedInfoDisplay queryKey={queryKey} auctionedId={id} />
    </HydrationProvider>
  );
};

export default Auctioned;
