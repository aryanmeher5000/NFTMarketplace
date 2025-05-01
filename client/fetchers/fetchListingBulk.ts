import { QueryClient } from "@tanstack/react-query";
import fetchGraphdata from "./helpers/fetchGraphdata";

export default async function fetchListingBulk(queryClient: QueryClient, page: number, searchQuery: string | undefined) {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);
  const searchBy = searchQuery ? "nftAddress_match: searchQuery seller_match: searchQuery" : "";

  const graphQuery = `query GetListingsBulk($skip: Int!, $searchQuery: String){
      itemListeds(skip: $skip, searchBy: searchBy){
          id
          nftAddress
          tokenId
          price
      }
  }`;
  try {
  } catch (err) {
    console.error(err);
    return null;
  }
}
