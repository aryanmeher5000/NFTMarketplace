import fetchGraphData from "@/fetchers/helpers/fetchGraphdata";
import fetchMetadata from "@/fetchers/helpers/fetchMetadata";
import { QueryClient } from "@tanstack/react-query";
import { GraphAuctionData } from "./helpers/interfaces";

export default async function fetchAuction(id: string, auctionTransactionHash: string) {
  const endpoint = "auction";
  const graphQuery = `query GetAuctionAndBids($id: String!) {
        auctionStarted(id: $id) {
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

  const queryClient = new QueryClient();

  //Fetching and caching the data in the queryClient
  await fetchGraphData<GraphAuctionData>(id, queryClient, endpoint, graphQuery, { id, auctionTransactionHash });

  //Accesing the fetched graph data form the queryClient
  const graphData: GraphAuctionData | undefined = queryClient.getQueryData(["graphData", endpoint, id]);
  if (!graphData) return;

  //Fetching and caching nft metadata in the queryClient
  await fetchMetadata(id, queryClient, graphData.auctionStarted.nftAddress, graphData.auctionStarted.tokenId);
}
