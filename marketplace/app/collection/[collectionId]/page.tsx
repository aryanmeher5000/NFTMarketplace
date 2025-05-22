import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import CollectionManager from "./CollectionManager";

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ collectionId: string }>;
  searchParams: Promise<{ page: string; queryType: string }>;
}) => {
  const { collectionId } = await params;
  const { page, queryType } = await searchParams;

  const { queryClient, queryKey } = clientKeyCreator("collection", { page, queryType }, { collectionId });
  return (
    <HydrationProvider queryClient={queryClient}>
      <CollectionManager queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default page;
