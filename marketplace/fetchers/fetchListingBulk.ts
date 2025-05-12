import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";
import { BasicMetadata, BasicNFTData } from "./helpers/interfaces";

interface InputParams {
  page?: number;
  searchQuery?: string;
}

interface ListingGraphdata extends BasicNFTData {
  price: string;
}

interface ListingData extends ListingGraphdata {
  metadata?: BasicMetadata;
}

async function fetchListingBulk({ page = 1, searchQuery }: InputParams): Promise<ListingData[]> {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);

  const graphQuery = `
    query GetListingsBulk($skip: Int! ${searchQuery ? ", $searchQuery: String!" : ""}) {
        itemListeds(
          skip: $skip,
          first:${PAGE_SIZE}
          ${searchQuery ? "where: {or: [{ seller_contains: $searchQuery }, { nftAddress_contains: $searchQuery }]}" : ""}
        ) {
          id
          nftAddress
          tokenId
          price
        }
      }
  `;

  return await fetchDataBulk<ListingGraphdata>("listing", graphQuery, "itemListeds", {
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

export { fetchListingBulk, prefetchListingBulk, type InputParams, type ListingData };
