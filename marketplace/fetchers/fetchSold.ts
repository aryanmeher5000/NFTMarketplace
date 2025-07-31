import { QueryClient } from "@tanstack/react-query";
import fetchData from "./helpers/fetchData";
import { SoldGraphdata } from "./helpers/interfaces";

async function fetchSold(id: string) {
  const keyName = "itemSold";
  const graphQuery = `query GetSoldListing($id: String!) {
        ${keyName}(id: $id) {
            id
            nftAddress
            tokenId
            seller
            buyer
            price
            blockTimestamp
        }
    }`;

  return await fetchData<SoldGraphdata>(graphQuery, keyName, { id });
}

async function prefetchSold(queryClient: QueryClient, queryKey: string[], id: string) {
  return await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchSold(id) });
}

export { fetchSold, prefetchSold };
