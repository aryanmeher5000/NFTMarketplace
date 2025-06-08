import { prefetchSold } from "@/fetchers/fetchSold";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import SoldInfoDisplay from "./SoldInfoDisplay";
import { isAddress } from "viem";
import DataNotFound from "@/components/DataNotFound";

const Sold = async ({ params }: { params: Promise<{ id?: string }> }) => {
  const { id } = await params;
  if (!id || !isAddress(id)) return <DataNotFound />;
  const { queryKey, queryClient } = clientKeyCreator("sold", {}, { id });

  await prefetchSold(queryClient, queryKey, id);

  return (
    <HydrationProvider queryClient={queryClient}>
      <SoldInfoDisplay queryKey={queryKey} soldId={id} />
    </HydrationProvider>
  );
};

export default Sold;
