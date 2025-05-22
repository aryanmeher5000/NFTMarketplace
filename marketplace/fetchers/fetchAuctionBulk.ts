import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";
import { AuctionGraphdata } from "./helpers/interfaces";

interface InputParams {
  page?: string;
  sortBy?: "endTime" | "startingPrice" | "highestBid";
  order?: "asc" | "desc";
}

async function fetchAuctionBulk({ page = "1", sortBy, order = "asc" }: InputParams) {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (Number(page) - 1);
  const keyName = "auctionStarteds";

  const sortArgs = sortBy ? `orderBy: ${sortBy}, orderDirection: ${order}` : "";

  const graphQuery = `
    query GetAuctionBulk($skip: Int!) {
      ${keyName}(
        skip: $skip,
        first: ${PAGE_SIZE}
        ${sortArgs ? `, ${sortArgs}` : ""}
      ) {
        id
        nftAddress
        tokenId
        startingPrice
        highestBid
        highestBidder
        seller
        transactionHash
        endTime
        blockTimestamp
      }
      marketplace(id: "aryanmeher_nft_marketplace") {
        totalActiveListings
      }
    }
  `;

  return await fetchDataBulk<AuctionGraphdata>(graphQuery, keyName, { skip }, { includesMarketplace: true });
}

async function prefetchAuctionBulk(queryClient: QueryClient, queryKey: string[], searchParams: InputParams) {
  return await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchAuctionBulk(searchParams),
  });
}

export { fetchAuctionBulk, prefetchAuctionBulk, type InputParams };
