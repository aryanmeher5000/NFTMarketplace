import { QueryClient } from "@tanstack/react-query";
import fetchData from "./helpers/fetchData";
import { BasicNFTData } from "./helpers/interfaces";

interface AuctionedGraphdata extends BasicNFTData {
  seller: string;
  highestBid: string;
  highestBidder: string;
  blockTimestamp: string;
}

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
            blockTimestamp
        }
    }`;

  return await fetchData<AuctionedGraphdata>("auction", graphQuery, keyName, { id });
}

async function prefetchAuctioned(queryClient: QueryClient, queryKey: string[], id: string) {
  return await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchAuctioned(id) });
}

export { fetchAuctioned, prefetchAuctioned };
