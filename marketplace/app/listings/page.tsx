import { InputParams, prefetchListingBulk } from "@/fetchers/fetchListingBulk";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import ListingsManager from "./ListingsManager";

const NFTListings = async ({ searchParams }: { searchParams: Promise<InputParams> }) => {
  const srchParams = await searchParams;
  const { queryClient, queryKey } = clientKeyCreator("listingBulk", srchParams);
  await prefetchListingBulk(queryClient, queryKey, srchParams);

  return (
    <HydrationProvider queryClient={queryClient}>
      <ListingsManager queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default NFTListings;
