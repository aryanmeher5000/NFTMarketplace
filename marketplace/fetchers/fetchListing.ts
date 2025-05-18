import { QueryClient } from "@tanstack/react-query";
import fetchData from "./helpers/fetchData";
import { ListingGraphdata } from "./helpers/interfaces";

async function fetchListing(id: string) {
  const keyName = "itemListed";
  const graphQuery = `query GetListing($id: String!) {
             ${keyName}(id: $id) {
              id
              nftAddress
              tokenId
              seller
              price
              blockTimestamp
             }
         }`;

  return await fetchData<ListingGraphdata>("listing", graphQuery, keyName, { id });
}

async function prefetchListing(queryClient: QueryClient, queryKey: string[], id: string) {
  return await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchListing(id) });
}

export { fetchListing, prefetchListing };
