import { QueryClient } from "@tanstack/react-query";
import fetchData from "./helpers/fetchData";
import { BasicMetadata, BasicNFTData } from "./helpers/interfaces";

interface ListingGraphdata extends BasicNFTData {
  price: string;
  seller: string;
}

interface ListingData extends ListingGraphdata {
  metadata: BasicMetadata;
}

async function fetchListing(id: string) {
  const keyName = "itemListed";
  const graphQuery = `query GetListing($id: String!) {
             ${keyName}(id: $id) {
              id
              nftAddress
              tokenId
              seller
              price
             }
         }`;

  return await fetchData<ListingGraphdata>("listing", graphQuery, keyName, { id });
}

async function prefetchListing(queryClient: QueryClient, queryKey: string[], id: string) {
  return await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchListing(id) });
}

export { fetchListing, prefetchListing, type ListingData };
