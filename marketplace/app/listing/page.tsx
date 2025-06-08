import { InputParams, prefetchListingBulk } from "@/fetchers/fetchListingBulk";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import ListingsManager from "./ListingsManager";
import { Metadata } from "next";

const Listing = async ({ searchParams }: { searchParams: Promise<InputParams> }) => {
  const srchParams = await searchParams;
  const { queryClient, queryKey } = clientKeyCreator("listingBulk", srchParams);
  await prefetchListingBulk(queryClient, queryKey, srchParams);

  return (
    <HydrationProvider queryClient={queryClient}>
      <ListingsManager queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default Listing;

export const metadata: Metadata = {
  title: "NFT Listings | Art Ocean",
  description: "Browse and explore the latest NFT listings available on Art Ocean marketplace.",
  keywords: ["NFT listings", "NFT marketplace", "Art Ocean", "digital art", "crypto collectibles"],
};
