import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";
import { BasicMetadata, BasicNFTData } from "./helpers/interfaces";

interface InputParams {
  page?: number;
  searchQuery?: string;
}

interface AuctionGraphdataBulk extends BasicNFTData {
  startingPrice: string;
  highestBid: string;
  transactionHash: string;
}

interface AuctionDataBulk extends AuctionGraphdataBulk {
  metadata?: BasicMetadata;
}

async function fetchAuctionBulk({ page = 1, searchQuery }: InputParams) {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);
  const keyName = "auctionStarteds";

  const graphQuery = `
    query GetAuctionBulk($skip: Int!${searchQuery ? ", $searchQuery: String!" : ""}) {
      ${keyName}(
        skip: $skip
        first: ${PAGE_SIZE}
        ${searchQuery ? "where: { or: [{ nftAddress_contains: $searchQuery }, { seller_contains: $searchQuery }] }" : ""}
      ) {
        id
        nftAddress
        tokenId
        startingPrice
        highestBid
        transactionHash
      }
    }
  `;

  return await fetchDataBulk<AuctionGraphdataBulk>("auction", graphQuery, keyName, {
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

export { fetchAuctionBulk, prefetchAuctionBulk, type InputParams, type AuctionDataBulk };
