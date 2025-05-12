import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";
import { Auction } from "./helpers/interfaces";

interface InputParams {
  page?: number;
  searchQuery?: string;
}

async function fetchAuctionBulk({ page = 1, searchQuery }: InputParams) {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);

  const graphQuery = `
    query GetAuctionBulk($skip: Int!${searchQuery ? ", $searchQuery: String!" : ""}) {
      auctionStarteds(
        skip: $skip
        first: ${PAGE_SIZE}
        ${searchQuery ? "where: { or: [{ nftAddress_contains: $searchQuery }, { seller_contains: $searchQuery }] }" : ""}
      ) {
        id
        nftAddress
        tokenId
        startingPrice
      }
    }
  `;

  return await fetchDataBulk<Auction>("auction", graphQuery, "auctionStarteds", {
    skip,
    ...(searchQuery ? { searchQuery } : {}),
  });
}

async function prefetchAuctionBulk(queryClient: QueryClient, queryKey: string[], searchParams: InputParams) {
  return await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchAuctionBulk(searchParams),
  });
}

export { prefetchAuctionBulk, fetchAuctionBulk };
