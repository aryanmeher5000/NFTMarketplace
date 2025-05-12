import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";

//Remaining: itemUnavailable & newBidMade

type AllowedQueryType =
  | "listing"
  | "delisting"
  | "relisting"
  | "sold"
  | "approvalRemoved"
  | "auction"
  | "auctionSettled"
  | "auctionEnded"
  | "auctionCanceled"
  | "auctionFailed"
  | "boughtListing"
  | "boughtAuction";

interface InputParams {
  queryType?: AllowedQueryType;
  page?: number;
  searchQuery?: string;
}

interface QueryConfig {
  keyName: string;
  endpoint: "listing" | "auction";
}

type ParamToQuery = {
  [key in AllowedQueryType]: QueryConfig;
};

const paramToQueryMap: ParamToQuery = {
  listing: { keyName: "itemListeds", endpoint: "listing" },

  delisting: { keyName: "itemDelisteds", endpoint: "listing" },

  relisting: { keyName: "itemDelisteds", endpoint: "listing" },

  sold: { keyName: "itemSolds", endpoint: "listing" },

  approvalRemoved: { keyName: "itemApprovalRemoveds", endpoint: "listing" },

  auction: { keyName: "auctionStarteds", endpoint: "auction" },

  auctionSettled: { keyName: "auctionSettleds", endpoint: "auction" },

  auctionEnded: { keyName: "auctionEndeds", endpoint: "auction" },

  auctionCanceled: { keyName: "auctionCanceleds", endpoint: "auction" },

  auctionFailed: { keyName: "auctionFaileds", endpoint: "auction" },

  boughtListing: { keyName: "itemSolds", endpoint: "listing" },

  boughtAuction: { keyName: "auctionSettleds", endpoint: "auction" },
};

const PAGE_SIZE = 12;
function queryBuilder(keyName: string, searchQuery?: string) {
  let userType;
  if (keyName === "auctionSettleds") userType = "highestBidder";
  else if (keyName === "itemSolds") userType = "buyer";
  else userType = "seller";

  return `query GetDashboardBulk($skip: Int!, $profileId: String! ${searchQuery ? ", $searchQuery: String!" : ""}){
            ${keyName}(
            first: ${PAGE_SIZE}, 
            skip: $skip, 
            where: {
              ${userType}: $profileId 
              ${searchQuery ? ", nftAddress_contains: $searchQuery" : ""}}){
                id
                nftAddress
                tokenId
              }
          }`;
}

async function fetchDashboardBulk(profileId: string, { queryType = "listing", page = 1, searchQuery }: InputParams) {
  const { endpoint, keyName } = paramToQueryMap[queryType];
  const graphQuery = queryBuilder(keyName, searchQuery);

  const skip = PAGE_SIZE * (page - 1);

  return await fetchDataBulk(endpoint, graphQuery, keyName, { profileId, skip, ...(searchQuery ? { searchQuery } : {}) });
}

async function prefetchDashboardBulk(
  queryClient: QueryClient,
  queryKey: string[],
  profileId: string,
  searchParams: InputParams
) {
  return await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchDashboardBulk(profileId, searchParams) });
}

export { fetchDashboardBulk, prefetchDashboardBulk };
