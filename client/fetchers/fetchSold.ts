import fetchGraphData from "@/fetchers/helpers/fetchGraphdata";
import fetchMetaData from "@/fetchers/helpers/fetchMetadata";
import { QueryClient } from "@tanstack/react-query";
import { GraphListingSoldData } from "./helpers/interfaces";

export default async function fetchSoldListing(queryClient: QueryClient, id: string) {
  const endpoint = "listing";
  const graphQuery = `query GetSoldListing($id: String!) {
        itemSold(id: $id) {
            id
            nftAddress
            tokenId
            seller
            buyer
            nftPrice
        }
    }`;

  await fetchGraphData<GraphListingSoldData>(id, queryClient, endpoint, graphQuery, { id });
  const graphData: GraphListingSoldData | undefined = queryClient.getQueryData(["graphData", endpoint, id]);
  if (!graphData) return;

  await fetchMetaData(id, queryClient, graphData.itemSold.nftAddress, graphData.itemSold.tokenId);
}
