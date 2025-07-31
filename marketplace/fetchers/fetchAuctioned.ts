import { QueryClient } from "@tanstack/react-query";
import fetchData from "./helpers/fetchData";
import { AuctionedGraphdata } from "./helpers/interfaces";

async function fetchAuctioned(id: string) {
  const keyName = "auctionSettled";
  const graphQuery = `query GetAuctioned($id: String!) {
        ${keyName}(id: $id) {
            id
            nftAddress
            tokenId
            seller
            highestBid
            highestBidder
            startingPrice
            blockTimestamp
        }
    }`;

  return await fetchData<AuctionedGraphdata>(graphQuery, keyName, { id });
}

async function prefetchAuctioned(queryClient: QueryClient, queryKey: string[], id: string) {
  return await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchAuctioned(id) });
}

export { fetchAuctioned, prefetchAuctioned };
