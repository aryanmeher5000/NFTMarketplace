import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";

interface InputParams {
  queryType?: "listing" | "auction" | "sold" | "auctioned";
  page?: number;
  searchQuery?: string;
}

async function fetchProfileBulk(profileId: string, { queryType, page = 1, searchQuery }: InputParams) {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);
  const endpoint = queryType === "listing" || queryType === "sold" ? "listing" : "auction";

  const keyNameToQueryMap: { [key in "listing" | "auction" | "sold" | "auctioned"]: string } = {
    listing: "itemListeds",
    sold: "itemSolds",
    auction: "auctionStarteds",
    auctioned: "itemAuctioneds",
  };

  const safeQueryType = queryType || "listing";
  const keyName = keyNameToQueryMap[safeQueryType];

  const graphQuery = `
    query GetProfileBulk($profileId: String!, $skip: Int!${searchQuery ? ", $searchQuery: String!" : ""}) {
      ${keyName}(
        skip: $skip, 
        first: ${PAGE_SIZE}, 
        where: { seller_contains: $profileId${searchQuery ? ", nftAddress_contains: $searchQuery" : ""} }
      ) {
        id
        nftAddress
        tokenId
      }
    }
  `;

  const variables = {
    profileId,
    skip,
    ...(searchQuery ? { searchQuery } : {}),
  };

  return await fetchDataBulk(endpoint, graphQuery, keyName, variables);
}

async function prefetchProfileBulk(
  queryClient: QueryClient,
  queryKey: string[],
  profileId: string,
  searchParams: InputParams
) {
  return await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchProfileBulk(profileId, searchParams),
  });
}

export { fetchProfileBulk, prefetchProfileBulk };
