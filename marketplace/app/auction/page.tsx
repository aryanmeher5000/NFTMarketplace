import { InputParams, prefetchAuctionBulk } from "@/fetchers/fetchAuctionBulk";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";

const NFTAuctions = async ({ searchParams }: { searchParams: Promise<InputParams> }) => {
  const srchParams = await searchParams;
  const { queryKey, queryClient } = clientKeyCreator("auctionBulk", searchParams);

  await prefetchAuctionBulk(queryClient, queryKey, srchParams);

  return (
    <HydrationProvider queryClient={queryClient}>
      <div></div>
    </HydrationProvider>
  );
};

export default NFTAuctions;
