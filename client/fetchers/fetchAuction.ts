import { QueryClient } from "@tanstack/react-query";
import fetchData from "./helpers/fetchData";
import { Auction } from "./helpers/interfaces";

async function fetchAuctionHelper(id: string, auctionTransactionHash: string) {
  const keyName = "auctionStarted";
  const graphQuery = `query GetAuctionAndBids($id: String!) {
        ${keyName}(id: $id) {
          id
          nftAddress
          tokenId
          startingPrice
          seller
          endTime
        },
        newBidMades(auctionTransactionHash: $auctionTransactionHash) {
          id
          newHighestBid
          newHighestBidder
        }
    }`;

  return await fetchData<Auction>("auction", graphQuery, keyName, { id, auctionTransactionHash });
}

async function fetchAuction(queryClient: QueryClient, queryKey: string[], id: string, auctionTransactionHash: string) {
  await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchAuctionHelper(id, auctionTransactionHash) });
}

export { fetchAuction, fetchAuctionHelper };
