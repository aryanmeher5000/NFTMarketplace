import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";

interface InputParams {
  page?: string;
  queryType?: string;
}

async function fetchCollectionBulk(collectionId: string, { page = "1", queryType = "listing" }: InputParams) {
  if (!["listing", "auction"].includes(queryType)) return null;

  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (Number(page) - 1);
  const keyName = queryType === "listing" ? "activeListings" : "activeAuctions";
  const typeSpecificFields = queryType === "listing" ? "price" : "startingPrice highestBid";

  const graphQuery = `
    query GetCollectionBulk($collectionId: String!, $skip: Int!) {
      ${keyName}(
        nftAddress: $collectionId,
        skip: $skip,
        first: ${PAGE_SIZE}
      ) {
        id
        nftAddress
        tokenId
        seller
        blockTimestamp
        ${typeSpecificFields}
      }
      collection(id: $collectionId) {
        totalActiveListings
        totalActiveAuctions
      }
    }
  `;

  return await fetchDataBulk(graphQuery, keyName, { collectionId, skip }, { includesCollection: true });
}

async function prefetchCollectionBulk(
  queryClient: QueryClient,
  queryKey: (string | Record<string, string | number>)[],
  collectionId: string,
  queryType: "listing" | "auction",
  searchParams: InputParams
) {
  return await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchCollectionBulk(collectionId, searchParams),
  });
}

export { fetchCollectionBulk, prefetchCollectionBulk };
