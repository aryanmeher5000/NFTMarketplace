import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk, { ReturnDataBulk } from "./helpers/fetchDataBulk";
import { ListingData, ListingGraphdata } from "./helpers/interfaces";

interface InputParams {
  page?: string;
  sortBy?: "time" | "price";
  order?: "asc" | "desc";
}

const PAGE_SIZE = 12;
const keyName = "activeListings";

async function fetchListingBulk({ page = "1", sortBy, order = "asc" }: InputParams): Promise<ReturnDataBulk<ListingData>> {
  const skip = PAGE_SIZE * (Number(page) - 1);
  const sortField = sortBy === "time" ? "blockTimestamp" : sortBy === "price" ? "price" : null;

  const graphQuery = `
  query GetListingsBulk($skip: Int!) {
    ${keyName}(
      skip: $skip,
      first: ${PAGE_SIZE},
      orderBy: ${sortField ?? "blockTimestamp"},
      orderDirection: ${order},
      where: { isActive: true }
    ) {
      id
      nftAddress
      tokenId
      price
      seller
      blockTimestamp
    }
    marketplace(id: "aryanmeher_nft_marketplace") {
      totalActiveListings
    }
  }
`;

  return fetchDataBulk<ListingGraphdata>(graphQuery, keyName, { skip }, { includesMarketplace: true });
}

async function prefetchListingBulk(queryClient: QueryClient, queryKey: string[], searchParams: InputParams) {
  return queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchListingBulk(searchParams),
  });
}

export { fetchListingBulk, prefetchListingBulk, type InputParams };
