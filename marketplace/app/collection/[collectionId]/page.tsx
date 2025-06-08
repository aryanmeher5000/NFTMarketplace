import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import CollectionManager from "./CollectionManager";
import DataNotAvailable from "@/components/DataNotAvailable";
import { fetchCollectionBulk } from "@/fetchers/fetchCollectionBulk";

const Collection = async ({
  params,
  searchParams,
}: {
  params: Promise<{ collectionId?: `0x${string}` }>;
  searchParams: Promise<{ page?: string; queryType?: string }>;
}) => {
  const { collectionId } = await params;
  if (!collectionId) return <DataNotAvailable />;

  const srchParams = await searchParams;
  const { queryClient, queryKey } = clientKeyCreator("collection", srchParams, { collectionId });
  queryClient.prefetchQuery({ queryKey, queryFn: () => fetchCollectionBulk(collectionId, srchParams) });
  return (
    <HydrationProvider queryClient={queryClient}>
      <CollectionManager queryKey={queryKey} collectionId={collectionId} />
    </HydrationProvider>
  );
};

export default Collection;
