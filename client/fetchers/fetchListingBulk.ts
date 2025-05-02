import { QueryClient } from "@tanstack/react-query";
import fetchGraphdataBulk from "./helpers/fetchGraphdataBulk";
import { GraphListingDataBulk } from "./helpers/interfaces";

export default async function fetchListingBulk(queryClient: QueryClient, page: number, searchQuery: string | undefined) {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);

  const graphQuery = `
  query GetListingsBulk($skip: Int!, $searchQuery: String) {
      itemListeds(
        skip: $skip,
        where: {
          or: [
            { seller_contains: $searchQuery },
            { nftAddress_contains: $searchQuery }
          ]
        }
      ) {
        id
        nftAddress
        tokenId
        price
      }
    }
`;

  try {
    await fetchGraphdataBulk<GraphListingDataBulk>(queryClient, "listing", graphQuery, page, "live", {
      skip,
      searchQuery: searchQuery ?? "",
    });

    const graphData = queryClient.getqu;
  } catch (err) {
    console.error(err);
    return null;
  }
}
