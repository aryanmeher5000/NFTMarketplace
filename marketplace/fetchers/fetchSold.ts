import { QueryClient } from "@tanstack/react-query";
import fetchData from "./helpers/fetchData";
import { BasicMetadata, BasicNFTData } from "./helpers/interfaces";

interface SoldGraphdata extends BasicNFTData {
  seller: string;
  buyer: string;
  nftPrice: string;
}

interface SoldData extends SoldGraphdata {
  metadata?: BasicMetadata;
}

async function fetchSold(id: string) {
  const keyName = "itemSold";
  const graphQuery = `query GetSoldListing($id: String!) {
        ${keyName}(id: $id) {
            id
            nftAddress
            tokenId
            seller
            buyer
            nftPrice
        }
    }`;

  return await fetchData<SoldGraphdata>("listing", graphQuery, keyName, { id });
}

async function prefetchSold(queryClient: QueryClient, queryKey: string[], id: string) {
  return await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchSold(id) });
}

export { fetchSold, prefetchSold, type SoldData };
