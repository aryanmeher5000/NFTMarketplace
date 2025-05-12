import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";

interface InputParams {
  queryType?: "listing" | "auction";
  page?: number;
  searchQuery?: string;
}

async function fetchCollectionBulk(collectionId: string, { queryType = "listing", page = 1, searchQuery }: InputParams) {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);
  const keyName = queryType === "listing" ? "itemListeds" : "auctionStarteds";
  const typeSpecificFields = queryType === "listing" ? "price" : "startingPrice";

  // Create the GraphQL query with proper syntax
  const graphQuery = `
    query GetCollectionBulk($collectionId: String!, $skip: Int!${searchQuery ? ", $searchQuery: String!" : ""}) {
        ${keyName}(
        skip: $skip,
        first: ${PAGE_SIZE},
        where: {
            nftAddress_contains: $collectionId
            ${searchQuery ? ", seller_contains: $searchQuery" : ""}
        }
        ) {
        id
        nftAddress
        tokenId
        seller
        ${typeSpecificFields}
        }
    }
    `;

  // Pass all required variables to fetchDataBulk
  return await fetchDataBulk(queryType, graphQuery, keyName, {
    collectionId,
    skip,
    ...(searchQuery ? { searchQuery } : {}),
  });
}

async function prefetchCollectionBulk(
  queryClient: QueryClient,
  queryKey: (string | Record<string, string | number>)[],
  collectionId: string,
  searchParams: InputParams
) {
  return await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchCollectionBulk(collectionId, searchParams),
  });
}

export { fetchCollectionBulk, prefetchCollectionBulk };
