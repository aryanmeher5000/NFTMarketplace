import { QueryClient } from "@tanstack/react-query";
import fetchData from "./helpers/fetchData";
import { AuctionGraphdata } from "./helpers/interfaces";

async function fetchAuction(id: string, auctionTransactionHash: string) {
  const keyName = "auctionStarted";
  const graphQuery = `query GetAuctionAndBids($id: String!, $auctionTransactionHash: String!) {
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

  return await fetchData<AuctionGraphdata>("auction", graphQuery, keyName, { id, auctionTransactionHash });
}

async function prefetchAuction(queryClient: QueryClient, queryKey: string[], id: string, auctionTransactionHash: string) {
  await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchAuction(id, auctionTransactionHash) });
}

export { fetchAuction, prefetchAuction };
