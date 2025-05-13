import { prefetchSold } from "@/fetchers/fetchSold";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import SoldInfoDisplay from "./SoldInfoDisplay";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const { queryKey, queryClient } = clientKeyCreator("sold", {}, { id });

  await prefetchSold(queryClient, queryKey, id);

  return (
    <HydrationProvider queryClient={queryClient}>
      <SoldInfoDisplay queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default page;
