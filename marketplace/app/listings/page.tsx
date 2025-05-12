import { InputParams, prefetchListingBulk } from "@/fetchers/fetchListingBulk";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

const NFTListings = async ({ searchParams }: { searchParams: Promise<InputParams> }) => {
  const srchParams = await searchParams;
  const { queryClient, queryKey } = clientKeyCreator("listingBulk", srchParams);
  await prefetchListingBulk(queryClient, queryKey, srchParams);

  const dehydratedState = dehydrate(queryClient);
  return (
    <HydrationBoundary state={dehydratedState}>
      <div>Hello WOrld!</div>
    </HydrationBoundary>
  );
};

export default NFTListings;
