import { QueryClient } from "@tanstack/react-query";
import fetchData from "./helpers/fetchData";

async function fetchSold(id: string) {
  const keyName = "itemSold";
  const graphQuery = `query GetSoldListing($id: String!) {
        ${keyName}(id: $id) {
            id
            nftAddress
            tokenId
            seller
            buyer
            highestBidder
            highestBid
        }
    }`;

  return await fetchData("listing", graphQuery, keyName, { id });
}

async function prefetchSold(queryClient: QueryClient, queryKey: string[], id: string) {
  return await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchSold(id) });
}

export { fetchSold, prefetchSold };
