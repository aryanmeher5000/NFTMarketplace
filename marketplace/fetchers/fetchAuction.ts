import { QueryClient } from "@tanstack/react-query";
import fetchData from "./helpers/fetchData";
import { AuctionGraphdata } from "./helpers/interfaces";

async function fetchAuction(id: string) {
  const keyName = "auctionStarted";
  const graphQuery = `query GetAuctionAndBids($id: String!) {
        ${keyName}(id: $id) {
          id
          nftAddress
          tokenId
          startingPrice
          seller
          endTime
          highestBid
          highestBidder
          transactionHash
          blockTimestamp
        },
    }`;

  return await fetchData<AuctionGraphdata>(graphQuery, keyName, { id });
}

async function prefetchAuction(queryClient: QueryClient, queryKey: string[], id: string) {
  await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchAuction(id) });
}

export { fetchAuction, prefetchAuction };
