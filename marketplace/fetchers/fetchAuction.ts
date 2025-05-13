import { QueryClient } from "@tanstack/react-query";
import fetchData from "./helpers/fetchData";
import { BasicMetadata, BasicNFTData } from "./helpers/interfaces";

interface AuctionGraphdata extends BasicNFTData {
  highestBid: string;
  highestBidder: string;
  seller: string;
  endTime: string;
  newBidMades?: {
    highestBid: string;
    highestBidder: string;
  };
}

interface AuctionData extends AuctionGraphdata {
  metadata?: BasicMetadata;
}

async function fetchAuction(id: string, auctionTransactionHash: string) {
  const keyName = "auctionStarted";
  const extraDataKeyName = "newBidMades";
  const graphQuery = `query GetAuctionAndBids($id: String!, $auctionTransactionHash: String!) {
        ${keyName}(id: $id) {
          id
          nftAddress
          tokenId
          startingPrice
          seller
          endTime
        },
        ${extraDataKeyName}(auctionTransactionHash: $auctionTransactionHash) {
          id
          newHighestBid
          newHighestBidder
        }
    }`;

  return await fetchData<AuctionGraphdata>("auction", graphQuery, keyName, { id, auctionTransactionHash }, extraDataKeyName);
}

async function prefetchAuction(queryClient: QueryClient, queryKey: string[], id: string, auctionTransactionHash: string) {
  await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchAuction(id, auctionTransactionHash) });
}

export { prefetchAuction, fetchAuction, type AuctionData };
