import { InputParams, prefetchAuctionBulk } from "@/fetchers/fetchAuctionBulk";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import AuctionsManager from "./AuctionsManager";

const NFTAuctions = async ({ searchParams }: { searchParams: Promise<InputParams> }) => {
  const srchParams = await searchParams;
  const { queryKey, queryClient } = clientKeyCreator("auctionBulk", searchParams);

  await prefetchAuctionBulk(queryClient, queryKey, srchParams);

  return (
    <HydrationProvider queryClient={queryClient}>
      <AuctionsManager queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default NFTAuctions;
