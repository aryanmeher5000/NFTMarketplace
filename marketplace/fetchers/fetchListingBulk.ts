import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";
import { ListingData, ListingGraphdata } from "./helpers/interfaces";

interface InputParams {
  page?: number;
  searchQuery?: string;
}

async function fetchListingBulk({ page = 1, searchQuery }: InputParams): Promise<ListingData[]> {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);
  const keyName = "itemListeds";

  const graphQuery = `
    query GetListingsBulk($skip: Int! ${searchQuery ? ", $searchQuery: String!" : ""}) {
        ${keyName}(
          skip: $skip,
          first:${PAGE_SIZE}
          ${searchQuery ? "where: {or: [{ seller_contains: $searchQuery }, { nftAddress_contains: $searchQuery }]}" : ""}
        ) {
          id
          nftAddress
          tokenId
          price
          seller
          blockTimestamp
        }
      }
  `;

  return await fetchDataBulk<ListingGraphdata>("listing", graphQuery, keyName, {
    skip,
    ...(searchQuery ? { searchQuery } : {}),
  });
}

async function prefetchListingBulk(queryClient: QueryClient, queryKey: string[], searchParams: InputParams) {
  return await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchListingBulk(searchParams),
  });
}

export { fetchListingBulk, prefetchListingBulk, type InputParams };
