import fetchGraphData from "@/fetchers/helpers/fetchGraphdata";
import fetchMetaData from "@/fetchers/helpers/fetchMetadata";
import { QueryClient } from "@tanstack/react-query";
import { GraphAuctionData } from "./helpers/interfaces";

export default async function fetchAuctioned(queryClient: QueryClient, id: string) {
  const endpoint = "auction";
  const graphQuery = `query GetAuctioned($id: String!) {
        auctionSettled(id: $id) {
            id
            nftAddress
            tokenId
            seller
            startingPrice
            endTime
        }
    }`;

  //Prefetch the graph data
  await fetchGraphData<GraphAuctionData>(id, queryClient, endpoint, graphQuery, { id });

  const graphData: GraphAuctionData | undefined = queryClient.getQueryData(["graphData", endpoint, id]);
  if (!graphData) return;

  //Prefetch the metadata
  await fetchMetaData(id, queryClient, graphData.auctionStarted.nftAddress, graphData.auctionStarted.tokenId);
}
