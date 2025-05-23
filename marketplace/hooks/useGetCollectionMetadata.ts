import fetchContractMetadata from "@/fetchers/helpers/fetchContractMetadata";
import { useQuery } from "@tanstack/react-query";

function useGetCollectionMetadata(collectionId: `0x${string}`) {
  return useQuery({
    queryKey: ["collectionMetadata", collectionId],
    queryFn: () => fetchContractMetadata(collectionId),
    enabled: !!collectionId,
  });
}

export default useGetCollectionMetadata;
