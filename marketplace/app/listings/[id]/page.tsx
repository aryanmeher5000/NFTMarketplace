import ErrorMessage from "@/components/ErrorMessage";
import { prefetchListing } from "@/fetchers/fetchListing";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import ListingInfoDisplay from "./ListingInfoDisplay";

const Listing = async ({ params }: { params: Promise<{ id: string }> }) => {
  const paramsVal = await params;
  const { id } = paramsVal;
  if (!id) return <ErrorMessage />;

  const { queryKey, queryClient } = clientKeyCreator("listing", {}, { id });
  await prefetchListing(queryClient, queryKey, id);

  return (
    <HydrationProvider queryClient={queryClient}>
      <ListingInfoDisplay queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default Listing;
