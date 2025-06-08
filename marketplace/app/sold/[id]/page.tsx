import { prefetchSold } from "@/fetchers/fetchSold";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import SoldInfoDisplay from "./SoldInfoDisplay";
import DataNotFound from "@/components/DataNotFound";
import { Metadata } from "next";

const Sold = async ({ params }: { params: Promise<{ id?: string }> }) => {
  const { id } = await params;
  if (!id) return <DataNotFound />;
  const { queryKey, queryClient } = clientKeyCreator("sold", {}, { id });

  await prefetchSold(queryClient, queryKey, id);

  return (
    <HydrationProvider queryClient={queryClient}>
      <SoldInfoDisplay queryKey={queryKey} soldId={id} />
    </HydrationProvider>
  );
};

export default Sold;

export const metadata: Metadata = {
  title: "Sold NFT Details | Art Ocean",
  description: "View detailed information about your sold NFT on Art Ocean marketplace.",
  keywords: ["sold NFT", "NFT sale details", "Art Ocean", "NFT marketplace", "transaction info"],
};
